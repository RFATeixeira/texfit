"use client";

import Image from "next/image";
import { FormEvent, useMemo, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { EQUIPMENTS } from "@/lib/equipment";
import { useUserTrainingData } from "@/lib/useUserTrainingData";

type DraftSeries = {
  repsMin: number;
  repsMax: number;
  weight: number;
};

type EditingField = {
  seriesIndex: number;
  field: "reps" | "weight";
} | null;

const FALLBACK_EQUIPMENT_IMAGE = "/equipments/supino-reto-barra.png";

function createInitialSeries() {
  return Array.from({ length: 4 }, () => ({
    repsMin: 10,
    repsMax: 12,
    weight: 20,
  }));
}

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

function RepsPickerModal({
  isOpen,
  repsMin,
  repsMax,
  onClose,
  onSave,
}: {
  isOpen: boolean;
  repsMin: number;
  repsMax: number;
  onClose: () => void;
  onSave: (repsMin: number, repsMax: number) => void;
}) {
  const [tempMin, setTempMin] = useState(repsMin);
  const [tempMax, setTempMax] = useState(repsMax);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-sm rounded-3xl border border-cyan-900/70 bg-zinc-950 p-6">
        <h3 className="text-lg font-semibold text-zinc-100">Editar Reps</h3>

        <div className="mt-6 space-y-6">
          <div className="flex flex-col gap-4">
            <div>
              <p className="text-sm text-zinc-400">Reps (de)</p>
              <div className="mt-2 text-3xl font-bold text-cyan-300">{tempMin}</div>
            </div>

            <input
              type="range"
              min="1"
              max="20"
              value={tempMin}
              onChange={(event) => {
                const value = Number(event.target.value);
                if (value <= tempMax) {
                  setTempMin(value);
                }
              }}
              className="w-full accent-cyan-400"
            />

            <div className="flex w-full gap-2 text-sm text-zinc-400">
              <span>1</span>
              <span className="flex-1" />
              <span>20</span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <p className="text-sm text-zinc-400">Reps (até)</p>
              <div className="mt-2 text-3xl font-bold text-cyan-300">{tempMax}</div>
            </div>

            <input
              type="range"
              min="1"
              max="20"
              value={tempMax}
              onChange={(event) => {
                const value = Number(event.target.value);
                if (value >= tempMin) {
                  setTempMax(value);
                }
              }}
              className="w-full accent-cyan-400"
            />

            <div className="flex w-full gap-2 text-sm text-zinc-400">
              <span>1</span>
              <span className="flex-1" />
              <span>20</span>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-cyan-900 bg-zinc-900 px-4 py-2 font-semibold text-zinc-300 hover:bg-zinc-800"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={() => {
              onSave(tempMin, tempMax);
              onClose();
            }}
            className="rounded-xl bg-cyan-400 px-4 py-2 font-semibold text-zinc-950 hover:brightness-110"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
}

function NumberPickerModal({
  isOpen,
  value,
  min,
  max,
  label,
  onClose,
  onSave,
}: {
  isOpen: boolean;
  value: number;
  min: number;
  max: number;
  label: string;
  onClose: () => void;
  onSave: (value: number) => void;
}) {
  const [tempValue, setTempValue] = useState(value);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-sm rounded-3xl border border-cyan-900/70 bg-zinc-950 p-6">
        <h3 className="text-lg font-semibold text-zinc-100">{label}</h3>

        <div className="mt-6 flex flex-col items-center gap-4">
          <div className="text-4xl font-bold text-cyan-300">{tempValue}</div>

          <input
            type="range"
            min={min}
            max={max}
            value={tempValue}
            onChange={(event) => setTempValue(Number(event.target.value))}
            className="w-full accent-cyan-400"
          />

          <div className="flex w-full gap-2 text-sm text-zinc-400">
            <span>{min}</span>
            <span className="flex-1" />
            <span>{max}</span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-cyan-900 bg-zinc-900 px-4 py-2 font-semibold text-zinc-300 hover:bg-zinc-800"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={() => {
              onSave(tempValue);
              onClose();
            }}
            className="rounded-xl bg-cyan-400 px-4 py-2 font-semibold text-zinc-950 hover:brightness-110"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
}

