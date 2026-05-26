from django.contrib import admin

from .models import Service


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "group",
        "status",
        "uptime",
        "criticality",
        "owner",
        "last_check",
    )
    list_filter = ("status", "criticality", "group")
    search_fields = ("name", "description", "owner", "group")
    ordering = ("group", "name")
