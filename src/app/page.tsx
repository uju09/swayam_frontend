import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-app-surface text-gray-900 selection:bg-purple-500 selection:text-white flex flex-col font-sans">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-8 py-6 sticky top-0 bg-app-surface/80 backdrop-blur-md z-50 border-b border-gray-100/50">
        <div className="flex items-center gap-2 text-purple-600 font-bold text-xl tracking-tight">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H7l5-8v4h4l-5 8z" />
          </svg>
          Swayam
        </div>
        <div className="flex gap-4 items-center">
          <Link href="/login" className="text-sm font-semibold text-gray-600 hover:text-gray-900 transition-colors">
            Sign In
          </Link>
          <Link href="/signup" className="text-sm font-bold bg-[#1C1C1E] text-white px-5 py-2.5 rounded-full hover:bg-black transition-all shadow-sm hover:shadow active:scale-95">
            Sign Up
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 pt-20 pb-32">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-50 border border-purple-100 text-purple-700 text-sm font-medium mb-8 animate-fade-in-up">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
          </span>
          Global Intelligence Platform Live
        </div>

        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight max-w-5xl leading-[1.1] mb-8 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-500 bg-clip-text text-transparent">
          Coordinate Aid.<br/>Save Lives.
        </h1>
        
        <p className="text-xl text-gray-500 max-w-2xl mb-12 font-medium leading-relaxed">
          Swayam provides real-time crisis intelligence and logistics network mapping to connect non-profits with the regions that need them most.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full max-w-md">
            <Link href="/signup" className="w-full sm:w-auto flex justify-center items-center gap-2 bg-purple-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-700 hover:shadow-xl hover:shadow-purple-500/20 transition-all active:scale-95">
                Join the Network <ArrowRight weight="bold" />
            </Link>
            <Link href="/login" className="w-full sm:w-auto flex justify-center items-center gap-2 bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-50 hover:border-gray-300 transition-all active:scale-95 shadow-sm">
                Dashboard Access
            </Link>
        </div>

        {/* Dashboard Preview Image/Mock */}
        <div className="mt-20 w-full max-w-6xl relative animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-[2.5rem] blur-2xl opacity-20"></div>
            <div className="relative bg-white border border-gray-200 rounded-[2rem] shadow-2xl overflow-hidden aspect-[16/9] flex flex-col">
                <div className="bg-gray-100 h-12 border-b border-gray-200 flex items-center px-4 gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="flex-1 flex items-center justify-center bg-[#F8F9FB] text-gray-400 font-medium">
                    <div className="flex flex-col items-center gap-4">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" className="text-purple-300">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H7l5-8v4h4l-5 8z" />
                        </svg>
                        Dashboard Preview
                    </div>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
}
