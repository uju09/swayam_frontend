"use client";

import { NGONetwork } from "@/components/Dashboard/NGONetwork";
import { NGODispatches } from "@/components/Dashboard/NGODispatches";
import { useState } from "react";
import { X, Buildings, EnvelopeSimple, ChatCircle, CheckCircle, Clock, Warning, Plus } from "@phosphor-icons/react";

const AVATAR_COLORS = [
  "bg-purple-50 text-purple-600",
  "bg-blue-50 text-blue-600",
  "bg-emerald-50 text-emerald-600",
  "bg-rose-50 text-rose-600",
  "bg-amber-50 text-amber-600",
];

export default function NGOPage() {
  const [ngoInput, setNgoInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [ngos, setNgos] = useState([
    { id: 1, name: "Red Cross International", initials: "RC", email: "dispatch@redcross.org" },
    { id: 2, name: "Doctors Without Borders", initials: "MSF", email: "alerts@msf.org" },
  ]);

  const handleAddNgo = () => {
    if (ngoInput.trim()) {
      const name = ngoInput.trim();
      const email = emailInput.trim();
      const initials = name.split(" ").map(n => n[0]).join("").substring(0, 3).toUpperCase();
      setNgos([...ngos, { id: Date.now(), name, initials, email }]);
      setNgoInput("");
      setEmailInput("");
    }
  };

  const handleRemoveNgo = (id: number) => {
    setNgos(ngos.filter(n => n.id !== id));
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex justify-between items-center mb-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">NGO Network Management</h1>
          <p className="text-gray-500 text-sm mt-1">Coordinate and dispatch aid through trusted partners.</p>
        </div>
        <div className="flex items-center gap-5">
          <div className="text-right">
            <p className="text-2xl font-bold text-purple-600">{ngos.length}</p>
            <p className="text-xs text-gray-400 font-medium">Partners</p>
          </div>
          <div className="w-px h-8 bg-gray-100" />
          <div className="text-right">
            <p className="text-2xl font-bold text-blue-600">111</p>
            <p className="text-xs text-gray-400 font-medium">Dispatches</p>
          </div>
          <div className="w-px h-8 bg-gray-100" />
          <div className="text-right">
            <p className="text-2xl font-bold text-emerald-600">69</p>
            <p className="text-xs text-gray-400 font-medium">Responses</p>
          </div>
        </div>
      </div>

      {/* Row 1: NGO Network (full-width visual) */}
      {/* <NGONetwork /> */}

      {/* Row 2: Three-column grid */}
      <div className="grid grid-cols-12 gap-6">

        {/* Col 1: Active NGO List */}
        <div className="col-span-12 md:col-span-4 bg-white rounded-[32px] p-6 shadow-sm border border-gray-50 flex flex-col">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-[15px] font-bold text-gray-900 tracking-tight flex items-center gap-2">
              <Buildings className="text-purple-500" weight="fill" size={18} />
              Active NGOs
            </h3>
            <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-2.5 py-1 rounded-full">
              {ngos.length} partners
            </span>
          </div>

          {/* Add NGO form */}
          <div className="mb-4 rounded-2xl border border-gray-200 overflow-hidden focus-within:border-purple-300 transition-all">
            <div className="flex items-center px-4 py-3 bg-white gap-3">
              <Buildings size={15} className="text-gray-400 shrink-0" />
              <input
                type="text"
                placeholder="Organization name"
                className="flex-1 bg-transparent text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
                value={ngoInput}
                onChange={(e) => setNgoInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddNgo()}
              />
            </div>
            <div className="h-px bg-gray-100" />
            <div className="flex items-center px-4 py-3 bg-white gap-3">
              <EnvelopeSimple size={15} className="text-gray-400 shrink-0" />
              <input
                type="email"
                placeholder="Contact email"
                className="flex-1 bg-transparent text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddNgo()}
              />
            </div>
          </div>
          <button
            onClick={handleAddNgo}
            disabled={!ngoInput.trim()}
            className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-bold py-3 rounded-2xl transition-all mb-5"
          >
            <Plus weight="bold" size={15} />
            Add NGO
          </button>

          {/* NGO list */}
          <div className="flex flex-col gap-2 flex-1 overflow-y-auto no-scrollbar">
            {ngos.length === 0 ? (
              <div className="text-center py-8 text-sm text-gray-400">
                No organizations. Add one above.
              </div>
            ) : (
              ngos.map((ngo, idx) => (
                <div
                  key={ngo.id}
                  className="group p-3.5 rounded-2xl border border-gray-100 hover:border-purple-200 hover:shadow-sm transition-all bg-gray-50/30 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${AVATAR_COLORS[idx % AVATAR_COLORS.length]}`}>
                      {ngo.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-gray-900 truncate">{ngo.name}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        {ngo.email ? (
                          <p className="text-xs text-gray-400 truncate flex items-center gap-1">
                            <EnvelopeSimple size={11} className="text-purple-400 shrink-0" />
                            {ngo.email}
                          </p>
                        ) : (
                          <>
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block shrink-0" />
                            <p className="text-xs text-gray-400">Active Partner</p>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveNgo(ngo.id)}
                    className="opacity-0 group-hover:opacity-100 w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all"
                  >
                    <X weight="bold" size={13} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Col 2: Dispatched Mails */}
        <div className="col-span-12 md:col-span-4 bg-white rounded-[32px] p-6 shadow-sm border border-gray-50 flex flex-col">
          <div className="flex justify-between items-center mb-5 shrink-0">
            <h3 className="text-[15px] font-bold text-gray-900 tracking-tight flex items-center gap-2">
              <EnvelopeSimple className="text-purple-500" weight="fill" size={18} />
              Dispatched Mails
            </h3>
            <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-2.5 py-1 rounded-full">
              111 total
            </span>
          </div>
          <div className="flex-1 overflow-y-auto no-scrollbar">
            <NGODispatches />
          </div>
        </div>

        {/* Col 3: Partner Responses */}
        <div className="col-span-12 md:col-span-4 bg-white rounded-[32px] p-6 shadow-sm border border-gray-50 flex flex-col">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-[15px] font-bold text-gray-900 tracking-tight flex items-center gap-2">
              <ChatCircle className="text-purple-500" weight="fill" size={18} />
              Partner Responses
            </h3>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
              Live
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <div className="p-3.5 rounded-2xl border border-gray-100 bg-gray-50/30 hover:border-emerald-200 hover:shadow-sm transition-all cursor-default">
              <div className="flex items-start gap-3">
                <CheckCircle size={16} className="text-emerald-500 shrink-0 mt-0.5" weight="fill" />
                <div>
                  <p className="text-sm font-medium text-gray-800 leading-relaxed">
                    "We have deployed a team to the reported coordinates. ETA 2 hours."
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-2">
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full uppercase tracking-wide">
                      Confirmed
                    </span>
                    <span className="text-xs font-semibold text-gray-600">Red Cross International</span>
                    <span className="text-xs text-gray-400 flex items-center gap-1 ml-auto">
                      <Clock size={10} weight="bold" /> 10 mins ago
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl border border-gray-100 bg-gray-50/30 hover:border-amber-200 hover:shadow-sm transition-all cursor-default">
              <div className="flex items-start gap-3">
                <Warning size={16} className="text-amber-500 shrink-0 mt-0.5" weight="fill" />
                <div>
                  <p className="text-sm font-medium text-gray-800 leading-relaxed">
                    "Resources are strained. Backup supplies dispatched by tomorrow morning."
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-2">
                    <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full uppercase tracking-wide">
                      Pending
                    </span>
                    <span className="text-xs font-semibold text-gray-600">Doctors Without Borders</span>
                    <span className="text-xs text-gray-400 flex items-center gap-1 ml-auto">
                      <Clock size={10} weight="bold" /> 1 hr ago
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
