import requests


WEATHER_API_URL = "https://api.open-meteo.com/v1/forecast"


def get_weather(latitude, longitude):

    params = {
        "latitude": latitude,
        "longitude": longitude,

        "hourly": ",".join([
            "temperature_2m",
            "wind_speed_10m",
            "rain",
            "snowfall",
            "precipitation_probability"
        ]),

        "wind_speed_unit": "mph",
        "precipitation_unit": "inch",
        "timezone": "auto",
        "forecast_hours": 48
    }

    try:
        response = requests.get(
            WEATHER_API_URL,
            params=params,
            timeout=20
        )

        response.raise_for_status()

        return response.json()

    except requests.RequestException as error:
        raise ValueError(f"Weather API error: {error}")