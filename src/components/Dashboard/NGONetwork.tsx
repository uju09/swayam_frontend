export function NGONetwork() {
  return (
    <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-50 flex flex-col justify-between hover:shadow-md transition-shadow">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-medium text-gray-800">NGO Dispatch Network</h3>
        <button className="p-1.5 bg-gray-50 text-gray-400 rounded-full hover:bg-gray-100 transition-colors">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </button>
      </div>

      {/* Avatar Row */}
      <div className="flex gap-3 mb-6 overflow-x-auto no-scrollbar pb-2 items-center">
        <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center font-semibold shrink-0 cursor-pointer hover:bg-blue-100 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        </div>
        {[5, 9, 12, 20].map((img) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={img}
            src={`https://i.pravatar.cc/100?img=${img}`}
            className="w-10 h-10 rounded-full object-cover shrink-0 cursor-pointer hover:ring-2 ring-purple-200 transition-all"
            alt="Responder"
          />
        ))}
        <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-500 flex items-center justify-center font-semibold shrink-0 cursor-pointer hover:bg-purple-100 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-2">
        <div>
          <p className="text-xs text-gray-400 mb-1 font-medium">Pending</p>
          <p className="font-bold text-gray-800">42</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1 font-medium">Actioned</p>
          <p className="font-bold text-gray-800">69</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1 font-medium">Total</p>
          <p className="font-bold text-gray-800">111</p>
        </div>
      </div>
    </div>
  );
}
