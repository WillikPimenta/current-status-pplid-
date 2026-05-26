from django.contrib import admin

from .models import Maintenance


@admin.register(Maintenance)
class MaintenanceAdmin(admin.ModelAdmin):
    list_display = ("title", "service", "status", "start", "end", "owner")
    list_filter = ("status", "service__group", "service")
    search_fields = ("title", "description", "impact", "service__name", "owner")
    autocomplete_fields = ("service",)
    ordering = ("start",)
