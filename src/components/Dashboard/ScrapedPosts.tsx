"use client";

import { RedditLogo, CheckSquare, ChatTeardrop, UserPlus, Tag } from "@phosphor-icons/react";

const SCRAPED_POSTS = [
  {
    id: 1,
    title: "My life? Maybe want advice?",
    badge: "CRITICAL",
    body: "Trigger warning: Neglect Trigger Warning: Emotional abuse Trigger warning: Grief briefly mentioned Trigger warning: Non graphic mentions of suicide...",
    tags: ["suicidal", "suicide", "kill myself", "want to die", "self harm", "desperate", "depressed", "+11"],
    subreddit: "r/CPTSD",
    author: "u/Dizzy-Preference-987",
    time: "8d ago",
    score: 94,
  },
  {
    id: 2,
    title: "Losing myself in recovery?",
    badge: "CRITICAL",
    body: "What do you guys do when your CPTSD has you feeling like...\"not yourself\"? I haven't felt like myself in a really long time especially now that I'm in sobriety/recovery and processing my trauma. I feel like I don't even kno...",
    tags: ["suicide", "overdose", "self harm", "mental breakdown", "depressed", "depression", "anxious", "+12"],
    subreddit: "r/CPTSD",
    author: "u/First-Honeydew9688",
    time: "4d ago",
    score: 86,
  },
  {
    id: 3,
    title: "Dark thoughts, bad memories and flashbacks of my last suicide attempt are back after getting sectioned to hospital...",
    badge: "CRITICAL",
    body: "G'day all! This is my first post on here so apologies for my anxiety. Used to post a lot on forums in my teenage years but haven't done it in a long time. Sorry this post is long but just wanted to let you know in advance...",
    tags: ["suicidal", "suicide", "kill myself", "self-harm", "lowest point", "depression", "anxiety", "+7"],
    subreddit: "r/SuicideWatch",
    author: "u/exfoliatedbottlecap",
    time: "4d ago",
    score: 76,
  },
];

export function ScrapedPosts() {
  return (
    <div className="mt-8 flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
          <RedditLogo weight="fill" className="text-[#FF4500]" size={24} />
          Scraped Intelligence Queue
        </h2>
        <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          Showing 3 Critical Alerts
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SCRAPED_POSTS.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-[24px] shadow-sm border border-gray-100 flex flex-col overflow-hidden hover:shadow-md transition-shadow relative"
          >
            {/* Red structural border on the left */}
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-red-500" />

            <div className="p-5 pl-7 flex-1 flex flex-col">
              {/* Header */}
              <div className="flex justify-between items-start gap-3 mb-3">
                <h3 className="text-[15px] font-bold text-gray-900 leading-snug line-clamp-2">
                  {post.title}
                </h3>
                <span className="flex items-center gap-1.5 bg-red-50 text-red-600 text-[10px] font-bold uppercase px-2 py-1 rounded-full shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  {post.badge}
                </span>
              </div>

              {/* Body */}
              <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-4">
                {post.body}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
                {post.tags.map((tag, i) => (
                  <span
                    key={i}
                    className={`text-[10px] font-semibold px-2 py-1 rounded-md ${
                      tag.startsWith("+")
                        ? "bg-gray-100 text-gray-500"
                        : "bg-[#E9E3F5] text-purple-700"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Info Row */}
              <div className="flex items-center justify-between text-xs text-gray-500 font-medium mb-4 pb-4 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-[#FF4500] font-bold">
                    <RedditLogo weight="fill" size={14} />
                    {post.subreddit}
                  </span>
                  <span>{post.author}</span>
                  <span>{post.time}</span>
                </div>
                <div className="flex items-center gap-1 text-yellow-500 font-bold">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                  </svg>
                  {post.score}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between gap-2">
                <button className="flex-1 flex items-center justify-center gap-1.5 bg-gray-50 hover:bg-gray-100 text-gray-600 text-xs font-bold py-2 rounded-xl transition-colors">
                  <CheckSquare size={16} /> Mark Resolved
                </button>
                <button className="flex-1 flex items-center justify-center gap-1.5 bg-gray-50 hover:bg-gray-100 text-gray-600 text-xs font-bold py-2 rounded-xl transition-colors">
                  <ChatTeardrop size={16} /> Comments
                </button>
                <button className="flex-1 flex items-center justify-center gap-1.5 bg-gray-50 hover:bg-gray-100 text-gray-600 text-xs font-bold py-2 rounded-xl transition-colors">
                  <UserPlus size={16} /> Assign
                </button>
                <button className="flex-1 flex items-center justify-center gap-1.5 bg-gray-50 hover:bg-gray-100 text-gray-600 text-xs font-bold py-2 rounded-xl transition-colors">
                  <Tag size={16} className="text-yellow-500" weight="fill" /> Tag
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
