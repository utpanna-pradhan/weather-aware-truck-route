from django.shortcuts import render

# Create your views here.
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .services.geocoding_service import geocode_location
from .services.routing_service import generate_routes


@api_view(['GET'])
def health_check(request):
    return Response({
        "status": "success",
        "message": "Weather-Aware Truck Routing API is running",
        "service": "Django REST Framework"
    })


@api_view(['POST'])
def get_routes(request):

    origin_name = request.data.get("origin")
    destination_name = request.data.get("destination")

    if not origin_name or not destination_name:
        return Response({
            "error": "Origin and destination are required"
        }, status=status.HTTP_400_BAD_REQUEST)

    try:
        origin = geocode_location(origin_name)
        destination = geocode_location(destination_name)

        routes = generate_routes(origin, destination)

        return Response({
            "status": "success",
            "origin": origin,
            "destination": destination,
            "total_routes": len(routes),
            "routes": routes
        })

    except ValueError as error:
        return Response({
            "status": "error",
            "message": str(error)
        }, status=status.HTTP_400_BAD_REQUEST)