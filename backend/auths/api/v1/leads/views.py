from rest_framework.generics import ListCreateAPIView
from lead.models import Lead
from .serializers import LeadSerializer


class LeadListCreateAPIView(ListCreateAPIView):
    queryset = Lead.objects.all().order_by("-created_at")
    serializer_class = LeadSerializer
