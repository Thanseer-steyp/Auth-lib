from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from .serializers import SignupSerializer
from rest_framework_simplejwt.views import TokenObtainPairView,TokenRefreshView
from rest_framework.permissions import AllowAny
from django.conf import settings


class SignupView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = SignupSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = serializer.save()
        refresh = RefreshToken.for_user(user)

        response = Response({
            "user": {
                "username": user.username,
                "email": user.email,
            },
            "access": str(refresh.access_token),
        }, status=status.HTTP_201_CREATED)

        response.set_cookie(
            key="refresh",
            value=str(refresh),
            httponly=True,
            #secure=True,       #=> Enable after development
            secure=not settings.DEBUG,      #=> Disable after development
            #samesite="Strict",     #=> Enable after development
            samesite="Lax",     #=> Disable after development
            max_age=60 * 60 * 24,
        )

        return response




class LoginView(TokenObtainPairView):
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        response = super().post(request, *args, **kwargs)

        refresh = response.data.pop("refresh")

        response.set_cookie(
            key="refresh",
            value=refresh,
            httponly=True,
            #secure=True,       #=> Enable after development
            secure=not settings.DEBUG,      #=> Disable after development
            #samesite="Strict",     #=> Enable after development
            samesite="Lax",     #=> Disable after development
            max_age=60 * 60 * 24,
        )

        return response




class CookieTokenRefreshView(TokenRefreshView):
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        request.data["refresh"] = request.COOKIES.get("refresh")
        return super().post(request, *args, **kwargs)


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        refresh = request.COOKIES.get("refresh")
        if refresh:
            token = RefreshToken(refresh)
            token.blacklist()

        response = Response({"detail": "Logged out"})
        response.delete_cookie("refresh")
        return response
