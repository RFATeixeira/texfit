import { Equipment, WorkoutTemplate } from "@/lib/types";

export type TrainingGroup = "Peito" | "Perna" | "Perna 2" | "Costas" | "Biceps" | "Outros";

export const TRAINING_GROUP_ORDER: TrainingGroup[] = [
  "Peito",
  "Perna",
  "Perna 2",
  "Costas",
  "Biceps",
  "Outros",
];

function includesAny(text: string, keywords: string[]) {
  return keywords.some((keyword) => text.includes(keyword));
}

export function resolveTrainingGroup(templateName: string, targetMuscles: string): TrainingGroup {
  const haystack = `${templateName} ${targetMuscles}`.toLowerCase();

  if (includesAny(haystack, ["peito", "supino", "peitoral"])) {
    return "Peito";
  }

  if (includesAny(haystack, ["posterior", "glute", "isquio", "stiff", "mesa flexora", "levantamento terra"])) {
    return "Perna 2";
  }

  if (includesAny(haystack, ["perna", "quadriceps", "leg", "extensora", "agach", "panturrilha"])) {
    return "Perna";
  }

  if (includesAny(haystack, ["costas", "dors", "remada", "puxador", "pulldown"])) {
    return "Costas";
  }

  if (includesAny(haystack, ["biceps", "rosca"])) {
    return "Biceps";
  }

  return "Outros";
}

export type TemplateWithEquipment = {
  template: WorkoutTemplate;
  equipment?: Equipment;
};

export function groupTemplatesByTrainingGroup(templates: TemplateWithEquipment[]) {
  const groups = new Map<TrainingGroup, TemplateWithEquipment[]>();

  for (const key of TRAINING_GROUP_ORDER) {
    groups.set(key, []);
  }

  for (const item of templates) {
    const group = resolveTrainingGroup(item.template.name, item.equipment?.targetMuscles ?? "");
    groups.get(group)?.push(item);
  }

  return TRAINING_GROUP_ORDER.map((group) => ({
    group,
    templates: groups.get(group) ?? [],
  })).filter((entry) => entry.templates.length > 0);
}
