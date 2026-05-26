from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Incident
from .serializers import IncidentSerializer


class IncidentViewSet(viewsets.ModelViewSet):
    queryset = Incident.objects.select_related("service").all()
    serializer_class = IncidentSerializer

    @action(detail=False, methods=["get"])
    def active(self, request):
        incidents = self.get_queryset().exclude(status=Incident.Status.RESOLVIDO)
        serializer = self.get_serializer(incidents, many=True)
        return Response(serializer.data)
