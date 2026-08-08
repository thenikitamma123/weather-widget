import { useState } from "react";
import type { Weather } from "../types/weather";
import {
  getCurrentWeather,
  getCurrentWeatherByCoords,
} from "../services/weatherApi";

export function useWeather() {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function searchWeather(city: string, unit: "metric" | "imperial") {
    try {
      setIsLoading(true);
      setError("");

      const data = await getCurrentWeather(city, unit);

      setWeather(data);
    } catch {
      setError("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  async function searchWeatherByCoords(
    latitude: number,
    longitude: number,
    unit: "metric" | "imperial",
  ) {
    try {
      setIsLoading(true);
      setError("");

      const data = await getCurrentWeatherByCoords(latitude, longitude, unit);

      setWeather(data);
    } catch {
      setError("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  return {
    weather,
    isLoading,
    error,
    searchWeather,
    searchWeatherByCoords,
  };
}
