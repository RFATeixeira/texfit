"use client";

import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function LoginCard() {
  const { user, loading, loggingIn, authError, hasFirebaseConfig, loginWithGoogle } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.replace("/inicio");
    }
  }, [loading, router, user]);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.25),transparent_35%),radial-gradient(circle_at_80%_65%,rgba(34,211,238,0.12),transparent_45%)]" />
      <section className="relative w-full max-w-md rounded-3xl border border-cyan-900/80 bg-zinc-950/85 p-8 shadow-[0_30px_70px_rgba(0,0,0,0.5)] backdrop-blur">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">TexFit</p>
        <h1 className="mt-3 text-3xl font-bold text-zinc-100">Treine com dados reais</h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Entre com sua conta Google para criar treinos personalizados, registrar cargas e acompanhar a evolucao.
        </p>

        <button
          type="button"
          onClick={() => void loginWithGoogle()}
          disabled={!hasFirebaseConfig || loading || loggingIn}
          className="mt-8 w-full rounded-xl border border-cyan-500/70 bg-cyan-400 px-4 py-3 font-semibold text-zinc-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-400"
        >
          {loggingIn ? "Abrindo Google..." : "Entrar com Google"}
        </button>

        {authError && (
          <p className="mt-4 rounded-lg border border-red-800/60 bg-red-950/40 px-3 py-2 text-xs text-red-200">
            {authError}
          </p>
        )}

        {!hasFirebaseConfig && (
          <p className="mt-4 rounded-lg border border-amber-700/50 bg-amber-900/20 px-3 py-2 text-xs text-amber-200">
            Configure as variaveis NEXT_PUBLIC_FIREBASE no arquivo .env.local para ativar o login.
          </p>
        )}
      </section>
    </main>
  );
}
