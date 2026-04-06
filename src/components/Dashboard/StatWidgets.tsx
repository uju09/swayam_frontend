import { GlobeHemisphereWest } from "@phosphor-icons/react";

export function StatWidgets() {
  return (
    <div className="xl:col-span-1 flex flex-col gap-6 h-full">
      {/* System Lock */}
      <div className="bg-white rounded-[24px] p-4 flex flex-col items-center justify-center text-center shadow-sm flex-1">
        <GlobeHemisphereWest size={28} weight="fill" className="mb-2 text-app-accent animate-pulse" />
        <p className="text-[10px] font-bold text-app-textMuted leading-tight uppercase tracking-wider">Scraping<br/>Active</p>
      </div>

      {/* Growth Rate Circle */}
      <div className="bg-[#111111] text-white rounded-[24px] p-3 flex items-center justify-center shadow-md flex-1">
        <div className="w-full aspect-square rounded-full progress-circle relative flex items-center justify-center max-w-[80px]">
          <div className="absolute inset-[3px] bg-[#111111] rounded-full flex flex-col items-center justify-center">
            <span className="font-bold text-[14px]">89%</span>
            <span className="text-[7px] text-gray-400 font-semibold uppercase tracking-widest mt-0.5">AI Match</span>
          </div>
        </div>
      </div>
    </div>
  );
}
