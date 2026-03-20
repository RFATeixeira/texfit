"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { EQUIPMENTS } from "@/lib/equipment";
import { groupTemplatesByTrainingGroup } from "@/lib/training-groups";
import { useUserTrainingData } from "@/lib/useUserTrainingData";

const FALLBACK_EQUIPMENT_IMAGE = "/equipments/supino-reto-barra.png";
const REST_SECONDS = 60;

function EquipmentCardImage({ src, alt }: { src: string; alt: string }) {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = hasError || !src ? FALLBACK_EQUIPMENT_IMAGE : src;

  return (
    <Image
      src={resolvedSrc}
      alt={alt}
      fill
      className="object-cover"
      onError={() => {
        if (!hasError) {
          setHasError(true);
        }
      }}
    />
  );
}

type Phase = "idle" | "countdown" | "running" | "finished";

export default function TreinoEmAndamentoPage() {
  const params = useParams<{ templateId: string }>();
  const templateId = params.templateId;

  const { user } = useAuth();
  const { data, ready, syncError, addLog } = useUserTrainingData(user?.uid);

  const templatesWithEquipment = useMemo(
    () =>
      data.templates.map((template) => ({
        template,
        equipment: EQUIPMENTS.find((equipment) => equipment.id === template.equipmentId),
      })),
    [data.templates]
  );

  const selected = useMemo(
    () => templatesWithEquipment.find(({ template }) => template.id === templateId),
    [templateId, templatesWithEquipment]
  );

  const otherTemplatesByGroup = useMemo(() => {
    const others = templatesWithEquipment.filter(({ template }) => template.id !== templateId);
    return groupTemplatesByTrainingGroup(others);
  }, [templateId, templatesWithEquipment]);

  const [phase, setPhase] = useState<Phase>("idle");
  const [countdown, setCountdown] = useState(3);
  const [currentSet, setCurrentSet] = useState(1);
  const [registeredSets, setRegisteredSets] = useState<number[]>([]);
  const [restLeft, setRestLeft] = useState(0);
  const logSavedRef = useRef(false);

  const totalSets = selected?.template.sets ?? 0;
  const isResting = phase === "running" && restLeft > 0;

  useEffect(() => {
    if (phase !== "countdown") {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setCountdown((current) => {
        if (current <= 1) {
          setPhase("running");
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => window.clearTimeout(timeoutId);
  }, [countdown, phase]);

  useEffect(() => {
    if (!isResting) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setRestLeft((current) => Math.max(0, current - 1));
    }, 1000);

    return () => window.clearTimeout(timeoutId);
  }, [isResting, restLeft]);

  useEffect(() => {
    if (phase !== "finished") {
      return;
    }

    if (!selected || logSavedRef.current) {
      return;
    }

    const doneSets = registeredSets.length;

    addLog({
      templateId: selected.template.id,
      exerciseName: selected.template.name,
      performedSets: doneSets,
      plannedReps: selected.template.targetReps,
      plannedWeight: selected.template.targetWeight,
      performedReps: selected.template.targetReps,
      performedWeight: selected.template.targetWeight,
      series: Array.from({ length: doneSets }, () => ({
        repsMin: selected.template.targetReps,
        repsMax: selected.template.targetReps,
        weight: selected.template.targetWeight,
      })),
    });

    logSavedRef.current = true;
  }, [addLog, phase, registeredSets.length, selected]);

  function handleStartTraining() {
    setPhase("countdown");
    setCountdown(3);
    setCurrentSet(1);
    setRegisteredSets([]);
    setRestLeft(0);
    logSavedRef.current = false;
  }

  function handleRegisterSet() {
    if (!selected || phase !== "running" || isResting) {
      return;
    }

    setRegisteredSets((current) => [...current, currentSet]);

    const nextSet = currentSet + 1;

    if (nextSet > totalSets) {
      setPhase("finished");
      setRestLeft(0);
      return;
    }

    setCurrentSet(nextSet);
    setRestLeft(REST_SECONDS);
  }

  if (!ready) {
    return <p className="text-zinc-400">Carregando treino...</p>;
  }

  if (!selected) {
    return (
      <div className="space-y-4">
        <p className="rounded-xl border border-red-900/70 bg-red-950/30 p-4 text-red-200">
          Treino nao encontrado.
        </p>
        <Link
          href="/adicionar-treino"
          className="inline-flex rounded-xl bg-cyan-400 px-4 py-2 font-semibold text-zinc-950 hover:brightness-110"
        >
          Voltar para treinos
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header>
        <Link href="/adicionar-treino" className="text-sm text-cyan-300 hover:text-cyan-200">
          ← Voltar
        </Link>
        <h1 className="mt-2 text-3xl font-bold text-cyan-300">{selected.template.name}</h1>
        <p className="mt-2 text-zinc-400">
          {selected.equipment?.name ?? "Sem aparelho"} · {selected.template.sets} series · alvo {selected.template.targetReps} reps com {selected.template.targetWeight} kg.
        </p>
        {syncError && (
          <p className="mt-3 rounded-lg border border-red-800/60 bg-red-950/40 px-3 py-2 text-sm text-red-200">
            {syncError}
          </p>
        )}
      </header>

      <section className="rounded-2xl border border-cyan-900/70 bg-zinc-950/60 p-5">
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 overflow-hidden rounded-lg border border-cyan-950 bg-zinc-900">
            <EquipmentCardImage src={selected.equipment?.image ?? FALLBACK_EQUIPMENT_IMAGE} alt={selected.template.name} />
          </div>
          <div>
            <p className="text-sm text-zinc-400">Serie atual</p>
            <p className="text-xl font-semibold text-zinc-100">
              {Math.min(currentSet, totalSets)} / {totalSets}
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {phase === "idle" && (
            <button
              type="button"
              onClick={handleStartTraining}
              className="w-full rounded-xl bg-cyan-400 px-4 py-3 font-semibold text-zinc-950 transition hover:brightness-110"
            >
              Iniciar treino
            </button>
          )}

          {phase === "countdown" && (
            <div className="rounded-xl border border-cyan-800/70 bg-cyan-950/30 p-5 text-center">
              <p className="text-sm text-zinc-300">Preparar...</p>
              <p className="mt-2 text-5xl font-bold text-cyan-300">{countdown}</p>
            </div>
          )}

          {phase === "running" && (
            <div className="space-y-3">
              {isResting ? (
                <div className="rounded-xl border border-amber-700/70 bg-amber-950/30 p-4 text-center">
                  <p className="text-sm text-amber-200">Descanso</p>
                  <p className="mt-2 text-4xl font-bold text-amber-300">{restLeft}s</p>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleRegisterSet}
                  className="w-full rounded-xl bg-cyan-400 px-4 py-3 font-semibold text-zinc-950 transition hover:brightness-110"
                >
                  Registrar serie
                </button>
              )}

              <button
                type="button"
                onClick={() => setPhase("finished")}
                className="w-full rounded-xl border border-cyan-700/70 px-4 py-2 text-sm font-semibold text-cyan-300 hover:bg-cyan-950/40"
              >
                Finalizar treino agora
              </button>
            </div>
          )}

          {phase === "finished" && (
            <div className="rounded-xl border border-cyan-800/70 bg-cyan-950/20 p-4">
              <p className="text-lg font-semibold text-cyan-300">Treino finalizado</p>
              <p className="mt-1 text-sm text-zinc-300">
                Series registradas: {registeredSets.length} de {totalSets}.
              </p>
              <button
                type="button"
                onClick={handleStartTraining}
                className="mt-4 rounded-xl border border-cyan-700/70 px-4 py-2 text-sm font-semibold text-cyan-300 hover:bg-cyan-950/40"
              >
                Treinar novamente
              </button>
            </div>
          )}
        </div>
      </section>

      {phase === "finished" && (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-cyan-300">Outros treinos personalizados</h2>

          {otherTemplatesByGroup.length === 0 && (
            <p className="rounded-xl border border-cyan-900/70 bg-zinc-950/60 p-4 text-zinc-400">
              Voce ainda nao possui outros treinos personalizados.
            </p>
          )}

          {otherTemplatesByGroup.map(({ group, templates }) => (
            <div key={group} className="space-y-3">
              <h3 className="text-lg font-semibold text-zinc-100">{group}</h3>
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {templates.map(({ template, equipment }) => (
                  <Link
                    key={template.id}
                    href={`/adicionar-treino/${template.id}`}
                    className="rounded-xl border border-cyan-900/70 bg-zinc-950/60 p-4 transition hover:border-cyan-500"
                  >
                    <p className="font-semibold text-zinc-100">{template.name}</p>
                    <p className="mt-1 text-sm text-zinc-400">{equipment?.name ?? "Sem aparelho"}</p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
