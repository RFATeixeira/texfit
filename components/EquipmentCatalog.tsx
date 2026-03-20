import Image from "next/image";
import { EQUIPMENTS } from "@/lib/equipment";

export function EquipmentCatalog() {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold text-cyan-300">Aparelhos da academia</h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {EQUIPMENTS.map((equipment) => (
          <article
            key={equipment.id}
            className="rounded-2xl border border-cyan-900/80 bg-zinc-950/70 p-4 shadow-[0_0_0_1px_rgba(34,211,238,0.1)]"
          >
            <div className="relative mb-4 h-36 overflow-hidden rounded-xl border border-cyan-950 bg-zinc-900">
              <Image src={equipment.image} alt={equipment.name} fill className="object-cover" />
            </div>
            <h3 className="text-lg font-semibold text-zinc-100">{equipment.name}</h3>
            <p className="mt-1 text-sm text-cyan-200">Foco: {equipment.targetMuscles}</p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">{equipment.howToUse}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
