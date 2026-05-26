import {
  formatDateTime,
  getMaintenanceStatusLabel,
} from "../utils/statusUtils";


export default function MaintenanceList({ maintenances }) {
  const upcoming = maintenances.filter((maintenance) =>
    ["scheduled", "in_progress"].includes(maintenance.status),
  );

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-950">
          Manutencoes programadas
        </h2>
        <p className="text-sm text-slate-500">
          Janelas planejadas com possivel impacto operacional.
        </p>
      </div>

      {upcoming.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 text-slate-600">
          Nenhuma manutencao programada para os proximos periodos.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {upcoming.map((maintenance) => (
            <article
              key={maintenance.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-slate-950">
                    {maintenance.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {maintenance.service_name}
                  </p>
                </div>
                <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 ring-1 ring-sky-200">
                  {getMaintenanceStatusLabel(maintenance.status)}
                </span>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                {maintenance.description}
              </p>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-slate-500">Janela</dt>
                  <dd className="font-semibold text-slate-900">
                    {formatDateTime(maintenance.start)} ate{" "}
                    {formatDateTime(maintenance.end)}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Impacto</dt>
                  <dd className="font-semibold text-slate-900">
                    {maintenance.impact || "Nao informado"}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Responsavel</dt>
                  <dd className="font-semibold text-slate-900">
                    {maintenance.owner || "Nao informado"}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
