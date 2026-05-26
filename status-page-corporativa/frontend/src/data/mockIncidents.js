export const mockIncidents = [
  {
    id: 1,
    service: 9,
    service_name: "Indicador de Falhas Criticas",
    service_group: "Indicadores e Relatorios",
    severity: "alta",
    status: "investigando",
    summary:
      "Falha na atualizacao do indicador de falhas criticas impactando o acompanhamento diario.",
    description:
      "Foi identificada falha na rotina de atualizacao da base diaria do indicador. O time esta validando a origem do erro e acompanhando nova execucao.",
    impact: "Dashboard operacional sem atualizacao mais recente.",
    workaround:
      "Utilizar a ultima base consolidada disponivel ate a regularizacao.",
    root_cause: "",
    opened_at: "2026-05-26T15:20:00-03:00",
    updated_at: "2026-05-26T15:50:00-03:00",
    resolved_at: null,
  },
  {
    id: 2,
    service: 7,
    service_name: "Bot de Envio de Relatorios",
    service_group: "Bots e Automacoes",
    severity: "media",
    status: "resolvido",
    summary: "Instabilidade pontual no envio automatico de relatorios operacionais.",
    description: "Atraso identificado no envio de um lote de relatorios diarios.",
    impact: "Parte dos usuarios recebeu o relatorio com atraso.",
    workaround: "",
    root_cause: "Fila de processamento temporariamente acima do limite esperado.",
    opened_at: "2026-05-23T09:10:00-03:00",
    updated_at: "2026-05-23T10:30:00-03:00",
    resolved_at: "2026-05-23T10:30:00-03:00",
  },
];