export default function TreinosPage() {
  const { user } = useAuth();
  const { data, ready, syncError, addTemplate } = useUserTrainingData(user?.uid);

  const [search, setSearch] = useState("");
  const [selectedEquipmentId, setSelectedEquipmentId] = useState<string | null>(null);
  const [exerciseName, setExerciseName] = useState("");
  const [series, setSeries] = useState<DraftSeries[]>(createInitialSeries());
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [editingField, setEditingField] = useState<EditingField>(null);

  const filteredEquipments = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return EQUIPMENTS;
    }

    return EQUIPMENTS.filter((equipment) => {
      const byName = equipment.name.toLowerCase().includes(normalizedSearch);
      const byMuscle = equipment.targetMuscles.toLowerCase().includes(normalizedSearch);

      return byName || byMuscle;
    });
  }, [search]);

  const selectedEquipment = useMemo(
    () => EQUIPMENTS.find((equipment) => equipment.id === selectedEquipmentId),
    [selectedEquipmentId]
  );

  const templatesWithEquipment = useMemo(
    () =>
      data.templates.map((template) => ({
        template,
        equipment: EQUIPMENTS.find((equipment) => equipment.id === template.equipmentId),
      })),
    [data.templates]
  );

  function resetDraft() {
    setSelectedEquipmentId(null);
    setExerciseName("");
    setSeries(createInitialSeries());
    setSaveMessage(null);
  }

  function updateSeries(index: number, partial: Partial<DraftSeries>) {
    setSeries((current) =>
      current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...partial } : item))
    );
  }

  function addSeriesRow() {
    setSeries((current) => {
      const last = current[current.length - 1] ?? { repsMin: 10, repsMax: 12, weight: 20 };

      return [
        ...current,
        {
          ...last,
        },
      ];
    });
  }

  function handleCreateTemplate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedEquipment) {
      return;
    }

    if (series.length === 0) {
      setSaveMessage("Adicione pelo menos uma serie para salvar o treino.");
      return;
    }

    const normalizedSeries = series.map((item) => ({
      repsMin: Math.max(1, Math.min(item.repsMin, item.repsMax)),
      repsMax: Math.max(1, Math.max(item.repsMin, item.repsMax)),
      weight: Math.max(1, item.weight),
    }));

    const averageReps = Math.round(
      normalizedSeries.reduce((acc, item) => acc + (item.repsMin + item.repsMax) / 2, 0) / normalizedSeries.length
    );
    const averageWeight = Math.round(
      normalizedSeries.reduce((acc, item) => acc + item.weight, 0) / normalizedSeries.length
    );

    addTemplate({
      name: exerciseName.trim() || selectedEquipment.name,
      equipmentId: selectedEquipment.id,
      sets: normalizedSeries.length,
      targetReps: averageReps,
      targetWeight: averageWeight,
    });

    setSaveMessage("Treino salvo com sucesso.");
    resetDraft();
  }

  const repsEditingField = editingField?.field === "reps" ? editingField : null;
  const weightEditingField = editingField?.field === "weight" ? editingField : null;

  if (!ready) {
    return <p className="text-zinc-400">Carregando seus treinos...</p>;
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-cyan-300">Treinos</h1>
        <p className="mt-2 text-zinc-400">
          Busque o aparelho, escolha no card e configure as series com faixa de reps e peso.
        </p>
        {syncError && (
          <p className="mt-3 rounded-lg border border-red-800/60 bg-red-950/40 px-3 py-2 text-sm text-red-200">
            {syncError}
          </p>
        )}
      </header>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-zinc-100">Buscar aparelho</h2>
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Busque por nome ou grupo muscular"
          className="w-full rounded-xl border border-cyan-900 bg-zinc-900 px-3 py-2 text-zinc-100"
        />

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {filteredEquipments.map((equipment) => {
            const active = selectedEquipment?.id === equipment.id;

            return (
              <div key={equipment.id}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedEquipmentId(equipment.id);
                    setExerciseName(equipment.name);
                    setSeries(createInitialSeries());
                  }}
                  className={
                    active
                      ? "w-full rounded-xl border border-cyan-400/80 bg-cyan-400/10 p-3 text-left transition"
                      : "w-full rounded-xl border border-cyan-900/70 bg-zinc-900/60 p-3 text-left transition hover:border-cyan-700"
                  }
                >
                  <div className="flex items-center gap-3">
                    <div className="relative h-16 w-16 overflow-hidden rounded-lg border border-cyan-950 bg-zinc-900">
                      <EquipmentCardImage src={equipment.image} alt={equipment.name} />
                    </div>
                    <div>
                      <p className="font-semibold text-zinc-100">{equipment.name}</p>
                      <p className="mt-1 text-sm text-zinc-400">{equipment.targetMuscles}</p>
                    </div>
                  </div>
                </button>

                {active && (
                  <form onSubmit={handleCreateTemplate} className="mt-3 rounded-xl border border-cyan-900/70 bg-zinc-950/60 p-5">
                    <h3 className="text-lg font-semibold text-zinc-100">Criar treino</h3>

                    <label className="mt-4 block text-sm text-zinc-300">
                      Nome do exercicio
                      <input
                        required
                        value={exerciseName}
                        onChange={(event) => setExerciseName(event.target.value)}
                        className="mt-1 w-full rounded-xl border border-cyan-900 bg-zinc-900 px-3 py-2 text-zinc-100"
                      />
                    </label>

                    <div className="mt-6 space-y-4">
                      <p className="text-sm text-zinc-300">Series</p>

                      <div className="overflow-x-auto rounded-lg border border-cyan-900/70">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b border-cyan-900/70 bg-zinc-900/70">
                              <th className="px-4 py-3 text-left text-xs font-semibold text-zinc-300">Serie</th>
                              <th className="px-4 py-3 text-center text-xs font-semibold text-zinc-300">Reps</th>
                              <th className="px-4 py-3 text-center text-xs font-semibold text-zinc-300">Peso (kg)</th>
                              <th></th>
                            </tr>
                          </thead>
                          <tbody>
                            {series.map((item, index) => (
                              <tr key={index} className="border-b border-cyan-900/30 hover:bg-zinc-900/40">
                                <td className="px-4 py-3 text-zinc-400 ">{index + 1}</td>
                                <td className="px-0 py-3 text-center">
                                  <button
                                    type="button"
                                    onClick={() => setEditingField({ seriesIndex: index, field: "reps" })}
                                    className="rounded-lg border border-cyan-900/70 bg-zinc-900 px-2 py-1 text-cyan-300 hover:bg-cyan-950/50"
                                  >
                                    {item.repsMin} a {item.repsMax}
                                  </button>
                                </td>
                                <td className="px-2 py-3 text-center">
                                  <button
                                    type="button"
                                    onClick={() => setEditingField({ seriesIndex: index, field: "weight" })}
                                    className="rounded-lg border border-cyan-900/70 bg-zinc-900 px-3 py-1 text-cyan-300 hover:bg-cyan-950/50"
                                  >
                                    {item.weight}
                                  </button>
                                </td>
                                <td className="px-1 py-3 text-center">
                                  <button
                                    type="button"
                                    onClick={() => setSeries(series.filter((_, i) => i !== index))}
                                    className="rounded-lg border border-red-800/70 bg-red-950/30 px-2 mr-2 py-1 text-red-300 hover:bg-red-900/50"
                                  >
                                    ✕
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <button
                        type="button"
                        onClick={addSeriesRow}
                        className="w-full rounded-xl border border-cyan-500/70 px-4 py-2 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400 hover:text-zinc-950"
                      >
                        + Adicionar serie
                      </button>
                    </div>

                    <button
                      type="submit"
                      className="mt-6 w-full rounded-xl bg-cyan-400 px-4 py-2 font-semibold text-zinc-950 transition hover:brightness-110"
                    >
                      Salvar exercicio no treino
                    </button>

                    {saveMessage && (
                      <p className="mt-3 rounded-lg border border-cyan-800/70 bg-cyan-950/30 px-3 py-2 text-sm text-cyan-200">
                        {saveMessage}
                      </p>
                    )}
                  </form>
                )}
              </div>
            );
          })}

          {filteredEquipments.length === 0 && (
            <p className="rounded-xl border border-cyan-900/70 bg-zinc-900/60 px-3 py-4 text-sm text-zinc-400">
              Nenhum aparelho encontrado para essa busca.
            </p>
          )}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-cyan-300">Seu treino personalizado</h2>
        {templatesWithEquipment.length === 0 && (
          <p className="rounded-xl border border-cyan-900/70 bg-zinc-950/60 p-4 text-zinc-400">
            Voce ainda nao criou exercicios. Comece selecionando um aparelho acima.
          </p>
        )}

        <div className="grid gap-4 lg:grid-cols-2">
          {templatesWithEquipment.map(({ template, equipment }) => (
            <article key={template.id} className="rounded-2xl border border-cyan-900/70 bg-zinc-950/60 p-4">
              <h3 className="text-lg font-semibold text-zinc-100">{template.name}</h3>
              <p className="mt-1 text-sm text-cyan-300">Aparelho: {equipment?.name ?? "Nao encontrado"}</p>
              <p className="mt-2 text-sm text-zinc-400">
                {template.sets} series x {template.targetReps} reps, carga alvo {template.targetWeight} kg.
              </p>
            </article>
          ))}
        </div>
      </section>

      {repsEditingField && (
        <RepsPickerModal
          isOpen
          repsMin={series[repsEditingField.seriesIndex]?.repsMin ?? 10}
          repsMax={series[repsEditingField.seriesIndex]?.repsMax ?? 12}
          onClose={() => setEditingField(null)}
          onSave={(repsMin, repsMax) => {
            updateSeries(repsEditingField.seriesIndex, { repsMin, repsMax });
          }}
        />
      )}

      {weightEditingField && (
        <NumberPickerModal
          isOpen
          value={series[weightEditingField.seriesIndex]?.weight ?? 20}
          min={1}
          max={100}
          label="Peso (kg)"
          onClose={() => setEditingField(null)}
          onSave={(value) => {
            updateSeries(weightEditingField.seriesIndex, { weight: value });
          }}
        />
      )}
    </div>
  );
}
