import {
  formatDateTime,
  getIncidentStatusLabel,
  getMaintenanceStatusLabel,
  getSeverityLabel,
} from "../utils/statusUtils";


export default function HistoryTimeline({ incidents, maintenances }) {
  const resolvedIncidents = incidents
    .filter((incident) => incident.status === "resolvido")
    .map((incident) => ({
      id: `incident-${incident.id}`,
      type: "Incidente resolvido",
      title: incident.summary,
      meta: `${incident.service_name} - ${getSeverityLabel(incident.severity)} - ${getIncidentStatusLabel(incident.status)}`,
      date: incident.resolved_at || incident.updated_at,
    }));

  const completedMaintenances = maintenances
    .filter((maintenance) => maintenance.status === "completed")
    .map((maintenance) => ({
      id: `maintenance-${maintenance.id}`,
      type: "Manutencao concluida",
      title: maintenance.title,
      meta: `${maintenance.service_name} - ${getMaintenanceStatusLabel(maintenance.status)}`,
      date: maintenance.end,
    }));

  const events = [...resolvedIncidents, ...completedMaintenances]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 8);

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-950">Historico recente</h2>
        <p className="text-sm text-slate-500">
          Eventos operacionais encerrados e manutencoes concluidas.
        </p>
      </div>

      {events.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 text-slate-600">
          Nenhum evento historico registrado.
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <ol className="relative space-y-6 border-l border-slate-200 pl-6">
            {events.map((event) => (
              <li key={event.id} className="relative">
                <span
                  className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-teal-600 ring-4 ring-white"
                  aria-hidden="true"
                />
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                  {event.type}
                </p>
                <h3 className="mt-1 font-semibold text-slate-950">
                  {event.title}
                </h3>
                <p className="mt-1 text-sm text-slate-500">{event.meta}</p>
                <time className="mt-2 block text-sm text-slate-500">
                  {formatDateTime(event.date)}
                </time>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
