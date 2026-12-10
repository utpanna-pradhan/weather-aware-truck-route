from django.urls import path
from . import views

urlpatterns = [
    path('health/', views.health_check),
    path('routes/', views.get_routes),
]