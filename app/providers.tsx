"use client";

import { FirebaseAuthProvider } from "@/lib/auth-context";

type ProvidersProps = {
  children: React.ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  return <FirebaseAuthProvider>{children}</FirebaseAuthProvider>;
}
