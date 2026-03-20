"use client";

import { useMemo } from "react";
import { useAuth } from "@/lib/auth-context";
import { useUserTrainingData } from "@/lib/useUserTrainingData";

export default function EvolucaoPage() {
  const { user } = useAuth();
  const { data, ready, syncError } = useUserTrainingData(user?.uid);

  const summary = useMemo(() => {
    const grouped = new Map<string, typeof data.logs>();

    for (const log of data.logs) {
      const current = grouped.get(log.templateId) ?? [];
      grouped.set(log.templateId, [...current, log]);
    }

    return data.templates.map((template) => {
      const logs = (grouped.get(template.id) ?? []).sort((a, b) => a.date.localeCompare(b.date));
      const first = logs[0];
      const last = logs[logs.length - 1];

      return {
        templateName: template.name,
        sessions: logs.length,
        firstWeight: first?.performedWeight ?? 0,
        lastWeight: last?.performedWeight ?? 0,
        firstReps: first?.performedReps ?? 0,
        lastReps: last?.performedReps ?? 0,
      };
    });
  }, [data]);

  const recentLogs = useMemo(
    () =>
      [...data.logs]
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 12)
        .map((log) => {
          const template = data.templates.find((item) => item.id === log.templateId);
          return {
            ...log,
            templateName: log.exerciseName ?? template?.name ?? "Exercicio",
          };
        }),
    [data]
  );

  if (!ready) {
    return <p className="text-zinc-400">Carregando evolucao...</p>;
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-cyan-300">Evolucao</h1>
        <p className="mt-2 text-zinc-400">Compare cada exercicio com os primeiros e ultimos registros.</p>
        {syncError && (
          <p className="mt-3 rounded-lg border border-red-800/60 bg-red-950/40 px-3 py-2 text-sm text-red-200">
            {syncError}
          </p>
        )}
      </header>

      <section className="grid gap-4 lg:grid-cols-2">
        {summary.map((item) => {
          const weightGain = item.lastWeight - item.firstWeight;
          const repsGain = item.lastReps - item.firstReps;

          return (
            <article key={item.templateName} className="rounded-2xl border border-cyan-900/70 bg-zinc-950/60 p-4">
              <p className="text-lg font-semibold text-zinc-100">{item.templateName}</p>
              <p className="mt-1 text-sm text-zinc-400">Sessoes registradas: {item.sessions}</p>
              <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-xl border border-cyan-900 bg-zinc-900/80 p-3">
                  <p className="text-zinc-400">Peso</p>
                  <p className="mt-1 text-cyan-300">
                    {item.firstWeight} kg -&gt; {item.lastWeight} kg ({weightGain >= 0 ? "+" : ""}
                    {weightGain} kg)
                  </p>
                </div>
                <div className="rounded-xl border border-cyan-900 bg-zinc-900/80 p-3">
                  <p className="text-zinc-400">Repeticoes</p>
                  <p className="mt-1 text-cyan-300">
                    {item.firstReps} -&gt; {item.lastReps} ({repsGain >= 0 ? "+" : ""}
                    {repsGain})
                  </p>
                </div>
              </div>
            </article>
          );
        })}

        {summary.length === 0 && (
          <p className="rounded-xl border border-cyan-900/70 bg-zinc-950/60 p-4 text-zinc-400">
            Registre treinos na tela de Treinos para ver sua evolucao aqui.
          </p>
        )}
      </section>

      <section className="rounded-2xl border border-cyan-900/70 bg-zinc-950/60 p-4">
        <h2 className="text-xl font-semibold text-zinc-100">Linha de progresso recente</h2>
        <div className="mt-4 space-y-2">
          {recentLogs.length === 0 && <p className="text-sm text-zinc-400">Sem registros recentes.</p>}
          {recentLogs.map((log) => (
            <article
              key={log.id}
              className="flex items-center justify-between rounded-xl border border-cyan-950 bg-zinc-900/70 px-3 py-2 text-sm"
            >
              <div>
                <p className="text-zinc-100">{log.templateName}</p>
                <p className="text-zinc-500">{new Date(log.date).toLocaleDateString("pt-BR")}</p>
              </div>
              <p className="text-cyan-300">
                {log.performedReps} reps x {log.performedWeight} kg
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
