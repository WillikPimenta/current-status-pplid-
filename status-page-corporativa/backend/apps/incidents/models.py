from django.db import models
from django.utils import timezone

from apps.services.models import Service


class Incident(models.Model):
    class Severity(models.TextChoices):
        BAIXA = "baixa", "Baixa"
        MEDIA = "media", "Media"
        ALTA = "alta", "Alta"
        CRITICA = "critica", "Critica"

    class Status(models.TextChoices):
        INVESTIGANDO = "investigando", "Investigando"
        IDENTIFICADO = "identificado", "Identificado"
        EM_CORRECAO = "em_correcao", "Em correcao"
        MONITORANDO = "monitorando", "Monitorando"
        RESOLVIDO = "resolvido", "Resolvido"

    service = models.ForeignKey(
        Service,
        on_delete=models.CASCADE,
        related_name="incidents",
    )
    severity = models.CharField(
        max_length=20,
        choices=Severity.choices,
        default=Severity.MEDIA,
    )
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.INVESTIGANDO,
    )
    summary = models.CharField(max_length=220)
    description = models.TextField()
    impact = models.TextField(blank=True)
    workaround = models.TextField(blank=True)
    root_cause = models.TextField(blank=True)
    opened_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(default=timezone.now)
    resolved_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at_model = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-opened_at"]
        verbose_name = "Incidente"
        verbose_name_plural = "Incidentes"

    def __str__(self):
        return self.summary
