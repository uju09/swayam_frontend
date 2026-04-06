"use client";

import { Greeting } from "@/components/Dashboard/Greeting";
import { AidDistribution } from "@/components/Dashboard/AidDistribution";
import { PriorityRegions } from "@/components/Dashboard/PriorityRegions";
import { NGODispatches } from "@/components/Dashboard/NGODispatches";
import { ChatbotWidget } from "@/components/Dashboard/ChatbotWidget";

export default function DashboardPage() {
  return (
    <>
      <Greeting />

      <div className="grid grid-cols-12 gap-6">
        {/* LEFT COLUMN */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
          <AidDistribution />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PriorityRegions />
            
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 h-[320px] overflow-hidden flex flex-col w-full">
                <div className="flex items-center justify-between mb-6 shrink-0">
                    <div>
                        <h2 className="text-lg font-bold text-gray-900">Recent Mails to NGO</h2>
                        <p className="text-sm text-gray-500">Latest communications</p>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto no-scrollbar">
                    <NGODispatches />
                </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="col-span-12 lg:col-span-4 h-full">
          <ChatbotWidget />
        </div>
      </div>
    </>
  );
}
