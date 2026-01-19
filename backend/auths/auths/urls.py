from django.contrib import admin
from django.urls import path,include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/v1/web/', include("api.v1.web.urls")),
    path("api/v1/register/", include("api.v1.register.urls")),
    path('api/v1/leads/',include("api.v1.leads.urls"))
]


if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root = settings.MEDIA_ROOT
    )