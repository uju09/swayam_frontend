"use client";

import dynamic from "next/dynamic";

const GlobalSituationMap = dynamic(
  () =>
    import("@/components/Dashboard/GlobalSituationMap").then(
      (mod) => mod.GlobalSituationMap
    ),
  { ssr: false, loading: () => <div className="w-full h-[600px] rounded-[32px] bg-gray-100 animate-pulse flex items-center justify-center text-gray-500">Loading Map Engine...</div> }
);

export default function MapViewPage() {
  return (
    <div className="flex flex-col gap-4 h-full">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Global Map View</h1>
        <p className="text-gray-500 text-sm mt-1">Visualize global aid requirements and crisis hotspots.</p>
      </div>
      
      <div className="flex-1 min-h-[600px] border border-gray-100 rounded-[32px] overflow-hidden shadow-sm relative">
        {/* We reuse the GlobalSituationMap which already contains deck.gl */}
        <GlobalSituationMap />
      </div>
    </div>
  );
}
