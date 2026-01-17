from django.urls import path
from .views import SignupView,LoginView,CookieTokenRefreshView,LogoutView

urlpatterns = [
    path("signup/", SignupView.as_view()),
    path("login/", LoginView.as_view()),
    path("token/refresh/", CookieTokenRefreshView.as_view()),
    path("logout/", LogoutView.as_view()),
]