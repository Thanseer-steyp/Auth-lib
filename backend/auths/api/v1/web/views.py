from rest_framework.generics import ListCreateAPIView,RetrieveUpdateDestroyAPIView
from web.models import Product
from .serializers import ProductSerializer
from rest_framework.permissions import IsAuthenticated

class ProductsView(ListCreateAPIView):
    permission_classes = [IsAuthenticated]
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

class ProductView(RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated]
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    lookup_field = "id"
