import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 60000,
});

export const fetchRoutes = async (origin, destination) => {
  const response = await api.post("/routes/", {
    origin,
    destination,
  });

  return response.data;
};

export const fetchWeather = async (latitude, longitude) => {
  const response = await api.post("/weather/forecast/", {
    latitude,
    longitude,
  });

  return response.data;
};

export default api;