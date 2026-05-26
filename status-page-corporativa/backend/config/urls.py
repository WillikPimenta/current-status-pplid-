from django.contrib import admin
from django.urls import include, path
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.reverse import reverse

from apps.services.views import status_summary


@api_view(["GET"])
def api_root(request, format=None):
    return Response(
        {
            "services": reverse("service-list", request=request, format=format),
            "incidents": reverse("incident-list", request=request, format=format),
            "maintenances": reverse("maintenance-list", request=request, format=format),
            "status_summary": reverse("status-summary", request=request, format=format),
        }
    )


urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", api_root, name="api-root"),
    path("api/services/", include("apps.services.urls")),
    path("api/incidents/", include("apps.incidents.urls")),
    path("api/maintenances/", include("apps.maintenances.urls")),
    path("api/status/summary/", status_summary, name="status-summary"),
]
