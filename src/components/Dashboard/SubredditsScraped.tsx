import { RedditLogo } from "@phosphor-icons/react";

export function SubredditsScraped() {
  return (
    <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-50 flex flex-col justify-between h-48 hover:shadow-md transition-shadow relative overflow-hidden">
      {/* Red glow accent */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-red-50 rounded-full blur-2xl -z-10 opacity-60 translate-x-1/2 -translate-y-1/2" />

      <div className="flex justify-end items-start w-full">
        <div className="text-[#FF4500] bg-[#FF4500]/10 p-2.5 rounded-full z-10">
          <RedditLogo weight="fill" size={18} />
        </div>
      </div>

      <div className="flex justify-between items-end w-full">
        <div>
          <p className="text-gray-500 text-sm mb-1">Subreddits Scraped</p>
          <h3 className="text-3xl font-bold text-gray-800">845</h3>
        </div>
        {/* Conic gradient donut — red */}
        <div
          className="w-16 h-16 rounded-full relative flex items-center justify-center"
          style={{ background: "conic-gradient(#EF4444 0% 42%, #F3F4F6 42% 100%)" }}
        >
          <div className="w-[44px] h-[44px] bg-white rounded-full flex items-center justify-center absolute z-10">
            <span className="text-xs font-semibold text-gray-700">42%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
