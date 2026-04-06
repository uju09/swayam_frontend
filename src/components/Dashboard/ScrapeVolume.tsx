export function ScrapeVolume() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const heights = [60, 40, 50, 30, 70, 50, 40];

  return (
    <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-50 flex flex-col hover:shadow-md transition-shadow">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-medium text-gray-800">Daily Scrape Volume</h3>
        <div className="flex gap-3 text-xs text-gray-500 font-medium">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-gray-200" /> Scraped
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-purple-500" /> Flagged
          </span>
        </div>
      </div>

      {/* Mini Bar Chart */}
      <div className="flex-1 w-full mt-2 flex items-end justify-between px-2 pt-2 relative">
        {days.map((day, i) => (
          <div key={day} className="flex flex-col items-center gap-2 group cursor-pointer w-full">
            <div
              className="w-3 bg-purple-500 rounded-full group-hover:opacity-80 transition-opacity"
              style={{ height: `${heights[i]}px` }}
            />
            <span className="text-[10px] text-gray-400 font-medium">{day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
