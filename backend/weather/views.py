
from django.http import JsonResponse
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .services.weather_service import get_weather


# Health Check API
def health_check(request):
    return JsonResponse({
        "status": "success",
        "message": "Weather Routing API is running",
        "service": "Weather-Aware Truck Routing"
    })


# Weather Forecast API
@api_view(['POST'])
def weather_forecast(request):

    latitude = request.data.get("latitude")
    longitude = request.data.get("longitude")

    if latitude is None or longitude is None:
        return Response({
            "error": "Latitude and longitude are required"
        }, status=status.HTTP_400_BAD_REQUEST)

    try:
        latitude = float(latitude)
        longitude = float(longitude)

        if not (-90 <= latitude <= 90):
            raise ValueError("Invalid latitude")

        if not (-180 <= longitude <= 180):
            raise ValueError("Invalid longitude")

        weather = get_weather(latitude, longitude)

        return Response({
            "status": "success",
            "weather": weather
        })

    except (ValueError, TypeError) as error:
        return Response({
            "status": "error",
            "message": str(error)
        }, status=status.HTTP_400_BAD_REQUEST)
