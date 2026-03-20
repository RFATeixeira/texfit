import { Equipment } from "@/lib/types";

export const EQUIPMENTS: Equipment[] = [
  {
    id: "supino-reto",
    name: "Supino Reto",
    targetMuscles: "Peitoral, ombros e triceps",
    howToUse:
      "Mantenha os pes firmes no chao, desca a barra ate a linha media do peito e suba com controle.",
    image: "/equipments/supino-reto-barra.png",
  },
  {
    id: "puxador-frontal",
    name: "Puxador Frontal",
    targetMuscles: "Dorsais e biceps",
    howToUse:
      "Puxe a barra em direcao ao peito sem balancar o tronco. Controle a subida para manter tensao.",
    image: "/equipments/lat-pulldown.svg",
  },
  {
    id: "leg-press",
    name: "Leg Press",
    targetMuscles: "Quadriceps, gluteos e posteriores",
    howToUse:
      "Posicione os pes na plataforma, desca ate 90 graus de joelho e empurre sem estender totalmente.",
    image: "/equipments/leg-press.svg",
  },
  {
    id: "cadeira-extensora",
    name: "Cadeira Extensora",
    targetMuscles: "Quadriceps",
    howToUse:
      "Ajuste o encosto, estenda os joelhos ate quase travar e desca de forma lenta.",
    image: "/equipments/leg-extension.svg",
  },
  {
    id: "remada-baixa",
    name: "Remada Baixa",
    targetMuscles: "Costas medias e biceps",
    howToUse:
      "Mantenha o peito aberto, puxe o cabo em direcao ao abdome e retorne sem arredondar as costas.",
    image: "/equipments/seated-row.svg",
  },
  {
    id: "desenvolvimento",
    name: "Desenvolvimento no Smith",
    targetMuscles: "Ombros e triceps",
    howToUse:
      "Com postura neutra, empurre a barra para cima e retorne ate a altura do queixo.",
    image: "/equipments/shoulder-press.svg",
  },
];
