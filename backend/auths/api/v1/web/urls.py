from django.urls import path
from .views import ProductsView,ProductView


urlpatterns = [
    path("products/",ProductsView.as_view(),name="Products"),
    path("products/<int:id>/",ProductView.as_view(),name="Product-detail")
]