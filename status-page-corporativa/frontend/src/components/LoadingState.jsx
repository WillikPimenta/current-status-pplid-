export default function LoadingState() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-soft">
        <div className="mx-auto h-10 w-10 rounded-full border-4 border-slate-200 border-t-teal-600" />
        <p className="mt-4 font-semibold text-slate-900">
          Carregando status operacional...
        </p>
        <p className="mt-2 text-sm text-slate-500">
          Consultando servicos, incidentes e manutencoes.
        </p>
      </div>
    </div>
  );
}
