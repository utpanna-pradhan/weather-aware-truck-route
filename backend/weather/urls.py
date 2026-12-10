
from django.urls import path
from . import views

urlpatterns = [
    path('health/', views.health_check, name='health-check'),
    path('weather/forecast/', views.weather_forecast, name='weather-forecast'),
]
