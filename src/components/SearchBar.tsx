type SearchBarProps = {
  city: string;
  setCity: (city: string) => void;
  onSearch: () => void;
  onUseLocation: () => void;
  unit: "metric" | "imperial";
  setUnit: (unit: "metric" | "imperial") => void;
};

function SearchBar({
  city,
  setCity,
  onSearch,
  onUseLocation,
  unit,
  setUnit,
}: SearchBarProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <form
        className="flex flex-wrap justify-center gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          onSearch();
        }}
      >
        <input
          className="w-80 rounded-lg border px-4 py-2"
          placeholder="Enter city..."
          value={city}
          onChange={(event) => setCity(event.target.value)}
        />

        <button
          className="rounded-lg bg-blue-500 px-4 py-2 text-white transition hover:bg-blue-600"
          type="submit"
        >
          Search
        </button>

        <button
          className="rounded-lg border px-4 py-2 transition hover:bg-gray-800"
          type="button"
          onClick={onUseLocation}
        >
          📍 Use my location
        </button>
      </form>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setUnit("metric")}
          className={
            unit === "metric"
              ? "rounded-lg bg-blue-500 px-4 py-2 text-white"
              : "rounded-lg border px-4 py-2"
          }
        >
          °C
        </button>

        <button
          type="button"
          onClick={() => setUnit("imperial")}
          className={
            unit === "imperial"
              ? "rounded-lg bg-blue-500 px-4 py-2 text-white"
              : "rounded-lg border px-4 py-2"
          }
        >
          °F
        </button>
      </div>
    </div>
  );
}

export default SearchBar;
