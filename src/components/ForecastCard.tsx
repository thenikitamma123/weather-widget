import type { ForecastItem } from "../types/forecast";

type ForecastCardProps = {
  item: ForecastItem;
};

function ForecastCard({ item }: ForecastCardProps) {
  const date = new Date(item.dt_txt);

  return (
    <div className="flex flex-col items-center rounded-2xl border border-gray-200 bg-white p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <p className="text-sm font-medium text-gray-500">
        {date.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        })}
      </p>

      <p className="text-xs text-gray-400">
        {date.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </p>

      <img
        className="h-20 w-20"
        src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
        alt={item.weather[0].description}
      />

      <p className="text-3xl font-bold text-gray-900">
        {Math.round(item.main.temp)}°
      </p>

      <p className="text-center text-sm capitalize text-gray-600">
        {item.weather[0].description}
      </p>
    </div>
  );
}

export default ForecastCard;
