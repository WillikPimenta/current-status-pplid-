import { useState } from "react";

import {
  formatDateTime,
  getIncidentStatusLabel,
  getSeverityColor,
  getSeverityLabel,
} from "../utils/statusUtils";


export default function IncidentCard({ incident }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const text = `[STATUS OPERACIONAL]
Incidente: ${incident.summary}
Servico afetado: ${incident.service_name}
Severidade: ${getSeverityLabel(incident.severity)}
Status: ${getIncidentStatusLabel(incident.status)}
Impacto: ${incident.impact || "Nao informado"}
Ultima atualizacao: ${formatDateTime(incident.updated_at)}`;

    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <article className="rounded-3xl border border-red-100 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex items-start gap-3">
          <span className="mt-2 h-3 w-3 rounded-full bg-red-500" aria-hidden="true" />
          <div>
            <h3 className="text-xl font-bold leading-8 text-slate-950">
              {incident.summary}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {incident.description}
            </p>
          </div>
        </div>
        <span
          className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold ring-1 ${getSeverityColor(incident.severity)}`}
        >
          {getSeverityLabel(incident.severity)}
        </span>
      </div>

      <dl className="mt-6 grid gap-4 text-sm md:grid-cols-2">
        <div>
          <dt className="text-slate-500">Servico afetado</dt>
          <dd className="mt-1 font-semibold text-slate-900">
            {incident.service_name}
          </dd>
        </div>
        <div>
          <dt className="text-slate-500">Status</dt>
          <dd className="mt-1 font-semibold text-slate-900">
            {getIncidentStatusLabel(incident.status)}
          </dd>
        </div>
        <div>
          <dt className="text-slate-500">Impacto</dt>
          <dd className="mt-1 font-semibold text-slate-900">
            {incident.impact || "Nao informado"}
          </dd>
        </div>
        {incident.workaround && (
          <div>
            <dt className="text-slate-500">Contorno</dt>
            <dd className="mt-1 font-semibold text-slate-900">
              {incident.workaround}
            </dd>
          </div>
        )}
        <div>
          <dt className="text-slate-500">Aberto em</dt>
          <dd className="mt-1 font-semibold text-slate-900">
            {formatDateTime(incident.opened_at)}
          </dd>
        </div>
        <div>
          <dt className="text-slate-500">Ultima atualizacao</dt>
          <dd className="mt-1 font-semibold text-slate-900">
            {formatDateTime(incident.updated_at)}
          </dd>
        </div>
      </dl>

      <button
        type="button"
        onClick={handleCopy}
        className="mt-6 rounded-xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        {copied ? "Resumo copiado" : "Copiar resumo"}
      </button>
    </article>
  );
}
