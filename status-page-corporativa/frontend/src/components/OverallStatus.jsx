import { getOverallStatus } from "../utils/statusUtils";


export default function OverallStatus({ services }) {
  const status = getOverallStatus(services);

  return (
    <section className={`rounded-3xl border p-6 shadow-soft ${status.tone}`}>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-4">
          <span
            className={`mt-1 h-4 w-4 rounded-full ${status.dot}`}
            aria-hidden="true"
          />
          <div>
            <h2 className="text-2xl font-bold">{status.title}</h2>
            <p className="mt-2 text-sm opacity-80">{status.description}</p>
          </div>
        </div>
        <div className="rounded-2xl bg-white/70 px-4 py-3 text-sm font-medium">
          Monitoramento continuo do ambiente corporativo
        </div>
      </div>
    </section>
  );
}
