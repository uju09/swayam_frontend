import { XLogo } from "@phosphor-icons/react";

export function TweetsScraped() {
  return (
    <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-50 flex flex-col justify-between h-48 hover:shadow-md transition-shadow">
      <div className="flex justify-end items-start w-full">
        <div className="text-gray-900 bg-gray-50 p-2.5 rounded-full z-10">
          <XLogo weight="fill" size={18} />
        </div>
      </div>

      <div className="flex justify-between items-end w-full">
        <div>
          <p className="text-gray-500 text-sm mb-1">Tweets Scraped</p>
          <h3 className="text-3xl font-bold text-gray-800">12,726</h3>
        </div>
        {/* Conic gradient donut */}
        <div
          className="w-16 h-16 rounded-full relative flex items-center justify-center"
          style={{ background: "conic-gradient(#A855F7 0% 58%, #F3F4F6 58% 100%)" }}
        >
          <div className="w-[44px] h-[44px] bg-white rounded-full flex items-center justify-center absolute z-10">
            <span className="text-xs font-semibold text-gray-700">58%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
