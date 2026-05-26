# Generated manually for the initial project structure.

import django.utils.timezone
from django.db import migrations, models


class Migration(migrations.Migration):
    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name="Service",
            fields=[
                (
                    "id",
                    models.BigAutoField(
                        auto_created=True,
                        primary_key=True,
                        serialize=False,
                        verbose_name="ID",
                    ),
                ),
                ("name", models.CharField(max_length=140)),
                ("group", models.CharField(max_length=120)),
                ("description", models.TextField()),
                (
                    "status",
                    models.CharField(
                        choices=[
                            ("operational", "Operacional"),
                            ("degraded", "Degradado"),
                            ("down", "Indisponivel"),
                            ("maintenance", "Manutencao"),
                            ("validating", "Em validacao"),
                        ],
                        default="operational",
                        max_length=20,
                    ),
                ),
                ("uptime", models.FloatField(default=100.0)),
                ("last_check", models.DateTimeField(default=django.utils.timezone.now)),
                ("owner", models.CharField(blank=True, max_length=120)),
                (
                    "criticality",
                    models.CharField(
                        choices=[
                            ("baixa", "Baixa"),
                            ("media", "Media"),
                            ("alta", "Alta"),
                            ("critica", "Critica"),
                        ],
                        default="media",
                        max_length=20,
                    ),
                ),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
            ],
            options={
                "verbose_name": "Servico",
                "verbose_name_plural": "Servicos",
                "ordering": ["group", "name"],
            },
        ),
    ]
