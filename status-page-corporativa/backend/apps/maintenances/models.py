from django.db import models

from apps.services.models import Service


class Maintenance(models.Model):
    class Status(models.TextChoices):
        SCHEDULED = "scheduled", "Programada"
        IN_PROGRESS = "in_progress", "Em andamento"
        COMPLETED = "completed", "Concluida"
        CANCELLED = "cancelled", "Cancelada"

    service = models.ForeignKey(
        Service,
        on_delete=models.CASCADE,
        related_name="maintenances",
    )
    title = models.CharField(max_length=180)
    description = models.TextField()
    impact = models.TextField(blank=True)
    start = models.DateTimeField()
    end = models.DateTimeField()
    owner = models.CharField(max_length=120, blank=True)
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.SCHEDULED,
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["start"]
        verbose_name = "Manutencao"
        verbose_name_plural = "Manutencoes"

    def __str__(self):
        return self.title
