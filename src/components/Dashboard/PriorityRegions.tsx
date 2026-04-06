"use client";

import { MapPin, WarningCircle } from "@phosphor-icons/react";

const AID_REGIONS = [
  {
    id: "r1",
    country: "Sudan",
    region: "North Africa",
    need: "Food & Medicine",
    severity: "Critical",
    affected: "24.8M",
  },
  {
    id: "r2",
    country: "Gaza",
    region: "Middle East",
    need: "Medical & Shelter",
    severity: "Critical",
    affected: "2.2M",
  },
  {
    id: "r3",
    country: "Yemen",
    region: "Middle East",
    need: "Food & Water",
    severity: "High",
    affected: "21.6M",
  },
  {
    id: "r4",
    country: "Ukraine",
    region: "Eastern Europe",
    need: "Energy & Infrastructure",
    severity: "High",
    affected: "14.6M",
  },
  {
    id: "r5",
    country: "DR Congo",
    region: "Central Africa",
    need: "Evacuation & Food",
    severity: "Elevated",
    affected: "10.0M",
  },
];

export function PriorityRegions() {
  return (
    <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-50 flex flex-col h-[320px] w-full">
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-[15px] font-bold text-gray-900 tracking-tight flex items-center gap-2">
          <MapPin className="text-purple-500" weight="fill" size={18} />
          Priority Aid Regions
        </h3>
        <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-2.5 py-1 rounded-full">
          Live Status
        </span>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pr-2 flex flex-col gap-3">
        {AID_REGIONS.map((region) => (
          <div
            key={region.id}
            className="p-3.5 rounded-2xl border border-gray-100 hover:border-purple-200 hover:shadow-sm transition-all bg-gray-50/30 group cursor-pointer flex items-center justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-bold text-gray-900">
                  {region.country}
                </span>
                <span
                  className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-sm flex items-center gap-1 ${
                    region.severity === "Critical"
                      ? "text-red-700 bg-red-100"
                      : region.severity === "High"
                      ? "text-orange-700 bg-orange-100"
                      : "text-purple-700 bg-purple-100"
                  }`}
                >
                  {region.severity === "Critical" && <WarningCircle weight="fill" />}
                  {region.severity}
                </span>
              </div>
              <div className="text-xs text-gray-500 font-medium">
                {region.need} • <span className="text-gray-400">{region.affected} affected</span>
              </div>
            </div>
            
            <div className="w-8 h-8 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-400 group-hover:text-purple-500 group-hover:bg-purple-50 transition-colors shrink-0">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
