"use client";

import React, { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import { ArrowUpRight, Calendar, BarChart2 } from "lucide-react";

const weeklyLarvaeData = [
  { day: "Mon", larvae: 120, cycles: 4 },
  { day: "Tue", larvae: 250, cycles: 6 },
  { day: "Wed", larvae: 180, cycles: 3 },
  { day: "Thu", larvae: 310, cycles: 8 },
  { day: "Fri", larvae: 290, cycles: 7 },
  { day: "Sat", larvae: 420, cycles: 10 },
  { day: "Sun", larvae: 380, cycles: 9 },
];

const monthlyLarvaeData = [
  { day: "Wk 1", larvae: 980, cycles: 28 },
  { day: "Wk 2", larvae: 1240, cycles: 36 },
  { day: "Wk 3", larvae: 1450, cycles: 42 },
  { day: "Wk 4", larvae: 1950, cycles: 55 },
];

export default function AnalyticsChart() {
  const [timeRange, setTimeRange] = useState<"7d" | "30d">("7d");
  const [activeMetric, setActiveMetric] = useState<"larvae" | "cycles">("larvae");

  const chartData = timeRange === "7d" ? weeklyLarvaeData : monthlyLarvaeData;

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm flex flex-col justify-between">
      <div>
        {/* Chart Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-50">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-teal-500 animate-pulse" />
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Eradication Diagnostics</h3>
            </div>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mt-1">Biothermal sensor telemetry logs</p>
          </div>
          
          {/* Controls */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 rounded-xl border border-slate-100 bg-slate-50/50 p-1">
              <button
                onClick={() => setTimeRange("7d")}
                className={`rounded-lg px-2.5 py-1 text-[10px] font-bold transition-all uppercase tracking-wider ${
                  timeRange === "7d"
                    ? "bg-white text-teal-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                7 Days
              </button>
              <button
                onClick={() => setTimeRange("30d")}
                className={`rounded-lg px-2.5 py-1 text-[10px] font-bold transition-all uppercase tracking-wider ${
                  timeRange === "30d"
                    ? "bg-white text-teal-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                30 Days
              </button>
            </div>
          </div>
        </div>

        {/* Diagnostic Selector (Human Designed Tab System) */}
        <div className="flex gap-3 my-5">
          <button
            onClick={() => setActiveMetric("larvae")}
            className={`flex-1 rounded-xl border p-3 text-left transition-all ${
              activeMetric === "larvae"
                ? "border-teal-500 bg-teal-50/10 text-teal-700"
                : "border-slate-100 bg-slate-50/20 text-slate-500 hover:bg-slate-50"
            }`}
          >
            <span className="text-[9px] font-bold uppercase tracking-widest block">Larvae Killed</span>
            <span className="text-lg font-black tracking-tight block mt-0.5">
              {timeRange === "7d" ? "1,950" : "5,620"}
            </span>
          </button>
          <button
            onClick={() => setActiveMetric("cycles")}
            className={`flex-1 rounded-xl border p-3 text-left transition-all ${
              activeMetric === "cycles"
                ? "border-cyan-500 bg-cyan-50/10 text-cyan-700"
                : "border-slate-100 bg-slate-50/20 text-slate-500 hover:bg-slate-50"
            }`}
          >
            <span className="text-[9px] font-bold uppercase tracking-widest block">Thermal Cycles</span>
            <span className="text-lg font-black tracking-tight block mt-0.5">
              {timeRange === "7d" ? "47" : "161"}
            </span>
          </button>
        </div>
      </div>

      {/* Chart Wrapper */}
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 5, left: -25, bottom: 0 }}
          >
            <defs>
              <linearGradient id="metricGradient" x1="0" y1="0" x2="0" y2="1">
                <stop 
                  offset="5%" 
                  stopColor={activeMetric === "larvae" ? "#0d9488" : "#0891b2"} 
                  stopOpacity={0.2} 
                />
                <stop 
                  offset="95%" 
                  stopColor={activeMetric === "larvae" ? "#0d9488" : "#0891b2"} 
                  stopOpacity={0.0} 
                />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f8fafc" />
            <XAxis 
              dataKey="day" 
              stroke="#94a3b8" 
              fontSize={10} 
              fontWeight={700} 
              tickLine={false} 
              axisLine={false} 
            />
            <YAxis 
              stroke="#94a3b8" 
              fontSize={10} 
              fontWeight={700} 
              tickLine={false} 
              axisLine={false}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const dataObj = payload[0].payload;
                  return (
                    <div className="rounded-xl border border-slate-100 bg-slate-900 text-white p-3 shadow-lg">
                      <p className="text-[9px] font-bold text-teal-400 uppercase tracking-widest">{dataObj.day}</p>
                      <div className="mt-1.5 space-y-0.5">
                        <p className="text-xs font-semibold">
                          Larvae Eliminated: <span className="font-extrabold text-white">{dataObj.larvae}</span>
                        </p>
                        <p className="text-xs font-semibold text-slate-300">
                          Thermal Cycles: <span className="font-extrabold text-white">{dataObj.cycles}</span>
                        </p>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Area
              type="monotone"
              dataKey={activeMetric}
              stroke={activeMetric === "larvae" ? "#0d9488" : "#0891b2"}
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#metricGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
