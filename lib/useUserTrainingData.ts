"use client";

import { firestore } from "@/lib/firebase";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { UserTrainingData, WorkoutLog, WorkoutTemplate } from "@/lib/types";

type AddLogInput = Omit<WorkoutLog, "id" | "date"> & {
  date?: string;
};

const DEFAULT_DATA: UserTrainingData = {
  profile: {
    goal: "Hipertrofia",
    level: "Iniciante",
  },
  templates: [],
  logs: [],
};

function normalize(raw?: Partial<UserTrainingData>): UserTrainingData {
  return {
    profile: raw?.profile ?? DEFAULT_DATA.profile,
    templates: raw?.templates ?? [],
    logs: raw?.logs ?? [],
  };
}

export function useUserTrainingData(uid?: string | null) {
  const [data, setData] = useState<UserTrainingData>(DEFAULT_DATA);
  const [ready, setReady] = useState(true);
  const [syncError, setSyncError] = useState<string | null>(null);

  useEffect(() => {
    if (!uid) {
      setSyncError(null);
      return;
    }

    const trainingRef = doc(firestore, "users", uid, "training", "state");
    setReady(false);
    setSyncError(null);

    const unsubscribe = onSnapshot(
      trainingRef,
      async (snapshot) => {
        if (!snapshot.exists()) {
          try {
            await setDoc(trainingRef, DEFAULT_DATA);
            setData(DEFAULT_DATA);
          } catch {
            setSyncError("Sem permissao para criar dados no Firestore.");
          } finally {
            setReady(true);
          }
          return;
        }

        setData(normalize(snapshot.data() as Partial<UserTrainingData>));
        setReady(true);
      },
      () => {
        setSyncError("Sem permissao no Firestore. Ajuste as regras de seguranca.");
        setReady(true);
      }
    );

    return () => unsubscribe();
  }, [uid]);

  function persist(next: UserTrainingData) {
    if (!uid) {
      return;
    }

    const trainingRef = doc(firestore, "users", uid, "training", "state");
    setData(next);
    void setDoc(trainingRef, next).catch(() => {
      setSyncError("Falha ao salvar no Firestore por falta de permissao.");
    });
  }

  function addTemplate(input: Omit<WorkoutTemplate, "id">) {
    const next: UserTrainingData = {
      ...data,
      templates: [
        ...data.templates,
        {
          ...input,
          id: crypto.randomUUID(),
        },
      ],
    };

    persist(next);
  }

  function addLog(input: AddLogInput) {
    const { date, ...rest } = input;

    const next: UserTrainingData = {
      ...data,
      logs: [
        ...data.logs,
        {
          ...rest,
          id: crypto.randomUUID(),
          date: date ?? new Date().toISOString(),
        },
      ],
    };

    persist(next);
  }

  function updateProfile(goal: string, level: UserTrainingData["profile"]["level"]) {
    const next: UserTrainingData = {
      ...data,
      profile: {
        goal,
        level,
      },
    };

    persist(next);
  }

  return {
    data: uid ? data : DEFAULT_DATA,
    ready: uid ? ready : true,
    syncError,
    addTemplate,
    addLog,
    updateProfile,
  };
}
