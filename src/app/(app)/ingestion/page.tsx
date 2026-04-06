"use client";

import { ScrapedPosts } from "@/components/Dashboard/ScrapedPosts";
import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { CircleNotch, X, Trash, TwitterLogo, RedditLogo } from "@phosphor-icons/react";
import { useState } from "react";

export default function IngestionPage() {
  const [keywordInput, setKeywordInput] = useState("");
  const [keywords, setKeywords] = useState(["rescue", "food_shortage", "medical_aid"]);

  const [subredditInput, setSubredditInput] = useState("");
  const [subreddits, setSubreddits] = useState(["worldnews", "disaster_response"]);

  const [xHandleInput, setXHandleInput] = useState("");
  const [xHandles, setXHandles] = useState(["disaster_update", "relief_org"]);

  const ingestMutation = useMutation({
    mutationFn: () => api.ingest(),
    onSuccess: () => {
      setTimeout(() => ingestMutation.reset(), 2000);
    }
  });

  const handleAddKeyword = () => {
    if (keywordInput.trim() && !keywords.includes(keywordInput.trim())) {
      setKeywords([...keywords, keywordInput.trim()]);
      setKeywordInput("");
    }
  };

  const handleAddSubreddit = () => {
    let clean = subredditInput.trim();
    if (clean.startsWith('r/')) clean = clean.slice(2);
    if (clean && !subreddits.includes(clean)) {
      setSubreddits([...subreddits, clean]);
      setSubredditInput("");
    }
  };

  const handleAddXHandle = () => {
    let clean = xHandleInput.trim();
    if (clean.startsWith('@')) clean = clean.slice(1);
    if (clean && !xHandles.includes(clean)) {
      setXHandles([...xHandles, clean]);
      setXHandleInput("");
    }
  };

  const removeKeyword = (kw: string) => setKeywords(keywords.filter(k => k !== kw));
  const removeSubreddit = (sr: string) => setSubreddits(subreddits.filter(s => s !== sr));
  const removeXHandle = (handle: string) => setXHandles(xHandles.filter(h => h !== handle));

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header with Action */}
      <div className="flex justify-between items-center mb-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Intelligence Ingestion</h1>
          <p className="text-gray-500 text-sm mt-1">Manage data sources and trigger scraping jobs</p>
        </div>
      </div>

      {/* Forms for Keywords, Subreddits, X Accounts & Trigger Actions */}
      <div className="grid grid-cols-4 gap-6">
        {/* Track Keywords */}
        <div className="col-span-1 bg-white rounded-[32px] p-8 shadow-sm border border-gray-50 flex flex-col h-[400px] w-full">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-bold text-gray-900">Track Keywords</h2>
            {keywords.length > 0 && (
              <button
                onClick={() => setKeywords([])}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-xs font-bold transition-colors"
                title="Clear all keywords"
              >
                Clear All
              </button>
            )}
          </div>
          <p className="text-sm text-gray-500 mb-5">Keywords to identify crisis topics.</p>

          <div className="flex flex-col gap-2 mb-4 overflow-y-auto no-scrollbar flex-1">
            {keywords.length === 0 ? (
              <div className="text-center text-sm text-gray-400 py-4 mt-auto mb-auto">No keywords tracked.</div>
            ) : (
              keywords.map(kw => (
                <span key={kw} className="group flex items-center justify-between px-3 py-1.5 bg-gray-50 border border-gray-200 text-gray-700 rounded-lg text-xs font-semibold hover:border-red-200 transition-colors">
                  #{kw}
                  <button onClick={() => removeKeyword(kw)} className="text-gray-400 group-hover:text-red-500 transition-colors">
                    <X weight="bold" size={12} />
                  </button>
                </span>
              ))
            )}
          </div>

          <div className="flex flex-col gap-2 mt-auto">
            <input
              type="text"
              value={keywordInput}
              onChange={(e) => setKeywordInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAddKeyword()}
              placeholder="e.g. earthquake"
              className="w-full bg-transparent border-b border-gray-200 px-2 py-2 text-sm focus:outline-none focus:border-purple-500 transition-colors"
            />
            <button onClick={handleAddKeyword} className="w-full text-purple-600 px-4 py-2 text-sm font-bold hover:text-purple-700 transition-colors border border-purple-100 rounded-lg bg-purple-50 hover:bg-purple-100">
              Add Keyword
            </button>
          </div>
        </div>

        {/* Subreddit Sources */}
        <div className="col-span-1 bg-white rounded-[32px] p-8 shadow-sm border border-gray-50 flex flex-col h-[400px] w-full">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-bold text-gray-900">Subreddits</h2>
            {subreddits.length > 0 && (
              <button
                onClick={() => setSubreddits([])}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-xs font-bold transition-colors"
                title="Clear all subreddits"
              >
                Clear All
              </button>
            )}
          </div>
          <p className="text-sm text-gray-500 mb-5">Specific communities tracking intelligence.</p>

          <div className="flex flex-col gap-2 mb-4 overflow-y-auto no-scrollbar flex-1">
            {subreddits.length === 0 ? (
              <div className="text-center text-sm text-gray-400 py-4 mt-auto mb-auto">No subreddits tracked.</div>
            ) : (
              subreddits.map(sr => (
                <span key={sr} className="group flex items-center justify-between px-3 py-1.5 bg-orange-50/50 border border-orange-100 text-orange-700 rounded-lg text-xs font-semibold hover:border-red-200 transition-colors">
                  r/{sr}
                  <button onClick={() => removeSubreddit(sr)} className="text-orange-400 group-hover:text-red-500 transition-colors">
                    <X weight="bold" size={12} />
                  </button>
                </span>
              ))
            )}
          </div>

          <div className="flex flex-col gap-2 mt-auto">
            <input
              type="text"
              value={subredditInput}
              onChange={(e) => setSubredditInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAddSubreddit()}
              placeholder="r/worldnews"
              className="w-full bg-transparent border-b border-gray-200 px-2 py-2 text-sm focus:outline-none focus:border-orange-500 transition-colors"
            />
            <button onClick={handleAddSubreddit} className="w-full text-orange-600 px-4 py-2 text-sm font-bold hover:text-orange-700 transition-colors border border-orange-100 rounded-lg bg-orange-50 hover:bg-orange-100">
              Add Subreddit
            </button>
          </div>
        </div>

        {/* X Handles */}
        <div className="col-span-1 bg-white rounded-[32px] p-8 shadow-sm border border-gray-50 flex flex-col h-[400px] w-full">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-bold text-gray-900">X Handles</h2>
            {xHandles.length > 0 && (
              <button
                onClick={() => setXHandles([])}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-xs font-bold transition-colors"
                title="Clear all handles"
              >
                Clear All
              </button>
            )}
          </div>
          <p className="text-sm text-gray-500 mb-5">Specific accounts posting intelligence.</p>

          <div className="flex flex-col gap-2 mb-4 overflow-y-auto no-scrollbar flex-1">
            {xHandles.length === 0 ? (
              <div className="text-center text-sm text-gray-400 py-4 mt-auto mb-auto">No X accounts tracked.</div>
            ) : (
              xHandles.map(handle => (
                <span key={handle} className="group flex items-center justify-between px-3 py-1.5 bg-blue-50/50 border border-blue-100 text-blue-700 rounded-lg text-xs font-semibold hover:border-red-200 transition-colors">
                  @{handle}
                  <button onClick={() => removeXHandle(handle)} className="text-blue-400 group-hover:text-red-500 transition-colors">
                    <X weight="bold" size={12} />
                  </button>
                </span>
              ))
            )}
          </div>

          <div className="flex flex-col gap-2 mt-auto">
            <input
              type="text"
              value={xHandleInput}
              onChange={(e) => setXHandleInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAddXHandle()}
              placeholder="@username"
              className="w-full bg-transparent border-b border-gray-200 px-2 py-2 text-sm focus:outline-none focus:border-blue-500 transition-colors"
            />
            <button onClick={handleAddXHandle} className="w-full text-blue-600 px-4 py-2 text-sm font-bold hover:text-blue-700 transition-colors border border-blue-100 rounded-lg bg-blue-50 hover:bg-blue-100">
              Add X Handle
            </button>
          </div>
        </div>

        {/* Trigger Scrapers Action Card */}
        <div className="col-span-1 bg-white rounded-[32px] p-8 shadow-sm border border-gray-50 flex flex-col h-[400px] w-full">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-bold text-gray-900">Run Scrapers</h2>
          </div>
          <p className="text-sm text-gray-500 mb-5">Fetch new intelligence manually.</p>

          <div className="flex flex-col gap-3 flex-1 justify-center relative">
            <button
              onClick={() => ingestMutation.mutate()}
              disabled={ingestMutation.isPending}
              className="flex items-center justify-center gap-3 bg-[#FF4500]/10 text-[#FF4500] hover:bg-[#FF4500]/20 px-6 py-4 rounded-[20px] text-sm font-bold transition-colors disabled:opacity-50"
            >
              <RedditLogo weight="fill" size={20} />
              {ingestMutation.isPending ? 'Scraping...' : 'Scrape Reddit'}
            </button>

            <button
              disabled={ingestMutation.isPending}
              className="flex items-center justify-center gap-3 bg-black/5 text-black hover:bg-black/10 px-6 py-4 rounded-[20px] text-sm font-bold transition-colors disabled:opacity-50"
            >
              <TwitterLogo weight="fill" size={20} />
              Scrape X
            </button>

            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-gray-100"></div>
              <span className="flex-shrink-0 mx-4 text-xs font-semibold text-gray-400 uppercase">Or</span>
              <div className="flex-grow border-t border-gray-100"></div>
            </div>

            <button
              disabled={ingestMutation.isPending}
              className="flex items-center justify-center gap-2 bg-[#1C1C1E] text-white hover:bg-black px-6 py-4 rounded-[20px] text-sm font-bold shadow-sm transition-colors disabled:opacity-70"
            >
              <span className="text-purple-400">⚡</span> Scrape Both
            </button>
          </div>

        </div>
      </div>

      {/* Scraped Posts */}
      <div className="mt-2 text-gray-500">
        <ScrapedPosts />
      </div>
    </div>
  );
}
