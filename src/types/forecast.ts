export type Forecast = {
  list: ForecastItem[];
  city: {
    name: string;
  };
};

export type ForecastItem = {
  dt_txt: string;

  main: {
    temp: number;
  };

  weather: {
    description: string;
    icon: string;
  }[];
};
