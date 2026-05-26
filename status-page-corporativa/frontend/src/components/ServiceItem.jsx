import {
  formatDateTime,
  getSeverityColor,
  getSeverityLabel,
  getStatusColor,
  getStatusDotColor,
  getStatusLabel,
} from "../utils/statusUtils";


export default function ServiceItem({ service }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span
              className={`h-3 w-3 rounded-full ${getStatusDotColor(service.status)}`}
              aria-hidden="true"
            />
            <h3 className="font-semibold text-slate-950">{service.name}</h3>
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {service.description}
          </p>
        </div>
        <span
          className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ${getStatusColor(service.status)}`}
        >
          {getStatusLabel(service.status)}
        </span>
      </div>

      <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <dt className="text-slate-500">Uptime 30 dias</dt>
          <dd className="mt-1 font-semibold text-slate-900">
            {Number(service.uptime).toFixed(2)}%
          </dd>
        </div>
        <div>
          <dt className="text-slate-500">Ultima verificacao</dt>
          <dd className="mt-1 font-semibold text-slate-900">
            {formatDateTime(service.last_check)}
          </dd>
        </div>
        <div>
          <dt className="text-slate-500">Criticidade</dt>
          <dd className="mt-1">
            <span
              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${getSeverityColor(service.criticality)}`}
            >
              {getSeverityLabel(service.criticality)}
            </span>
          </dd>
        </div>
        <div>
          <dt className="text-slate-500">Responsavel</dt>
          <dd className="mt-1 font-semibold text-slate-900">
            {service.owner || "Nao informado"}
          </dd>
        </div>
      </dl>
    </article>
  );
}
