import { useState } from "react";
import type { Forecast } from "../types/forecast";
import { getForecast, getForecastByCoords } from "../services/weatherApi";

export function useForecast() {
  const [forecast, setForecast] = useState<Forecast | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function searchForecast(city: string, unit: "metric" | "imperial") {
    try {
      setIsLoading(true);
      setError("");

      const data = await getForecast(city, unit);

      const shortForecast = data.list.filter((item) =>
        item.dt_txt.includes("12:00:00"),
      );

      const newForecast = {
        ...data,
        list: shortForecast,
      };

      setForecast(newForecast);
    } catch {
      setError("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  async function searchForecastByCoords(
    latitude: number,
    longitude: number,
    unit: "metric" | "imperial",
  ) {
    try {
      setIsLoading(true);
      setError("");

      const data = await getForecastByCoords(latitude, longitude, unit);

      const shortForecast = data.list.filter((item) =>
        item.dt_txt.includes("12:00:00"),
      );

      const newForecast = {
        ...data,
        list: shortForecast,
      };

      setForecast(newForecast);
    } catch {
      setError("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  return {
    forecast,
    isLoading,
    error,
    searchForecast,
    searchForecastByCoords,
  };
}
