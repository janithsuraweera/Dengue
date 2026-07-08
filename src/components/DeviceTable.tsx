"use client";

import React, { useState } from "react";
import { Search, Flame, FileText, Check, AlertCircle, RefreshCw } from "lucide-react";

interface Device {
  id: string;
  location: string;
  temp: number;
  status: "Active" | "Cleaning" | "Offline";
  lastSync: string;
}

export default function DeviceTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [autoSync, setAutoSync] = useState(true);
  
  // State for mock devices to simulate biothermal shock cycles
  const [devices, setDevices] = useState<Device[]>([
    { id: "Trap-001", location: "Galle Face Promenade", temp: 28.2, status: "Active", lastSync: "2 mins ago" },
    { id: "Trap-002", location: "Beira Lake Inlet B", temp: 29.1, status: "Active", lastSync: "5 mins ago" },
    { id: "Trap-003", location: "Colombo Harbor Site", temp: 39.5, status: "Cleaning", lastSync: "Just now" },
    { id: "Trap-004", location: "Viharamahadevi Park Sector 4", temp: 28.5, status: "Active", lastSync: "12 mins ago" },
    { id: "Trap-005", location: "Fort Railway Zone", temp: 21.0, status: "Offline", lastSync: "3 hours ago" },
  ]);

  // Simulate manual biothermal shock cycle trigger
  const triggerManualClean = (id: string) => {
    setDevices(prevDevices => 
      prevDevices.map(device => {
        if (device.id === id) {
          return {
            ...device,
            status: "Cleaning",
            temp: 42.0, // Temp rises to kill larvae
            lastSync: "Just now"
          };
        }
        return device;
      })
    );

    // Revert back after 8 seconds (simulated)
    setTimeout(() => {
      setDevices(prevDevices => 
        prevDevices.map(device => {
          if (device.id === id) {
            return {
              ...device,
              status: "Active",
              temp: 28.5,
              lastSync: "1 min ago"
            };
          }
          return device;
        })
      );
    }, 8000);
  };

  const filteredDevices = devices.filter(device => {
    const matchesSearch = 
      device.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      device.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || device.status.toLowerCase() === statusFilter.toLowerCase();
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      {/* Table Controls */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Device logs & status registry</h3>
            {autoSync && (
              <span className="inline-flex items-center gap-1 text-[9px] font-bold text-teal-600 bg-teal-50 border border-teal-100 rounded-md px-1.5 py-0.5">
                <span className="h-1 w-1 rounded-full bg-teal-500 animate-ping" />
                AUTO-SYNC ON
              </span>
            )}
          </div>
          <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mt-1">Live biothermal sensor diagnostic grids</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Inner Search */}
          <div className="relative w-full sm:w-56">
            <span className="absolute inset-y-0 left-3.5 flex items-center text-slate-400">
              <Search className="h-4 w-4 stroke-[2.5]" />
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Query Device Registry..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-xs font-semibold text-slate-700 outline-none transition-all focus:border-teal-500/50 focus:bg-white focus:ring-4 focus:ring-teal-500/5"
            />
          </div>

          {/* Status Dropdown */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-xs font-bold text-slate-600 outline-none transition-all focus:border-teal-500/50 focus:bg-white"
          >
            <option value="all">ALL Telemetries</option>
            <option value="active">Active Monitoring</option>
            <option value="cleaning">Biothermal cleaning</option>
            <option value="offline">Offline / Fault</option>
          </select>

          {/* Refresh Action Toggle (Human Touch) */}
          <button 
            onClick={() => setAutoSync(!autoSync)}
            className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all ${
              autoSync 
                ? "border-teal-200 bg-teal-50/20 text-teal-600" 
                : "border-slate-200 text-slate-400 hover:bg-slate-50"
            }`}
            title="Toggle Auto Refresh logs"
          >
            <RefreshCw className={`h-4 w-4 ${autoSync ? "animate-spin" : ""}`} style={{ animationDuration: '4s' }} />
          </button>
        </div>
      </div>

      {/* Responsive Table Grid */}
      <div className="overflow-x-auto mt-4">
        <table className="w-full min-w-[700px] text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <th className="pb-3 pl-4">Trap ID</th>
              <th className="pb-3">Geographic Location</th>
              <th className="pb-3">Chamber Temp</th>
              <th className="pb-3">Controller State</th>
              <th className="pb-3">Last Sync</th>
              <th className="pb-3 pr-4 text-right">System Override</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 text-slate-700">
            {filteredDevices.length > 0 ? (
              filteredDevices.map((device) => (
                <tr key={device.id} className="group hover:bg-slate-50/40 transition-colors duration-150">
                  {/* Trap ID */}
                  <td className="py-4.5 pl-4">
                    <span className="text-sm font-black text-slate-850">{device.id}</span>
                  </td>
                  
                  {/* Location */}
                  <td className="py-4.5">
                    <span className="text-xs font-semibold text-slate-600">{device.location}</span>
                  </td>
                  
                  {/* Water Temp */}
                  <td className="py-4.5">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-mono font-black ${
                        device.status === "Offline" 
                          ? "text-slate-300" 
                          : device.temp >= 38
                          ? "text-rose-600 font-extrabold"
                          : "text-slate-800"
                      }`}>
                        {device.status === "Offline" ? "—" : `${device.temp.toFixed(1)}°C`}
                      </span>
                      {device.status !== "Offline" && device.temp >= 38 && (
                        <span className="flex h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse" />
                      )}
                    </div>
                  </td>
                  
                  {/* Status Badge */}
                  <td className="py-4.5">
                    <span className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider border ${
                      device.status === "Active"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                        : device.status === "Cleaning"
                        ? "bg-amber-50 text-amber-700 border-amber-100 animate-pulse"
                        : "bg-slate-100 text-slate-600 border-slate-200"
                    }`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${
                        device.status === "Active"
                          ? "bg-emerald-500 animate-pulse"
                          : device.status === "Cleaning"
                          ? "bg-amber-500"
                          : "bg-slate-400"
                      }`} />
                      {device.status}
                    </span>
                  </td>
                  
                  {/* Last Sync */}
                  <td className="py-4.5">
                    <span className="text-xs font-semibold text-slate-400">{device.lastSync}</span>
                  </td>
                  
                  {/* Override Actions */}
                  <td className="py-4.5 pr-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => triggerManualClean(device.id)}
                        disabled={device.status === "Offline" || device.status === "Cleaning"}
                        className={`flex h-8 items-center gap-1.5 rounded-xl px-3 text-[10px] font-bold uppercase tracking-wider transition-all border ${
                          device.status === "Offline" || device.status === "Cleaning"
                            ? "border-slate-100 text-slate-300 bg-slate-50 cursor-not-allowed"
                            : "border-teal-200 text-teal-600 bg-teal-50/20 hover:bg-teal-50 hover:text-teal-700 hover:shadow-sm"
                        }`}
                      >
                        <Flame className="h-3.5 w-3.5" />
                        <span>Thermal Shock</span>
                      </button>
                      <button className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-400 hover:bg-slate-50 hover:text-slate-600">
                        <FileText className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="py-10 text-center text-xs font-bold text-slate-400 uppercase tracking-wider">
                  No sensors matched active filter query.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
