"use client";

import { useAuth } from "@/lib/auth-context";

export default function ConfiguracaoPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-cyan-300">Configuracao</h1>
        <p className="mt-2 text-zinc-400">Ajustes gerais da sua conta e do app.</p>
      </header>

      <section className="rounded-2xl border border-cyan-900/70 bg-zinc-950/60 p-5">
        <h2 className="text-lg font-semibold text-zinc-100">Conta conectada</h2>
        <p className="mt-2 text-sm text-zinc-400">Nome: {user?.displayName ?? "Usuario"}</p>
        <p className="mt-1 text-sm text-zinc-400">Email: {user?.email ?? "Sem email"}</p>
      </section>

      <section className="rounded-2xl border border-cyan-900/70 bg-zinc-950/60 p-5">
        <h2 className="text-lg font-semibold text-zinc-100">Preferencias</h2>
        <p className="mt-2 text-sm text-zinc-400">
          Esta area esta pronta para receber opcoes como notificacoes e metas semanais.
        </p>
      </section>
    </div>
  );
}
