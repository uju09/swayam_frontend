"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { api } from "../../lib/api";
import { useQuery } from "@tanstack/react-query";

const chartData = [
  { category: "Medicine", needed: 4200, provided: 3800 },
  { category: "Food", needed: 5000, provided: 4500 },
  { category: "Water", needed: 3500, provided: 3200 },
  { category: "Shelter", needed: 2800, provided: 1500 },
  { category: "Clothing", needed: 1500, provided: 1400 },
  { category: "Evacuation", needed: 900, provided: 400 },
  { category: "Logistics", needed: 1200, provided: 1100 },
];

export function AidDistribution() {
  const { data, isLoading, isRefetching, refetch } = useQuery({
    queryKey: ["liveEvents"],
    queryFn: () => api.search("emergency rescue urgent need", 5),
    refetchInterval: 30000,
  });

  const events = data?.results || [];
  const loading = isLoading || isRefetching;

  return (
    <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-50 relative overflow-hidden flex flex-col min-h-[400px] h-full w-full">
      {/* Purple glow decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-50 rounded-full blur-3xl -z-10 opacity-60 translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-center mb-6 z-10 relative">
        <div className="flex items-center gap-3">
          <div className="bg-purple-500 text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium shadow-sm shadow-purple-200">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            AI Sentinel
          </div>
          <div className="flex gap-1.5">
            {["map", "database", "globe", "filter"].map((icon) => (
              <button key={icon} className="p-2 bg-gray-50 text-gray-500 rounded-full hover:bg-gray-100 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            ))}
          </div>
        </div>
        <button
          onClick={() => refetch()}
          disabled={isRefetching}
          className="p-2 bg-gray-50 text-gray-500 rounded-full hover:bg-gray-100 transition-colors disabled:opacity-50"
        >
          <svg className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>

      {/* Prompt Text */}
      <div className="flex items-start gap-2 mb-6 text-gray-700 text-sm z-10 relative">
        <svg className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
        <p className="leading-relaxed">
          Display the{" "}
          <span className="text-purple-600 font-medium cursor-pointer underline decoration-purple-200 underline-offset-4 hover:decoration-purple-500 transition-colors">
            aid distribution trend
          </span>{" "}
          across{" "}
          <span className="text-purple-600 font-medium cursor-pointer underline decoration-purple-200 underline-offset-4 hover:decoration-purple-500 transition-colors">
            active conflict zones
          </span>{" "}
          and produce a{" "}
          <span className="text-purple-600 font-medium cursor-pointer underline decoration-purple-200 underline-offset-4 hover:decoration-purple-500 transition-colors">
            humanitarian assessment report
          </span>.
        </p>
      </div>

      {/* Interactive Bar Chart */}
      <div className="flex-1 w-full min-h-[260px] relative -ml-4 z-10">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
            <XAxis dataKey="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} tickFormatter={(value) => value >= 1000 ? `${value / 1000}k` : value} />
            <Tooltip
              cursor={{ fill: 'transparent' }}
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-white p-4 rounded-2xl border border-gray-100/80 shadow-[0_8px_30px_rgb(0,0,0,0.06)] min-w-[180px]">
                      <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-3">{label}</p>
                      <div className="flex flex-col gap-2 w-full">
                        {payload.map((entry: { name?: string | number; value?: number | string | readonly (number | string)[]; color?: string }) => {
                          const isNeeded = entry.name === 'Aid Needed';
                          
                          if (isNeeded) {
                            return (
                              <div key={entry.name} className="flex items-center justify-between w-full bg-pink-50 border border-pink-100 rounded-[10px] px-3 py-2">
                                <span className="flex items-center gap-2 text-xs font-semibold text-pink-500">
                                  <div className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                                  {entry.name}
                                </span>
                                <span className="text-[13px] font-bold text-pink-600 ml-4">{entry.value}</span>
                              </div>
                            );
                          }
                          
                          return (
                            <div key={entry.name} className="flex items-center justify-between w-full bg-gradient-to-r from-[#b084fc] to-[#a855f7] rounded-[10px] px-3 py-2 shadow-sm shadow-purple-200/50">
                              <span className="flex items-center gap-2 text-xs font-semibold text-white">
                                <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                                {entry.name}
                              </span>
                              <span className="text-[13px] font-bold text-white ml-4">{entry.value}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Legend
              iconType="circle"
              wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }}
              formatter={(value, entry: { color?: string }) => <span style={{ color: value === 'Aid Needed' ? '#c084fc' : entry.color, fontWeight: 500 }}>{value}</span>}
            />
            <Bar dataKey="needed" name="Aid Needed" fill="#E9E3F5" radius={[10, 10, 10, 10]} barSize={20} />
            <Bar dataKey="provided" name="Aid Provided" fill="#a855f7" radius={[10, 10, 10, 10]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Live Events strip below chart */}
      {events.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-50 z-10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Live Intel Feed</span>
            <button onClick={() => refetch()} className="text-xs text-purple-600 font-medium hover:text-purple-800">
              Sync <span className={`inline-block w-1.5 h-1.5 rounded-full bg-red-500 ml-1 ${loading ? 'animate-bounce' : 'animate-pulse'}`} />
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {events.slice(0, 3).map((evt, idx) => (
              <div key={evt.id || idx} className="flex items-center gap-3 p-2.5 rounded-xl border border-gray-50 bg-gray-50/50 hover:bg-gray-100/50 transition-colors cursor-pointer">
                <div className={`w-2 h-2 rounded-full shrink-0 ${evt.urgency === 'high' ? 'bg-red-500' : evt.urgency === 'medium' ? 'bg-orange-400' : 'bg-amber-300'}`} />
                <span className="text-xs text-gray-700 font-medium truncate">{evt.need || "General Assistance"}</span>
                <span className="text-[10px] text-gray-400 ml-auto shrink-0">{evt.location || 'Unknown'}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
