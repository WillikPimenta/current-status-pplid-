from django.db import models
from django.utils import timezone


class Service(models.Model):
    class Status(models.TextChoices):
        OPERATIONAL = "operational", "Operacional"
        DEGRADED = "degraded", "Degradado"
        DOWN = "down", "Indisponivel"
        MAINTENANCE = "maintenance", "Manutencao"
        VALIDATING = "validating", "Em validacao"

    class Criticality(models.TextChoices):
        BAIXA = "baixa", "Baixa"
        MEDIA = "media", "Media"
        ALTA = "alta", "Alta"
        CRITICA = "critica", "Critica"

    name = models.CharField(max_length=140)
    group = models.CharField(max_length=120)
    description = models.TextField()
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.OPERATIONAL,
    )
    uptime = models.FloatField(default=100.0)
    last_check = models.DateTimeField(default=timezone.now)
    owner = models.CharField(max_length=120, blank=True)
    criticality = models.CharField(
        max_length=20,
        choices=Criticality.choices,
        default=Criticality.MEDIA,
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["group", "name"]
        verbose_name = "Servico"
        verbose_name_plural = "Servicos"

    def __str__(self):
        return self.name
