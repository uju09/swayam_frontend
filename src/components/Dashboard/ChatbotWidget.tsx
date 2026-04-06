"use client";

import { useState, useRef, useEffect } from "react";
import { CircleNotch } from "@phosphor-icons/react";
import { api } from "../../lib/api";
import { useChatStore } from "../../store/chatStore";
import { useMutation } from "@tanstack/react-query";

export function ChatbotWidget() {
  const { messages, addMessage, clearMessages } = useChatStore();
  const [input, setInput] = useState("");

  const chatMutation = useMutation({
    mutationFn: (message: string) => api.chat(message),
    onSuccess: (data) => {
      addMessage({ role: "bot", content: data.answer });
    },
    onError: () => {
      addMessage({ role: "bot", content: "Error connecting to backend." });
    }
  });

  const isLoading = chatMutation.isPending;
  const [mounted, setMounted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, mounted]);

  const handleSend = () => {
    if (!input.trim() || isLoading) return;
    const userMessage = input.trim();
    addMessage({ role: "user", content: userMessage });
    setInput("");
    chatMutation.mutate(userMessage);
  };

  if (!mounted) {
    return (
      <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-50 flex flex-col h-full min-h-[400px] relative overflow-hidden w-full">
        <div className="absolute inset-0 flex items-center justify-center">
          <CircleNotch size={24} className="animate-spin text-purple-400" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-50 flex flex-col h-full min-h-[400px] relative overflow-hidden w-full">
      {/* Subtle purple glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-64 bg-purple-50 rounded-full blur-3xl opacity-50 -z-10 pointer-events-none" />

      {/* Top Header */}
      <div className="flex justify-between items-center w-full mb-4 z-10">
        <div className="flex items-center gap-2">
          <div className="bg-gray-100 p-1.5 rounded-md text-gray-600">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
          </div>
          <span className="font-semibold text-gray-800">CortexAI</span>
        </div>
        <div className="flex items-center gap-2">
          {messages.length > 0 && (
            <button
              onClick={clearMessages}
              className="flex items-center gap-1.5 bg-white border border-gray-200 text-gray-600 px-3 py-1.5 rounded-full text-xs font-medium hover:bg-gray-50 transition-colors"
            >
              Clear
            </button>
          )}
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm font-medium text-gray-600 cursor-pointer hover:bg-gray-200">
            C
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-h-0 overflow-y-auto pr-1 no-scrollbar">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center w-full h-full mt-2 z-10">
            {/* Orb */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-b from-purple-200 via-purple-400 to-[#A855F7] shadow-[0_10px_25px_rgba(168,85,247,0.3)] mb-6 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                <svg className="w-8 h-8 text-white opacity-80" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
            </div>

            <h2 className="text-[26px] font-bold text-gray-900 text-center leading-tight tracking-tight">
              Good morning, Coordinator<br />
              Need intel analysis?
            </h2>
            <p className="text-[15px] text-gray-500 text-center mt-3 max-w-[90%]">
              Ask CortexAI to analyze active conflict zones or dispatch alerts.
            </p>

            {/* Quick Prompts */}
            <div className="grid grid-cols-2 gap-4 w-full mt-8">
              <button
                className="text-left bg-gray-50 border border-gray-100 p-5 rounded-2xl hover:bg-purple-50 hover:border-purple-200 transition-colors shadow-sm group"
                onClick={() => { setInput("Summarize current conflict hotspots"); }}
              >
                <p className="text-[14px] font-medium text-gray-800 leading-snug group-hover:text-purple-700 transition-colors">
                  Summarize conflict hotspots globally
                </p>
              </button>
              <button
                className="text-left bg-gray-50 border border-gray-100 p-5 rounded-2xl hover:bg-purple-50 hover:border-purple-200 transition-colors shadow-sm group"
                onClick={() => { setInput("What are the highest urgency aid requests?"); }}
              >
                <p className="text-[14px] font-medium text-gray-800 leading-snug group-hover:text-purple-700 transition-colors">
                  Top urgency aid requests today
                </p>
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4 pb-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl p-4 shadow-sm text-[15px] leading-relaxed ${
                    msg.role === "user"
                      ? "bg-purple-600 text-white rounded-br-sm"
                      : "bg-gray-50 border border-gray-100 text-gray-800 rounded-bl-sm"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-50 border border-gray-100 text-purple-500 rounded-2xl rounded-bl-sm p-4 shadow-sm flex items-center gap-2">
                  <CircleNotch size={20} className="animate-spin" /> Thinking...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input */}
      <div className="mt-auto pt-6 w-full z-10">
        <div className="border border-gray-200 rounded-[28px] p-4 bg-white shadow-sm focus-within:ring-4 focus-within:ring-purple-50 focus-within:border-purple-300 transition-all flex flex-col">
          <input
            type="text"
            placeholder="Ask CortexAI to analyze a region..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSend(); }}
            disabled={isLoading}
            className="w-full bg-transparent outline-none text-[15px] placeholder-gray-400 px-1 pb-8 disabled:opacity-50"
          />
          <div className="flex justify-between items-center w-full">
            <button className="flex items-center gap-1.5 bg-purple-50 text-purple-600 px-4 py-2 rounded-full text-sm font-medium hover:bg-purple-100 transition-colors border border-purple-100">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Global
            </button>
            <div className="flex items-center gap-3 text-gray-400 mr-2">
              <button className="hover:text-gray-700 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
              </button>
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="bg-gray-900 text-white p-2 rounded-full ml-1 hover:bg-gray-800 transition-colors disabled:opacity-50"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <p className="text-center text-xs text-gray-400 mt-4">
          AI analysis requires human review before dispatching emergency services.
        </p>
      </div>
    </div>
  );
}
