"use client";

import { useMemo } from "react";
import Image from "next/image";
import { useAuth } from "@/lib/auth-context";
import { useUserTrainingData } from "@/lib/useUserTrainingData";

export default function PerfilPage() {
  const { user } = useAuth();
  const { data, ready, syncError, updateProfile } = useUserTrainingData(user?.uid);

  const stats = useMemo(() => {
    const totalVolume = data.logs.reduce(
      (accumulator, log) => accumulator + log.performedReps * log.performedWeight,
      0
    );

    return {
      totalExercises: data.templates.length,
      totalSessions: data.logs.length,
      totalVolume,
    };
  }, [data.logs, data.templates.length]);

  if (!ready) {
    return <p className="text-zinc-400">Carregando perfil...</p>;
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-cyan-300">Perfil</h1>
        <p className="mt-2 text-zinc-400">Gerencie seus dados, configuracoes e resumo de performance.</p>
        {syncError && (
          <p className="mt-3 rounded-lg border border-red-800/60 bg-red-950/40 px-3 py-2 text-sm text-red-200">
            {syncError}
          </p>
        )}
      </header>

      <section className="rounded-2xl border border-cyan-900/70 bg-zinc-950/60 p-5">
        <h2 className="text-lg font-semibold text-zinc-100">Configuracoes do perfil</h2>
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <div className="relative h-20 w-20 overflow-hidden rounded-2xl border border-cyan-900/80 bg-zinc-900">
            {user?.photoURL ? (
              <Image src={user.photoURL} alt="Foto de perfil" fill className="object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-2xl text-cyan-300">T</div>
            )}
          </div>
          <div>
            <h2 className="text-xl font-semibold text-zinc-100">{user?.displayName ?? "Usuario"}</h2>
            <p className="text-sm text-zinc-400">{user?.email}</p>
          </div>
        </div>

        <form className="mt-6 grid gap-4 sm:grid-cols-2">
          <input
            value={data.profile.goal}
            onChange={(event) => updateProfile(event.target.value, data.profile.level)}
            className="rounded-xl border border-cyan-900 bg-zinc-900 px-3 py-2 text-zinc-100"
            placeholder="Meta principal"
          />
          <select
            value={data.profile.level}
            onChange={(event) =>
              updateProfile(
                data.profile.goal,
                event.target.value as (typeof data.profile)["level"]
              )
            }
            className="rounded-xl border border-cyan-900 bg-zinc-900 px-3 py-2 text-zinc-100"
          >
            <option value="Iniciante">Iniciante</option>
            <option value="Intermediario">Intermediario</option>
            <option value="Avancado">Avancado</option>
          </select>
        </form>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-cyan-900/70 bg-zinc-950/60 p-4">
          <p className="text-sm text-zinc-400">Exercicios cadastrados</p>
          <p className="mt-2 text-3xl font-bold text-cyan-300">{stats.totalExercises}</p>
        </article>
        <article className="rounded-2xl border border-cyan-900/70 bg-zinc-950/60 p-4">
          <p className="text-sm text-zinc-400">Sessoes registradas</p>
          <p className="mt-2 text-3xl font-bold text-cyan-300">{stats.totalSessions}</p>
        </article>
        <article className="rounded-2xl border border-cyan-900/70 bg-zinc-950/60 p-4">
          <p className="text-sm text-zinc-400">Volume total (kg x reps)</p>
          <p className="mt-2 text-3xl font-bold text-cyan-300">{stats.totalVolume}</p>
        </article>
      </section>
    </div>
  );
}
