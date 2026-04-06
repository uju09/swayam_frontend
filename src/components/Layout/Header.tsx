"use client";

import { useMutation } from "@tanstack/react-query";
import { api } from "../../lib/api";
import { CircleNotch } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const pathname = usePathname();
  const ingestMutation = useMutation({
    mutationFn: () => api.ingest(),
    onSuccess: () => {
      setTimeout(() => ingestMutation.reset(), 2000);
    }
  });

  const isActive = (path: string) => pathname?.startsWith(path);

  return (
    <header className="h-20 flex items-center justify-between px-8 z-10 shrink-0 border-b border-gray-100">
      {/* Left: Pill Nav Tabs */}
      <div className="flex bg-white rounded-full p-1 shadow-sm border border-gray-100">
        <Link 
          href="/dashboard"
          className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${isActive("/dashboard") ? "bg-black text-white shadow-sm" : "text-gray-500 hover:text-gray-800"}`}
        >
          Overview
        </Link>
        <Link 
          href="/ingestion"
          className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${isActive("/ingestion") ? "bg-black text-white shadow-sm" : "text-gray-500 hover:text-gray-800"}`}
        >
          Intelligence
        </Link>
        <Link 
          href="/ngo"
          className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${isActive("/ngo") ? "bg-black text-white shadow-sm" : "text-gray-500 hover:text-gray-800"}`}
        >
          NGO Network
        </Link>
        <Link 
          href="/map-view"
          className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${isActive("/map-view") ? "bg-black text-white shadow-sm" : "text-gray-500 hover:text-gray-800"}`}
        >
          Map View
        </Link>
      </div>

      {/* Right: Tools */}
      <div className="flex items-center gap-4">
        {/* Avatar Group */}
        <div className="flex items-center gap-2 mr-2">
          <span className="text-xs text-gray-400 font-medium">Active NGOs:</span>
          <div className="flex -space-x-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://i.pravatar.cc/100?img=1" className="w-8 h-8 rounded-full object-cover border-2 border-white relative z-30" alt="NGO" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://i.pravatar.cc/100?img=2" className="w-8 h-8 rounded-full object-cover border-2 border-white relative z-20" alt="NGO" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://i.pravatar.cc/100?img=3" className="w-8 h-8 rounded-full object-cover border-2 border-white relative z-10" alt="NGO" />
            <div className="w-8 h-8 rounded-full border-2 border-white bg-green-50 flex items-center justify-center text-xs font-semibold text-green-600 relative z-0">
              +14
            </div>
          </div>
        </div>

        {/* Ingest Button */}
        <button
          onClick={() => ingestMutation.mutate()}
          disabled={ingestMutation.isPending}
          className="flex items-center gap-2 bg-[#1C1C1E] text-white px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-black transition-colors disabled:opacity-70"
        >
          {ingestMutation.isPending ? (
            <><CircleNotch size={14} className="animate-spin" /> Fetching...</>
          ) : ingestMutation.isSuccess ? (
            '✓ Synced'
          ) : (
            <><span className="text-purple-400 text-sm">⚡</span> Ingest Data</>
          )}
        </button>

        {/* Dispatch Alerts */}
        <button className="bg-purple-50 px-4 py-2 rounded-full text-sm font-medium text-purple-700 shadow-sm border border-purple-100 hover:bg-purple-100 transition-colors">
          Dispatch Alerts
        </button>

        {/* Bell */}
        <button className="p-2 bg-white rounded-full shadow-sm text-red-500 border border-gray-100 hover:bg-gray-50 transition-colors relative">
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-ping" />
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </button>

        {/* Profile */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://i.pravatar.cc/150?img=32"
          className="w-10 h-10 rounded-full object-cover shadow-sm cursor-pointer hover:ring-2 ring-purple-200 transition-all"
          alt="User"
        />
      </div>
    </header>
  );
}
