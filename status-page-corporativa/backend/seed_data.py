import os
from datetime import timedelta

import django
from django.utils import timezone


os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
django.setup()

from apps.incidents.models import Incident  # noqa: E402
from apps.maintenances.models import Maintenance  # noqa: E402
from apps.services.models import Service  # noqa: E402


SERVICES = [
    (
        "Aplicativos Corporativos",
        "App de Auditoria",
        "Aplicativo interno para acompanhamento de auditorias operacionais.",
        Service.Status.OPERATIONAL,
        99.98,
        "Governanca Operacional",
        Service.Criticality.ALTA,
    ),
    (
        "Aplicativos Corporativos",
        "App de Indicadores",
        "Portal corporativo para consulta de indicadores executivos.",
        Service.Status.OPERATIONAL,
        99.95,
        "BI Corporativo",
        Service.Criticality.ALTA,
    ),
    (
        "Aplicativos Corporativos",
        "App de Contestacao",
        "Sistema de registro e acompanhamento de contestacoes internas.",
        Service.Status.OPERATIONAL,
        99.91,
        "Operacoes",
        Service.Criticality.MEDIA,
    ),
    (
        "Aplicativos Corporativos",
        "App de Gestao Operacional",
        "Aplicativo de apoio a rotinas de gestao operacional.",
        Service.Status.OPERATIONAL,
        99.88,
        "Gestao Operacional",
        Service.Criticality.ALTA,
    ),
    (
        "Bots e Automacoes",
        "Bot de Notificacao Ativa",
        "Automacao para envio de comunicados operacionais recorrentes.",
        Service.Status.OPERATIONAL,
        99.93,
        "Automacoes",
        Service.Criticality.MEDIA,
    ),
    (
        "Bots e Automacoes",
        "Bot de Auditoria Automatica",
        "Bot responsavel por validacoes automaticas em bases operacionais.",
        Service.Status.DEGRADED,
        97.42,
        "Automacoes",
        Service.Criticality.ALTA,
    ),
    (
        "Bots e Automacoes",
        "Bot de Envio de Relatorios",
        "Automacao de distribuicao de relatorios periodicos.",
        Service.Status.OPERATIONAL,
        99.76,
        "BI Corporativo",
        Service.Criticality.MEDIA,
    ),
    (
        "Bots e Automacoes",
        "Bot de Integracao Teams/Forms",
        "Bot para consolidar entradas de Forms e comunicacoes no Teams.",
        Service.Status.OPERATIONAL,
        99.70,
        "Automacoes",
        Service.Criticality.MEDIA,
    ),
    (
        "Indicadores e Relatorios",
        "Indicador de Falhas Criticas",
        "Indicador diario usado no acompanhamento de falhas criticas.",
        Service.Status.DOWN,
        94.20,
        "BI Corporativo",
        Service.Criticality.CRITICA,
    ),
    (
        "Indicadores e Relatorios",
        "Indicador de Reincidencia",
        "Indicador de recorrencia de eventos operacionais.",
        Service.Status.OPERATIONAL,
        99.65,
        "BI Corporativo",
        Service.Criticality.ALTA,
    ),
    (
        "Indicadores e Relatorios",
        "Relatorio Diario de Falhas",
        "Relatorio consolidado de falhas para acompanhamento diario.",
        Service.Status.OPERATIONAL,
        99.82,
        "BI Corporativo",
        Service.Criticality.ALTA,
    ),
    (
        "Indicadores e Relatorios",
        "Dashboard Operacional",
        "Dashboard com visao executiva de indicadores operacionais.",
        Service.Status.VALIDATING,
        98.95,
        "BI Corporativo",
        Service.Criticality.CRITICA,
    ),
    (
        "Integracoes e APIs",
        "API de Consulta Operacional",
        "API interna para consulta de informacoes operacionais.",
        Service.Status.OPERATIONAL,
        99.99,
        "Arquitetura",
        Service.Criticality.CRITICA,
    ),
    (
        "Integracoes e APIs",
        "Integracao SharePoint",
        "Integracao para leitura e escrita de artefatos operacionais.",
        Service.Status.OPERATIONAL,
        99.71,
        "Automacoes",
        Service.Criticality.MEDIA,
    ),
    (
        "Integracoes e APIs",
        "Integracao Power Automate",
        "Fluxos de apoio a processos e notificacoes operacionais.",
        Service.Status.OPERATIONAL,
        99.64,
        "Automacoes",
        Service.Criticality.ALTA,
    ),
    (
        "Integracoes e APIs",
        "Integracao Teams",
        "Integracao de mensagens para canais internos de acompanhamento.",
        Service.Status.MAINTENANCE,
        99.50,
        "Comunicacao Operacional",
        Service.Criticality.MEDIA,
    ),
]


