from rest_framework import viewsets
from rest_framework.decorators import api_view
from rest_framework.response import Response

from apps.incidents.models import Incident

from .models import Service
from .serializers import ServiceSerializer


class ServiceViewSet(viewsets.ModelViewSet):
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer


@api_view(["GET"])
def status_summary(request):
    services = Service.objects.all()
    status_counts = {
        status: services.filter(status=status).count()
        for status, _label in Service.Status.choices
    }
    active_incidents = Incident.objects.exclude(status=Incident.Status.RESOLVIDO).count()

    if status_counts[Service.Status.DOWN] > 0:
        overall_status = "critical"
    elif status_counts[Service.Status.DEGRADED] > 0:
        overall_status = "degraded"
    elif status_counts[Service.Status.MAINTENANCE] > 0:
        overall_status = "maintenance"
    else:
        overall_status = "operational"

    return Response(
        {
            "total_services": services.count(),
            "operational": status_counts[Service.Status.OPERATIONAL],
            "degraded": status_counts[Service.Status.DEGRADED],
            "down": status_counts[Service.Status.DOWN],
            "maintenance": status_counts[Service.Status.MAINTENANCE],
            "validating": status_counts[Service.Status.VALIDATING],
            "active_incidents": active_incidents,
            "overall_status": overall_status,
        }
    )
