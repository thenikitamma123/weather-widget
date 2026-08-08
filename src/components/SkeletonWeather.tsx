function SkeletonWeather() {
  return (
    <div className="w-full max-w-md animate-pulse rounded-2xl border bg-white p-6 shadow-lg">
      <div className="mb-4 h-8 w-40 rounded bg-gray-300" />

      <div className="mb-6 h-14 w-28 rounded bg-gray-300" />

      <div className="space-y-3">
        <div className="h-4 w-full rounded bg-gray-300" />
        <div className="h-4 w-3/4 rounded bg-gray-300" />
        <div className="h-4 w-2/3 rounded bg-gray-300" />
      </div>
    </div>
  );
}

export default SkeletonWeather;
