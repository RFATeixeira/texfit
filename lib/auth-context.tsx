"use client";

import {
  AuthError,
  User,
  onAuthStateChanged,
  signInWithRedirect,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  firebaseAuth,
  googleProvider,
  hasFirebaseConfig,
} from "@/lib/firebase";

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  authError: string | null;
  loggingIn: boolean;
  hasFirebaseConfig: boolean;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

type FirebaseAuthProviderProps = {
  children: React.ReactNode;
};

export function FirebaseAuthProvider({ children }: FirebaseAuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingIn, setLoggingIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(firebaseAuth, (nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      authError,
      loggingIn,
      hasFirebaseConfig,
      loginWithGoogle: async () => {
        if (!hasFirebaseConfig || loggingIn) {
          return;
        }

        setAuthError(null);
        setLoggingIn(true);

        try {
          await signInWithPopup(firebaseAuth, googleProvider);
        } catch (error) {
          const authErr = error as AuthError;

          if (
            authErr.code === "auth/cancelled-popup-request" ||
            authErr.code === "auth/popup-closed-by-user"
          ) {
            return;
          }

          if (authErr.code === "auth/popup-blocked") {
            await signInWithRedirect(firebaseAuth, googleProvider);
            return;
          }

          setAuthError("Nao foi possivel autenticar com Google. Tente novamente.");
        } finally {
          setLoggingIn(false);
        }
      },
      logout: async () => {
        await signOut(firebaseAuth);
      },
    }),
    [authError, loading, loggingIn, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within FirebaseAuthProvider");
  }

  return context;
}
