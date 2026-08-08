import api from "./api";
import type { Weather } from "../types/weather";
import type { Forecast } from "../types/forecast";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

export async function getCurrentWeather(
  city: string,
  unit: "metric" | "imperial",
) {
  const response = await api.get<Weather>("/weather", {
    params: {
      q: city,
      appid: API_KEY,
      units: unit,
    },
  });

  return response.data;
}

export async function getForecast(city: string, unit: "metric" | "imperial") {
  const response = await api.get<Forecast>("/forecast", {
    params: {
      q: city,
      appid: API_KEY,
      units: unit,
    },
  });

  return response.data;
}

export async function getCurrentWeatherByCoords(
  latitude: number,
  longitude: number,
  unit: "metric" | "imperial",
) {
  const response = await api.get<Weather>("/weather", {
    params: {
      lat: latitude,
      lon: longitude,
      appid: API_KEY,
      units: unit,
    },
  });

  return response.data;
}

export async function getForecastByCoords(
  latitude: number,
  longitude: number,
  unit: "metric" | "imperial",
) {
  const response = await api.get<Forecast>("/forecast", {
    params: {
      lat: latitude,
      lon: longitude,
      appid: API_KEY,
      units: unit,
    },
  });

  return response.data;
}
