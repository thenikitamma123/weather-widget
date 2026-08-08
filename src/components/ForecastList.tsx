import type { Forecast } from "../types/forecast";
import ForecastCard from "./ForecastCard";

type ForecastListProps = {
  forecast: Forecast;
};

function ForecastList({ forecast }: ForecastListProps) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {forecast.list.map((item) => (
        <ForecastCard key={item.dt_txt} item={item} />
      ))}
    </div>
  );
}

export default ForecastList;
