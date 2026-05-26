from rest_framework import serializers

from .models import Maintenance


class MaintenanceSerializer(serializers.ModelSerializer):
    service_name = serializers.CharField(source="service.name", read_only=True)
    service_group = serializers.CharField(source="service.group", read_only=True)

    class Meta:
        model = Maintenance
        fields = [
            "id",
            "service",
            "service_name",
            "service_group",
            "title",
            "description",
            "impact",
            "start",
            "end",
            "owner",
            "status",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["created_at", "updated_at"]
