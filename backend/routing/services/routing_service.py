
import os
import requests

ORS_BASE_URL = "https://api.heigit.org"


def generate_routes(origin, destination):

    api_key = os.getenv("OPENROUTESERVICE_API_KEY")

    if not api_key:
        raise ValueError("OpenRouteService API key is missing")

    url = (
        f"{ORS_BASE_URL}/openrouteservice/v2/"
        "directions/driving-hgv/geojson"
    )

    headers = {
        "Authorization": api_key,
        "Content-Type": "application/json",
        "Accept": "application/geo+json"
    }

    body = {
        "coordinates": [
            [origin["longitude"], origin["latitude"]],
            [destination["longitude"], destination["latitude"]]
        ],
        # "alternative_routes": {
        #     "target_count": 3,
        #     "weight_factor": 1.4,
        #     "share_factor": 0.6
        # },
        "instructions": False
    }

    try:
        response = requests.post(
            url,
            json=body,
            headers=headers,
            timeout=40
        )

        print("Routing status:", response.status_code)
        print("Routing response:", response.text[:3000])

        response.raise_for_status()

        data = response.json()

    except requests.RequestException as error:
        details = (
            error.response.text
            if error.response is not None
            else str(error)
        )

        raise ValueError(
            f"Routing service error: {details}"
        ) from error

    except requests.exceptions.JSONDecodeError as error:
        raise ValueError(
            "Routing service returned invalid JSON"
        ) from error

    features = data.get("features", [])

    if not features:
        raise ValueError("No routes found for these locations")

    routes = []

    for index, feature in enumerate(features):

        summary = feature.get("properties", {}).get("summary", {})

        distance = summary.get("distance", 0)
        duration = summary.get("duration", 0)

        routes.append({
            "route_id": f"route_{index + 1}",
            "name": f"Route {index + 1}",
            "distance_meters": distance,
            "distance_miles": round(distance / 1609.344, 2),
            "duration_seconds": duration,
            "duration_minutes": round(duration / 60, 2),
            "geometry": feature.get("geometry")
        })

    return routes
