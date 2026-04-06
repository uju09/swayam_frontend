"use client";

import { useState, KeyboardEvent } from "react";
import { useIngestPost, useBulkIngest } from "@/hooks/useIngest";
import type { IngestConfig } from "@/types/api";

function TagInput({
  label,
  tags,
  onAdd,
  onRemove,
  placeholder,
  accentColor = "purple",
}: {
  label: string;
  tags: string[];
  onAdd: (tag: string) => void;
  onRemove: (idx: number) => void;
  placeholder: string;
  accentColor?: string;
}) {
  const [input, setInput] = useState("");

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === "Enter" || e.key === ",") && input.trim()) {
      e.preventDefault();
      if (!tags.includes(input.trim())) onAdd(input.trim());
      setInput("");
    }
    if (e.key === "Backspace" && !input && tags.length > 0) {
      onRemove(tags.length - 1);
    }
  };

  const bg = accentColor === "purple" ? "bg-purple-50 text-purple-700 border-purple-100" : "bg-blue-50 text-blue-700 border-blue-100";
  const btn = accentColor === "purple" ? "hover:bg-purple-100 text-purple-400" : "hover:bg-blue-100 text-blue-400";

  return (
    <div>
      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
        {label}
      </label>
      <div className="flex flex-wrap items-center gap-1.5 p-3 bg-gray-50 rounded-2xl border border-gray-100 focus-within:border-purple-200 focus-within:ring-2 focus-within:ring-purple-50 transition-all min-h-[44px]">
        {tags.map((tag, i) => (
          <span
            key={`${tag}-${i}`}
            className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg border ${bg}`}
          >
            {tag}
            <button
              type="button"
              onClick={() => onRemove(i)}
              className={`ml-0.5 rounded-full w-4 h-4 flex items-center justify-center text-[10px] ${btn} transition-colors`}
            >
              ×
            </button>
          </span>
        ))}
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder={tags.length === 0 ? placeholder : ""}
          className="flex-1 min-w-[120px] bg-transparent text-sm outline-none placeholder:text-gray-300"
        />
      </div>
    </div>
  );
}

export function IngestionPanel() {
  const [keywords, setKeywords] = useState<string[]>([]);
  const [ngoNames, setNgoNames] = useState<string[]>([]);
  const [text, setText] = useState("");
  const [source, setSource] = useState("twitter");
  const [mode, setMode] = useState<"single" | "bulk">("single");

  const ingestMutation = useIngestPost();
  const bulkMutation = useBulkIngest();

  const config: IngestConfig = { keywords, ngo_names: ngoNames };

  const handleSubmit = () => {
    if (mode === "single") {
      if (!text.trim()) return;
      ingestMutation.mutate({
        text,
        source,
        external_post_id: `manual-${Date.now()}`,
        config,
      });
    } else {
      bulkMutation.mutate({
        keywords: keywords.length > 0 ? keywords : undefined,
        limit: 30,
        config,
      });
    }
  };

  const isPending = ingestMutation.isPending || bulkMutation.isPending;
  const isSuccess = ingestMutation.isSuccess || bulkMutation.isSuccess;

  return (
    <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="px-6 pt-6 pb-4 border-b border-gray-50">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center shadow-md shadow-purple-200">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Data Ingestion</h3>
              <p className="text-xs text-gray-400">Feed intelligence into the AI pipeline</p>
            </div>
          </div>
        </div>

        {/* Mode Toggle */}
        <div className="flex bg-gray-50 rounded-xl p-1 gap-1">
          <button
            onClick={() => setMode("single")}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${mode === "single" ? "bg-white text-gray-900 shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
          >
            Single Post
          </button>
          <button
            onClick={() => setMode("bulk")}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${mode === "bulk" ? "bg-white text-gray-900 shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
          >
            Bulk Reddit
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col gap-5">
        {/* Keywords */}
        <TagInput
          label="Filter Keywords"
          tags={keywords}
          onAdd={(t) => setKeywords([...keywords, t])}
          onRemove={(i) => setKeywords(keywords.filter((_, idx) => idx !== i))}
          placeholder="Type keyword + Enter (e.g. flood, rescue)"
          accentColor="purple"
        />

        {/* NGOs */}
        <TagInput
          label="Track NGOs"
          tags={ngoNames}
          onAdd={(t) => setNgoNames([...ngoNames, t])}
          onRemove={(i) => setNgoNames(ngoNames.filter((_, idx) => idx !== i))}
          placeholder="Type NGO name + Enter (e.g. Red Cross)"
          accentColor="blue"
        />

        {/* Single post fields */}
        {mode === "single" && (
          <>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Source
              </label>
              <select
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:border-purple-200 focus:ring-2 focus:ring-purple-50 transition-all"
              >
                <option value="twitter">Twitter / X</option>
                <option value="reddit">Reddit</option>
                <option value="telegram">Telegram</option>
                <option value="manual">Manual Entry</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Post Content
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={4}
                placeholder="Paste or type social media post text..."
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm resize-none focus:outline-none focus:border-purple-200 focus:ring-2 focus:ring-purple-50 transition-all placeholder:text-gray-300"
              />
            </div>
          </>
        )}

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={isPending || (mode === "single" && !text.trim())}
          className="w-full py-3 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-purple-500 to-violet-600 shadow-md shadow-purple-200 hover:shadow-lg hover:shadow-purple-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isPending ? (
            <>
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Processing...
            </>
          ) : isSuccess ? (
            "✓ Data Ingested Successfully"
          ) : mode === "single" ? (
            "⚡ Run AI Pipeline"
          ) : (
            "⚡ Bulk Scrape Reddit"
          )}
        </button>

        {/* Result summary */}
        {ingestMutation.data && mode === "single" && (
          <div className={`p-3 rounded-xl text-xs font-medium ${ingestMutation.data.is_relevant ? "bg-green-50 text-green-700 border border-green-100" : "bg-amber-50 text-amber-700 border border-amber-100"}`}>
            {ingestMutation.data.is_relevant
              ? `✓ Relevant event detected (Event #${ingestMutation.data.event_id})`
              : "— Post filtered out (not relevant)"}
          </div>
        )}
        {bulkMutation.data && mode === "bulk" && (
          <div className="p-3 rounded-xl bg-blue-50 text-blue-700 border border-blue-100 text-xs font-medium">
            Fetched: {bulkMutation.data.fetched} · Processed: {bulkMutation.data.processed} · Skipped: {bulkMutation.data.duplicate_or_irrelevant} · Errors: {bulkMutation.data.errors}
          </div>
        )}
      </div>
    </div>
  );
}
