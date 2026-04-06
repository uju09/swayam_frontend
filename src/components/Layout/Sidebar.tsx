"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Sidebar() {
  const pathname = usePathname();

  // Helper to determine if a route is active
  const isActive = (path: string) => pathname?.startsWith(path);

  return (
    <aside className="w-20 bg-[#F8F9FB] flex flex-col items-center py-8 border-r border-gray-100 z-10 shrink-0 min-h-screen">
      {/* Logo */}
      <Link href="/" className="mb-10 text-purple-500 hover:scale-105 transition-transform">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H7l5-8v4h4l-5 8z" />
        </svg>
      </Link>

      {/* Navigation */}
      <nav className="flex flex-col gap-3 flex-1 w-full px-4">
        {/* Dashboard */}
        <Link 
          href="/dashboard"
          className={`p-3 rounded-full flex justify-center transition-transform hover:scale-105 ${isActive("/dashboard") ? "bg-purple-500 text-white shadow-md shadow-purple-200" : "text-gray-400 hover:bg-gray-100"}`}
          title="Dashboard"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={isActive("/dashboard") ? 2.5 : 2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 9.75L12 3l9 6.75V21H15v-5.25h-6V21H3V9.75z" />
          </svg>
        </Link>
        {/* Map */}
        <Link 
          href="/map-view"
          className={`p-3 rounded-full flex justify-center transition-transform hover:scale-105 ${isActive("/map-view") ? "bg-purple-500 text-white shadow-md shadow-purple-200" : "text-gray-400 hover:bg-gray-100"}`}
          title="Map View"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={isActive("/map-view") ? 2.5 : 2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4" />
          </svg>
        </Link>
        {/* Ingestion */}
        <Link 
          href="/ingestion"
          className={`p-3 rounded-full flex justify-center transition-transform hover:scale-105 ${isActive("/ingestion") ? "bg-purple-500 text-white shadow-md shadow-purple-200" : "text-gray-400 hover:bg-gray-100"}`}
          title="Ingestion"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={isActive("/ingestion") ? 2.5 : 2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </Link>
        {/* NGO Network */}
        <Link 
          href="/ngo"
          className={`p-3 rounded-full flex justify-center transition-transform hover:scale-105 ${isActive("/ngo") ? "bg-purple-500 text-white shadow-md shadow-purple-200" : "text-gray-400 hover:bg-gray-100"}`}
          title="NGO Network"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={isActive("/ngo") ? 2.5 : 2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </Link>
      </nav>

      {/* Settings at bottom */}
      <Link 
        href="/settings"
        className={`mt-auto p-3 rounded-full flex justify-center transition-transform hover:scale-105 ${isActive("/settings") ? "bg-purple-500 text-white shadow-md shadow-purple-200" : "text-gray-400 hover:bg-gray-100"}`}
        title="Settings"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={isActive("/settings") ? 2.5 : 2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </Link>
    </aside>
  );
}

