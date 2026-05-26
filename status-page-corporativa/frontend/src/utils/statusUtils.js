const serviceStatusMap = {
  operational: {
    label: "Operacional",
    color: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    dot: "bg-emerald-500",
  },
  degraded: {
    label: "Degradado",
    color: "bg-amber-50 text-amber-700 ring-amber-200",
    dot: "bg-amber-500",
  },
  down: {
    label: "Indisponivel",
    color: "bg-red-50 text-red-700 ring-red-200",
    dot: "bg-red-500",
  },
  maintenance: {
    label: "Manutencao",
    color: "bg-sky-50 text-sky-700 ring-sky-200",
    dot: "bg-sky-500",
  },
  validating: {
    label: "Em validacao",
    color: "bg-violet-50 text-violet-700 ring-violet-200",
    dot: "bg-violet-500",
  },
};

const severityMap = {
  baixa: {
    label: "Baixa",
    color: "bg-blue-50 text-blue-700 ring-blue-200",
  },
  media: {
    label: "Media",
    color: "bg-amber-50 text-amber-700 ring-amber-200",
  },
  alta: {
    label: "Alta",
    color: "bg-orange-50 text-orange-700 ring-orange-200",
  },
  critica: {
    label: "Critica",
    color: "bg-red-50 text-red-700 ring-red-200",
  },
};

const incidentStatusMap = {
  investigando: "Em investigacao",
  identificado: "Identificado",
  em_correcao: "Em correcao",
  monitorando: "Monitorando",
  resolvido: "Resolvido",
};

const maintenanceStatusMap = {
  scheduled: "Programada",
  in_progress: "Em andamento",
  completed: "Concluida",
  cancelled: "Cancelada",
};

export function getOverallStatus(services = []) {
  if (services.some((service) => service.status === "down")) {
    return {
      title: "Incidente critico em andamento",
      description: "Um ou mais servicos criticos estao indisponiveis.",
      tone: "bg-red-50 border-red-200 text-red-900",
      dot: "bg-red-500",
    };
  }

  if (services.some((service) => service.status === "degraded")) {
    return {
      title: "Degradacao parcial identificada",
      description: "Ha servicos operando com desempenho ou disponibilidade parcial.",
      tone: "bg-amber-50 border-amber-200 text-amber-900",
      dot: "bg-amber-500",
    };
  }

  if (services.some((service) => service.status === "maintenance")) {
    return {
      title: "Manutencao programada em andamento",
      description: "Ha servicos em janela operacional planejada.",
      tone: "bg-sky-50 border-sky-200 text-sky-900",
      dot: "bg-sky-500",
    };
  }

  return {
    title: "Todos os sistemas operacionais",
    description: "Nao ha incidentes ativos com impacto registrado.",
    tone: "bg-emerald-50 border-emerald-200 text-emerald-900",
    dot: "bg-emerald-500",
  };
}

export function countServicesByStatus(services = []) {
  return services.reduce(
    (counts, service) => ({
      ...counts,
      [service.status]: (counts[service.status] || 0) + 1,
    }),
    {
      total: services.length,
      operational: 0,
      degraded: 0,
      down: 0,
      maintenance: 0,
      validating: 0,
    },
  );
}

export function getStatusLabel(status) {
  return serviceStatusMap[status]?.label || status || "Nao informado";
}

export function getStatusColor(status) {
  return (
    serviceStatusMap[status]?.color ||
    "bg-slate-50 text-slate-700 ring-slate-200"
  );
}

export function getStatusDotColor(status) {
  return serviceStatusMap[status]?.dot || "bg-slate-400";
}

export function getSeverityLabel(severity) {
  return severityMap[severity]?.label || severity || "Nao informada";
}

export function getSeverityColor(severity) {
  return (
    severityMap[severity]?.color || "bg-slate-50 text-slate-700 ring-slate-200"
  );
}

export function getIncidentStatusLabel(status) {
  return incidentStatusMap[status] || status || "Nao informado";
}

export function getMaintenanceStatusLabel(status) {
  return maintenanceStatusMap[status] || status || "Nao informado";
}

export function groupServicesByCategory(services = []) {
  return services.reduce((groups, service) => {
    const groupName = service.group || "Sem categoria";
    return {
      ...groups,
      [groupName]: [...(groups[groupName] || []), service],
    };
  }, {});
}

export function formatDateTime(date) {
  if (!date) {
    return "Nao informado";
  }

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}
