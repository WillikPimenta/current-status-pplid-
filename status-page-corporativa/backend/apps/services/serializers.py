from rest_framework import serializers

from .models import Service


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = [
            "id",
            "name",
            "group",
            "description",
            "status",
            "uptime",
            "last_check",
            "owner",
            "criticality",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["created_at", "updated_at"]
