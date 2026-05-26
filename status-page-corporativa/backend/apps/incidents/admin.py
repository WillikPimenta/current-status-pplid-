from django.contrib import admin

from .models import Incident


@admin.register(Incident)
class IncidentAdmin(admin.ModelAdmin):
    list_display = (
        "service",
        "summary",
        "severity",
        "status",
        "opened_at",
        "updated_at",
        "resolved_at",
    )
    list_filter = ("status", "severity", "service__group", "service")
    search_fields = ("summary", "description", "service__name", "impact")
    autocomplete_fields = ("service",)
    ordering = ("-opened_at",)
