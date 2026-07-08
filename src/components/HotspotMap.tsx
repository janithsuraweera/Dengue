"use client";

import React, { useState } from "react";
import { MapPin, Shield, HelpCircle, Layers, Radio, Activity } from "lucide-react";

interface TrapMarker {
  id: string;
  name: string;
  x: number; // percentage coordinate on SVG
  y: number;
  status: "Active" | "Cleaning" | "Offline";
  larvaeCount: number;
  temp: number;
  waterLevel: string;
  risk: "High" | "Medium" | "Low";
}

export default function HotspotMap() {
  const [selectedTrap, setSelectedTrap] = useState<TrapMarker | null>({
    id: "Trap-003",
    name: "Colombo Harbor Site",
    x: 65,
    y: 35,
    status: "Cleaning",
    larvaeCount: 24,
    temp: 39.5,
    waterLevel: "Optimal",
    risk: "High",
  });

  const [activeLayer, setActiveLayer] = useState<"all" | "hotspots" | "traps">("all");

  const traps: TrapMarker[] = [
    {
      id: "Trap-001",
      name: "Galle Face Promenade",
      x: 22,
      y: 72,
      status: "Active",
      larvaeCount: 0,
      temp: 28.2,
      waterLevel: "Optimal",
      risk: "Low",
    },
    {
      id: "Trap-002",
      name: "Beira Lake Inlet B",
      x: 45,
      y: 58,
      status: "Active",
      larvaeCount: 5,
      temp: 29.1,
      waterLevel: "Warning (Low)",
      risk: "Medium",
    },
    {
      id: "Trap-003",
      name: "Colombo Harbor Site",
      x: 65,
      y: 35,
      status: "Cleaning",
      larvaeCount: 24,
      temp: 39.5,
      waterLevel: "Optimal",
      risk: "High",
    },
    {
      id: "Trap-004",
      name: "Viharamahadevi Park Sector 4",
      x: 75,
      y: 68,
      status: "Active",
      larvaeCount: 2,
      temp: 28.5,
      waterLevel: "Optimal",
      risk: "Low",
    },
    {
      id: "Trap-005",
      name: "Fort Railway Zone",
      x: 52,
      y: 22,
      status: "Offline",
      larvaeCount: 0,
      temp: 0,
      waterLevel: "Unknown",
      risk: "Medium",
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-50">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse" />
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Spatial Risk Heatmap</h3>
          </div>
          <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mt-1">District mosquito breeding index</p>
        </div>

        {/* Layer Filters */}
        <div className="flex items-center gap-1.5 rounded-xl border border-slate-150 bg-slate-50/50 p-1">
          <button
            onClick={() => setActiveLayer("all")}
            className={`rounded-lg px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider transition-all ${
              activeLayer === "all"
                ? "bg-white text-teal-600 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            All Layer
          </button>
          <button
            onClick={() => setActiveLayer("hotspots")}
            className={`rounded-lg px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider transition-all ${
              activeLayer === "hotspots"
                ? "bg-white text-teal-600 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Hotspots
          </button>
        </div>
      </div>

      {/* SVG Map telemetry grid */}
      <div className="relative mt-6 flex-1 min-h-[320px] rounded-2xl bg-slate-950 border border-slate-850 overflow-hidden shadow-inner flex items-center justify-center">
        {/* Neon blue background grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:20px_20px] opacity-60" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:100px_100px] opacity-40" />

        {/* Pulsing geographic radar rings */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(13,148,136,0.08)_100%)] animate-glow-pulse" />

        {/* Labeled coordinate overlays */}
        <div className="absolute top-3 left-4 flex items-center gap-1 bg-slate-900/60 border border-slate-800/80 px-2 py-0.5 rounded text-[8px] font-extrabold text-cyan-400 uppercase tracking-widest backdrop-blur-sm">
          <Activity className="h-2.5 w-2.5 animate-pulse" />
          <span>GRID telemetry live</span>
        </div>

        {/* Vector Map shores/roads */}
        <svg className="absolute inset-0 h-full w-full opacity-20 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Galle Face shoreline */}
          <path d="M 15,100 C 12,80 10,40 40,20 C 50,15 65,10 95,5" fill="none" stroke="#0891b2" strokeWidth="2" strokeLinecap="round" />
          {/* Main roads */}
          <path d="M 22,72 L 75,68" fill="none" stroke="#475569" strokeWidth="1" />
          <path d="M 52,22 L 45,58 L 22,72" fill="none" stroke="#475569" strokeWidth="0.8" />
          <path d="M 65,35 L 45,58" fill="none" stroke="#475569" strokeWidth="0.8" strokeDasharray="2 2" />
        </svg>

        {/* High-Risk larvae breeding rings (Active Layer check) */}
        {(activeLayer === "all" || activeLayer === "hotspots") && (
          <>
            {/* Hotspot Colombo Harbor Site (Trap-003) */}
            <div className="absolute pointer-events-none" style={{ left: "65%", top: "35%" }}>
              <div className="absolute -translate-x-1/2 -translate-y-1/2 flex h-28 w-28 items-center justify-center">
                <span className="absolute h-full w-full rounded-full bg-rose-500/10 animate-ripple" />
                <span className="absolute h-2/3 w-2/3 rounded-full bg-rose-500/15 animate-ripple" style={{ animationDelay: "0.8s" }} />
                <span className="h-10 w-10 rounded-full bg-rose-500/20 blur-md" />
              </div>
            </div>

            {/* Hotspot Beira Lake (Trap-002) */}
            <div className="absolute pointer-events-none" style={{ left: "45%", top: "58%" }}>
              <div className="absolute -translate-x-1/2 -translate-y-1/2 flex h-16 w-16 items-center justify-center">
                <span className="absolute h-full w-full rounded-full bg-amber-500/10 animate-ripple" style={{ animationDelay: "1.2s" }} />
                <span className="h-6 w-6 rounded-full bg-amber-500/25 blur-sm" />
              </div>
            </div>
          </>
        )}

        {/* Clickable Map Pins */}
        {(activeLayer === "all" || activeLayer === "traps") && 
          traps.map((trap) => {
            const isSelected = selectedTrap?.id === trap.id;
            return (
              <button
                key={trap.id}
                onClick={() => setSelectedTrap(trap)}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10 transition-transform duration-200 hover:scale-125 focus:outline-none"
                style={{ left: `${trap.x}%`, top: `${trap.y}%` }}
              >
                <div className={`relative flex h-8.5 w-8.5 items-center justify-center rounded-xl border shadow-lg transition-all ${
                  isSelected 
                    ? "border-teal-400 bg-teal-500 text-white" 
                    : trap.status === "Active"
                    ? "border-emerald-500/30 bg-slate-900/80 text-emerald-400 hover:bg-slate-900"
                    : trap.status === "Cleaning"
                    ? "border-amber-500/30 bg-slate-900/80 text-amber-400 hover:bg-slate-900 animate-pulse"
                    : "border-slate-700 bg-slate-900/80 text-slate-400 hover:bg-slate-900"
                }`}>
                  <MapPin className="h-4.5 w-4.5 stroke-[2.5]" />
                  
                  {/* Small pulsing ring indicator for active cleaning state */}
                  {trap.status === "Cleaning" && (
                    <span className="absolute -inset-1 rounded-xl border border-amber-500/50 animate-ping opacity-75" />
                  )}

                  {/* Top right indicator dot */}
                  <span className={`absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-slate-950 ${
                    trap.status === "Active"
                      ? "bg-emerald-500"
                      : trap.status === "Cleaning"
                      ? "bg-amber-500"
                      : "bg-slate-400"
                  }`} />
                </div>
              </button>
            );
          })
        }

        {/* Compass HUD */}
        <div className="absolute bottom-3 right-4 bg-slate-900/60 border border-slate-800/80 px-2 py-0.5 rounded text-[8px] font-extrabold text-slate-400 uppercase tracking-widest backdrop-blur-sm">
          <span>ZOOM: 100% | DISTRICT: COLOMBO</span>
        </div>
      </div>

      {/* Selected Trap Details HUD */}
      <div className="mt-5 rounded-2xl border border-slate-100 bg-slate-50/50 p-4">
        {selectedTrap ? (
          <div>
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Device Controller HUD</span>
                <p className="text-sm font-black text-slate-850 mt-0.5">{selectedTrap.name}</p>
                <p className="text-[10px] text-teal-600 font-bold mt-0.5 uppercase tracking-wide">{selectedTrap.id} // ACTIVE</p>
              </div>
              <span className={`rounded-lg px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider ${
                selectedTrap.status === "Active"
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                  : selectedTrap.status === "Cleaning"
                  ? "bg-amber-50 text-amber-700 border border-amber-100 animate-pulse"
                  : "bg-slate-100 text-slate-600 border border-slate-200"
              }`}>
                {selectedTrap.status === "Cleaning" ? "Thermal Cycle Active" : selectedTrap.status}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-4 pt-3.5 border-t border-slate-150/60 text-left">
              <div className="space-y-0.5">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Larvae count</span>
                <p className={`text-base font-black ${selectedTrap.larvaeCount > 10 ? "text-rose-600 animate-pulse" : "text-slate-850"}`}>
                  {selectedTrap.larvaeCount}
                </p>
              </div>
              <div className="space-y-0.5">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Chamber Temp</span>
                <p className="text-base font-black text-slate-850">
                  {selectedTrap.temp > 0 ? `${selectedTrap.temp}°C` : "N/A"}
                </p>
              </div>
              <div className="space-y-0.5">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Reservoir Level</span>
                <p className="text-base font-black text-slate-850 uppercase">{selectedTrap.waterLevel}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-4 text-slate-400">
            <HelpCircle className="h-6 w-6 mx-auto stroke-1.5 opacity-60" />
            <p className="text-xs font-semibold mt-1">Select a map telemetry node to query details</p>
          </div>
        )}
      </div>
    </div>
  );
}
