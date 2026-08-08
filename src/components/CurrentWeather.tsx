import type { Weather } from "../types/weather";

type CurrentWeatherProps = {
  weather: Weather;
};

function CurrentWeather({ weather }: CurrentWeatherProps) {
  return (
    <div className="flex w-96 flex-col items-center gap-4 rounded-xl bg-gray-800 p-6 shadow-lg">
      <h2 className="text-2xl font-semibold">{weather.name}</h2>

      <img
        className="w-24"
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt={weather.weather[0].description}
      />

      <p className="text-5xl font-bold">{Math.round(weather.main.temp)}°</p>

      <p className="text-gray-400">{weather.weather[0].description}</p>

      <div className="flex flex-col gap-1">
        <p>Feels like: {Math.round(weather.main.feels_like)}°</p>

        <p>Humidity: {weather.main.humidity}%</p>

        <p>Wind speed: {weather.wind.speed} m/s</p>
      </div>
    </div>
  );
}

export default CurrentWeather;
