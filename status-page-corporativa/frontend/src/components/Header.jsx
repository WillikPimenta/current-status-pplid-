import { formatDateTime } from "../utils/statusUtils";


export default function Header({ lastUpdated }) {
  return (
    <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
          Status Page Corporativa
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
          Status Operacional Corporativo
        </h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">
          Monitoramento de aplicativos, automacoes e indicadores criticos
        </p>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-sm">
        <span className="block font-medium text-slate-900">Ultima atualizacao</span>
        {formatDateTime(lastUpdated)}
      </div>
    </header>
  );
}
