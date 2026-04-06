export function Greeting() {
  return (
    <div className="flex items-start justify-between mt-6 mb-8">
      {/* Left: Title */}
      <div className="flex items-center gap-4">
        <button className="p-2 bg-white rounded-full shadow-sm text-gray-400 hover:text-gray-800 border border-gray-100 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <div>
          <h1 className="text-4xl font-semibold text-gray-900 mb-1 tracking-tight">
            Global Situation Room
          </h1>
          <p className="text-gray-500 text-sm">
            Monitoring global conflicts and coordinating emergency response operations.
          </p>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        <button className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm border border-gray-100 text-gray-500 hover:text-gray-800 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
        <button className="flex items-center gap-2 bg-[#1C1C1E] text-white px-5 py-2.5 rounded-full text-sm font-medium shadow-sm hover:bg-black transition-colors">
          <span className="text-purple-400">⚡</span> Live Feed
          <svg className="w-4 h-4 opacity-70" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        <button className="bg-purple-50 px-5 py-2.5 rounded-full text-sm font-medium text-purple-700 shadow-sm border border-purple-100 hover:bg-purple-100 transition-colors">
          Dispatch Alerts
        </button>
      </div>
    </div>
  );
}
