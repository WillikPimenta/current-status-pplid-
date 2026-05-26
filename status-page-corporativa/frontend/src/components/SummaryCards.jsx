import { countServicesByStatus } from "../utils/statusUtils";


const cards = [
  { key: "total", label: "Total de servicos", accent: "text-slate-900" },
  { key: "operational", label: "Operacionais", accent: "text-emerald-700" },
  { key: "degraded", label: "Degradados", accent: "text-amber-700" },
  { key: "down", label: "Indisponiveis", accent: "text-red-700" },
  { key: "maintenance", label: "Em manutencao", accent: "text-sky-700" },
  { key: "validating", label: "Em validacao", accent: "text-violet-700" },
];


export default function SummaryCards({ services }) {
  const counts = countServicesByStatus(services);

  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {cards.map((card) => (
        <article
          key={card.key}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <p className="text-sm font-medium text-slate-500">{card.label}</p>
          <p className={`mt-3 text-3xl font-bold ${card.accent}`}>
            {counts[card.key] ?? 0}
          </p>
        </article>
      ))}
    </section>
  );
}
