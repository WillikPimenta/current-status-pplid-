from rest_framework import serializers

from .models import Incident


class IncidentSerializer(serializers.ModelSerializer):
    service_name = serializers.CharField(source="service.name", read_only=True)
    service_group = serializers.CharField(source="service.group", read_only=True)

    class Meta:
        model = Incident
        fields = [
            "id",
            "service",
            "service_name",
            "service_group",
            "severity",
            "status",
            "summary",
            "description",
            "impact",
            "workaround",
            "root_cause",
            "opened_at",
            "updated_at",
            "resolved_at",
            "created_at",
            "updated_at_model",
        ]
        read_only_fields = ["created_at", "updated_at_model"]
