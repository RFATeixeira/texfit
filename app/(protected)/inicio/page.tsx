import Link from "next/link";

export default function InicioPage() {
  return (
    <div className="space-y-8">
      <header className="rounded-3xl border border-cyan-900/70 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.18),transparent_45%),linear-gradient(180deg,rgba(9,17,22,0.94),rgba(4,8,10,0.96))] p-6 sm:p-8">
        <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">TexFit</p>
        <h1 className="mt-3 text-3xl font-bold text-zinc-100 sm:text-4xl">Seu app de treino com foco em evolucao real</h1>
        <p className="mt-3 max-w-2xl text-zinc-300">
          Organize seus treinos, registre o treino do dia e acompanhe seu progresso com historico de cargas,
          repeticoes e desempenho por exercicio.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/adicionar-treino"
            className="rounded-xl bg-cyan-400 px-4 py-2 font-semibold text-zinc-950 hover:brightness-110"
          >
            Adicionar treino de hoje
          </Link>
          <Link
            href="/treinos"
            className="rounded-xl border border-cyan-700/70 px-4 py-2 font-semibold text-cyan-200 hover:bg-cyan-950/40"
          >
            Ver meus treinos
          </Link>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-cyan-900/70 bg-zinc-950/60 p-4">
          <h2 className="text-lg font-semibold text-zinc-100">1. Crie seus treinos</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Monte exercicios por aparelho, com series, repeticoes e carga alvo.
          </p>
        </article>
        <article className="rounded-2xl border border-cyan-900/70 bg-zinc-950/60 p-4">
          <h2 className="text-lg font-semibold text-zinc-100">2. Registre o treino do dia</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Escolha um treino salvo, ajuste os dados da sessao e salve com data no Firebase.
          </p>
        </article>
        <article className="rounded-2xl border border-cyan-900/70 bg-zinc-950/60 p-4">
          <h2 className="text-lg font-semibold text-zinc-100">3. Acompanhe o progresso</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Consulte historico recente e sua evolucao de carga e repeticoes.
          </p>
        </article>
      </section>
    </div>
  );
}
