import { useState } from "react";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import ForecastList from "./components/ForecastList";
import SkeletonWeather from "./components/SkeletonWeather";
import EmptyState from "./components/EmptyState";

import { useWeather } from "./hooks/useWeather";
import { useForecast } from "./hooks/useForecast";

function App() {
  const [city, setCity] = useState("");
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");

  const { weather, isLoading, error, searchWeather, searchWeatherByCoords } =
    useWeather();

  const {
    forecast,
    isLoading: isForecastLoading,
    error: forecastError,
    searchForecast,
    searchForecastByCoords,
  } = useForecast();

  async function handleSearch() {
    await searchWeather(city, unit);
    await searchForecast(city, unit);
  }

  async function handleUseLocation() {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        await searchWeatherByCoords(latitude, longitude, unit);
        await searchForecastByCoords(latitude, longitude, unit);
      },
      (error) => {
        console.error(error);
      },
    );
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col items-center gap-6 px-4 py-10">
      <SearchBar
        city={city}
        setCity={setCity}
        onSearch={handleSearch}
        onUseLocation={handleUseLocation}
        unit={unit}
        setUnit={setUnit}
      />

      {!weather && !isLoading && !error && <EmptyState />}

      {isLoading && <SkeletonWeather />}

      {error && (
        <div className="rounded-xl border border-red-500 bg-red-500/10 px-6 py-4 text-red-400">
          {error}
        </div>
      )}

      {isForecastLoading && <p>Loading forecast...</p>}

      {forecastError && (
        <div className="rounded-xl border border-red-500 bg-red-500/10 px-6 py-4 text-red-400">
          {forecastError}
        </div>
      )}

      {weather && <CurrentWeather weather={weather} />}

      {forecast && <ForecastList forecast={forecast} />}
    </main>
  );
}

export default App;
