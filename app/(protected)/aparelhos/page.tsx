import { EquipmentCatalog } from "@/components/EquipmentCatalog";

export default function AparelhosPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-cyan-300">Aparelhos</h1>
        <p className="mt-2 text-zinc-400">Consulte os aparelhos e veja como usar cada um.</p>
      </header>

      <EquipmentCatalog />
    </div>
  );
}
