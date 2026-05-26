export default function ErrorBanner({ show }) {
  if (!show) {
    return null;
  }

  return (
    <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
      API indisponivel no momento. Exibindo dados locais de demonstracao.
    </div>
  );
}
