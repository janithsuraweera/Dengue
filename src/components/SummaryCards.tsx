"use client";

import React from "react";
import { ShieldCheck, Flame, AlertCircle, Cpu, TrendingUp, CheckCircle, ShieldAlert } from "lucide-react";

interface KPIItem {
  title: string;
  value: string | number;
  change: string;
  changeType: "increase" | "decrease" | "neutral";
  details: string;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  borderColor: string;
  glowColor: string;
}

export default function SummaryCards() {
  const cards: KPIItem[] = [
    {
      title: "Active IoT Traps",
      value: "124",
      change: "+2 online today",
      changeType: "increase",
      details: "98.4% system uptime",
      icon: ShieldCheck,
      iconBg: "bg-teal-500/10 text-teal-600",
      iconColor: "text-teal-600",
      borderColor: "border-teal-500/20",
      glowColor: "hover:shadow-teal-500/5",
    },
    {
      title: "Larvae Eliminated",
      value: "14,592",
      change: "+1,240 this week",
      changeType: "increase",
      details: "Via targeted thermal shock",
      icon: Flame,
      iconBg: "bg-cyan-500/10 text-cyan-600",
      iconColor: "text-cyan-600",
      borderColor: "border-cyan-500/20",
      glowColor: "hover:shadow-cyan-500/5",
    },
    {
      title: "High-Risk Hotspots",
      value: "3",
      change: "Stable (no new zones)",
      changeType: "neutral",
      details: "Mitigation action active",
      icon: AlertCircle,
      iconBg: "bg-rose-500/10 text-rose-600",
      iconColor: "text-rose-600",
      borderColor: "border-rose-500/20",
      glowColor: "hover:shadow-rose-500/5",
    },
    {
      title: "Sensor Network Health",
      value: "98.7%",
      change: "+0.3% auto-calibration",
      changeType: "increase",
      details: "348,124 telemetries synced",
      icon: Cpu,
      iconBg: "bg-indigo-500/10 text-indigo-600",
      iconColor: "text-indigo-600",
      borderColor: "border-indigo-500/20",
      glowColor: "hover:shadow-indigo-500/5",
    },
  ];

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, idx) => {
        const IconComponent = card.icon;
        return (
          <div
            key={idx}
            className={`group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm border border-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${card.glowColor}`}
          >
            {/* Elegant bottom color stripe indicating status */}
            <div className={`absolute bottom-0 inset-x-0 h-1 border-b-4 ${card.borderColor}`} />

            <div className="flex items-start justify-between">
              {/* Metric Values */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                  {card.title}
                </span>
                <span className="text-3xl font-black text-slate-800 tracking-tight block">
                  {card.value}
                </span>
              </div>
              
              {/* Graphic Icon Container */}
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:rotate-6 ${card.iconBg}`}>
                <IconComponent className="h-6 w-6" />
              </div>
            </div>
            
            {/* Micro Details Section */}
            <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between text-[11px] font-semibold text-slate-500">
              <span className="flex items-center gap-1">
                {card.changeType === "increase" && (
                  <TrendingUp className="h-3 w-3 text-emerald-500" />
                )}
                <span className={card.changeType === "increase" ? "text-emerald-600 font-bold" : "text-slate-500"}>
                  {card.change}
                </span>
              </span>
              <span className="text-[10px] font-medium text-slate-400">{card.details}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
