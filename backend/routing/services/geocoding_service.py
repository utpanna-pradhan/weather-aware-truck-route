
import os
import requests

ORS_BASE_URL = "https://api.heigit.org/pelias/v1"


def geocode_location(location):
    api_key = os.getenv("OPENROUTESERVICE_API_KEY")

    if not api_key:
        raise ValueError("OpenRouteService API key is missing")

    url = f"{ORS_BASE_URL}/search"

    params = {
        "text": location,
        "size": 1,
        "boundary.country": "IND"
    }

    headers = {
        "Authorization": api_key
    }

    try:
        response = requests.get(
            url,
            params=params,
            headers=headers,
            timeout=20
        )

        print("Geocoding status:", response.status_code)
        print("Geocoding response:", response.text[:1000])

        response.raise_for_status()

        data = response.json()

    except requests.RequestException as error:
        details = (
            error.response.text
            if error.response is not None
            else str(error)
        )
        raise ValueError(
            f"Geocoding service error: {details}"
        ) from error

    features = data.get("features", [])

    if not features:
        raise ValueError(f"Location not found: {location}")

    feature = features[0]
    coordinates = feature["geometry"]["coordinates"]

    return {
        "name": feature["properties"].get("label", location),
        "longitude": coordinates[0],
        "latitude": coordinates[1]
    }