def seed_services():
    now = timezone.now()
    created = {}
    for group, name, description, status, uptime, owner, criticality in SERVICES:
        service, _ = Service.objects.update_or_create(
            name=name,
            defaults={
                "group": group,
                "description": description,
                "status": status,
                "uptime": uptime,
                "last_check": now,
                "owner": owner,
                "criticality": criticality,
            },
        )
        created[name] = service
    return created


def seed_incidents(services):
    now = timezone.now()
    incident_service = services["Indicador de Falhas Criticas"]

    Incident.objects.update_or_create(
        summary="Falha na atualizacao do indicador de falhas criticas impactando o acompanhamento diario.",
        defaults={
            "service": incident_service,
            "severity": Incident.Severity.ALTA,
            "status": Incident.Status.INVESTIGANDO,
            "description": (
                "Foi identificada falha na rotina de atualizacao da base diaria "
                "do indicador. O time esta validando a origem do erro e "
                "acompanhando nova execucao."
            ),
            "impact": "Dashboard operacional sem atualizacao mais recente.",
            "workaround": "Utilizar a ultima base consolidada disponivel ate a regularizacao.",
            "root_cause": "",
            "opened_at": now - timedelta(hours=2),
            "updated_at": now - timedelta(minutes=30),
            "resolved_at": None,
        },
    )

    Incident.objects.update_or_create(
        summary="Instabilidade pontual no envio automatico de relatorios operacionais.",
        defaults={
            "service": services["Bot de Envio de Relatorios"],
            "severity": Incident.Severity.MEDIA,
            "status": Incident.Status.RESOLVIDO,
            "description": "Atraso identificado no envio de um lote de relatorios diarios.",
            "impact": "Parte dos usuarios recebeu o relatorio com atraso.",
            "workaround": "",
            "root_cause": "Fila de processamento temporariamente acima do limite esperado.",
            "opened_at": now - timedelta(days=3, hours=4),
            "updated_at": now - timedelta(days=3, hours=2),
            "resolved_at": now - timedelta(days=3, hours=2),
        },
    )


def seed_maintenances(services):
    now = timezone.now()

    Maintenance.objects.update_or_create(
        title="Atualizacao programada da integracao Teams",
        defaults={
            "service": services["Integracao Teams"],
            "description": "Janela para atualizacao de conectores e validacao de envio de mensagens.",
            "impact": "Comunicados automaticos podem sofrer atraso durante a janela.",
            "start": now + timedelta(days=1, hours=1),
            "end": now + timedelta(days=1, hours=3),
            "owner": "Comunicacao Operacional",
            "status": Maintenance.Status.SCHEDULED,
        },
    )

    Maintenance.objects.update_or_create(
        title="Manutencao concluida no dashboard operacional",
        defaults={
            "service": services["Dashboard Operacional"],
            "description": "Ajuste preventivo em consultas agregadas do dashboard.",
            "impact": "Sem impacto apos conclusao da janela.",
            "start": now - timedelta(days=5, hours=3),
            "end": now - timedelta(days=5, hours=1),
            "owner": "BI Corporativo",
            "status": Maintenance.Status.COMPLETED,
        },
    )


def run():
    services = seed_services()
    seed_incidents(services)
    seed_maintenances(services)
    print("Dados iniciais criados ou atualizados com sucesso.")


if __name__ == "__main__":
    run()
