export type Equipment = {
  id: string;
  name: string;
  targetMuscles: string;
  howToUse: string;
  image: string;
};

export type WorkoutTemplate = {
  id: string;
  name: string;
  equipmentId: string;
  sets: number;
  targetReps: number;
  targetWeight: number;
};

export type WorkoutSeries = {
  repsMin: number;
  repsMax: number;
  weight: number;
};

export type WorkoutLog = {
  id: string;
  templateId: string;
  date: string;
  performedReps: number;
  performedWeight: number;
  exerciseName?: string;
  performedSets?: number;
  plannedReps?: number;
  plannedWeight?: number;
  series?: WorkoutSeries[];
};

export type UserProfileData = {
  goal: string;
  level: "Iniciante" | "Intermediario" | "Avancado";
};

export type UserTrainingData = {
  profile: UserProfileData;
  templates: WorkoutTemplate[];
  logs: WorkoutLog[];
};
