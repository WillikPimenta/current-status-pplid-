import IncidentCard from "./IncidentCard";


export default function IncidentList({ incidents }) {
  const activeIncidents = incidents.filter((incident) => incident.status !== "resolvido");

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-950">Incidentes ativos</h2>
        <p className="text-sm text-slate-500">
          Comunicacao executiva e tecnica dos eventos em andamento.
        </p>
      </div>

      {activeIncidents.length === 0 ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-800">
          Nenhum incidente ativo no momento.
        </div>
      ) : (
        <div className="grid gap-4">
          {activeIncidents.map((incident) => (
            <IncidentCard key={incident.id} incident={incident} />
          ))}
        </div>
      )}
    </section>
  );
}
