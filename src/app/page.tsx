"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import SummaryCards from "@/components/SummaryCards";
import AnalyticsChart from "@/components/AnalyticsChart";
import HotspotMap from "@/components/HotspotMap";
import DeviceTable from "@/components/DeviceTable";
import { 
  Sliders, 
  Clock, 
  ShieldAlert, 
  HelpCircle, 
  MessageSquare,
  Wrench, 
  TrendingUp,
  Cpu,
  ChevronRight,
  ExternalLink,
  Info
} from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Settings state variables
  const [thresholdTemp, setThresholdTemp] = useState(42.5);
  const [shockDuration, setShockDuration] = useState(15);
  const [alertPhone, setAlertPhone] = useState("+94 77 123 4567");
  const [alertEmail, setAlertEmail] = useState("vectorcontrol@jnexsolutions.com");

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 grid-bg">
      {/* Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={sidebarOpen} 
        setIsOpen={setSidebarOpen} 
      />

      {/* Main Container */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        {/* Scrollable Panel Area */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <div className="mx-auto max-w-7xl space-y-8">
            
            {/* 1. DASHBOARD HUB */}
            {activeTab === "dashboard" && (
              <>
                {/* Hero / System Status Bar (Human Crafted Aesthetic) */}
                <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 p-6 sm:p-8 text-white shadow-xl relative overflow-hidden group">
                  {/* Decorative background grid pattern for high tech feel */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
                  <div className="absolute top-0 right-0 h-40 w-40 translate-x-12 -translate-y-12 rounded-full bg-teal-500/10 blur-xl group-hover:scale-125 transition-transform duration-500" />
                  
                  <div className="relative max-w-3xl space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-xl bg-teal-500/15 px-3 py-1 text-[10px] font-bold text-teal-400 border border-teal-500/20">
                        <span className="h-1.5 w-1.5 rounded-full bg-teal-400 animate-pulse" />
                        SYSTEM CONTROLLER ACTIVE
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-400">
                        PROJECT COORDINATOR: JANITH SURAWEERA
                      </span>
                    </div>

                    <h2 className="text-2xl font-black tracking-tight sm:text-4xl">
                      Automated Lethal Ovitrap Control Panel
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">
                      This cloud-synced biosensor panel monitors real-time mosquito larvae attraction, biosensing thresholds, 
                      and thermal shock logs. Maintained in partnership with{" "}
                      <a 
                        href="https://jnexsolutions.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-teal-400 font-bold hover:underline inline-flex items-center gap-0.5"
                      >
                        jnexsolutions.com
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </p>
                  </div>
                </div>

                {/* Summary Row */}
                <SummaryCards />

                {/* Middle Row: Analytics & Map */}
                <div className="grid gap-6 lg:grid-cols-2">
                  <AnalyticsChart />
                  <HotspotMap />
                </div>

                {/* Bottom Row: Logs Table */}
                <DeviceTable />
              </>
            )}

            {/* 2. SPATIAL TRACKER */}
            {activeTab === "locations" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-black text-slate-800 uppercase tracking-wider">Spatial Risk Tracking Hub</h3>
                  <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mt-1">Geographic distribution of larvae telemetry</p>
                </div>
                
                <div className="grid gap-6 lg:grid-cols-3">
                  <div className="lg:col-span-2">
                    <HotspotMap />
                  </div>
                  
                  {/* District control card */}
                  <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm flex flex-col justify-between">
                    <div className="space-y-5">
                      <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest border-b border-slate-50 pb-3">District Operations</h4>
                      
                      <div className="rounded-xl bg-teal-50/30 border border-teal-100 p-4">
                        <span className="text-[9px] font-bold text-teal-700 uppercase tracking-widest block">Current priority mitigation</span>
                        <p className="text-sm font-black text-slate-800 mt-1">Colombo Harbor District</p>
                        <p className="text-xs text-slate-500 font-medium mt-1">Larval density index exceeds safety limits. Localized thermal cycles optimized.</p>
                      </div>
                      
                      <div className="space-y-3">
                        <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Device Roster Health</h5>
                        <div className="flex justify-between items-center text-xs font-bold text-slate-600">
                          <span>Monitoring Status</span>
                          <span className="text-emerald-600 font-extrabold bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100">120 ONLINE</span>
                        </div>
                        <div className="flex justify-between items-center text-xs font-bold text-slate-600">
                          <span>Thermal cycle triggered</span>
                          <span className="text-amber-600 font-extrabold bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-100 animate-pulse">1 BUSY</span>
                        </div>
                        <div className="flex justify-between items-center text-xs font-bold text-slate-600">
                          <span>Offline/Sensors down</span>
                          <span className="text-slate-500 font-extrabold bg-slate-100 px-2 py-0.5 rounded-lg border border-slate-200">3 FAULT</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-slate-50 text-[10px] font-semibold text-slate-400">
                      <span>Cloud updates verified by </span>
                      <a href="https://jnexsolutions.com" target="_blank" rel="noopener noreferrer" className="text-teal-600 font-bold hover:underline">JNEX Cloud</a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. TELEMETRY INSIGHTS */}
            {activeTab === "analytics" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-black text-slate-800 uppercase tracking-wider">Telemetry Insights & Trends</h3>
                  <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mt-1">Dengue vector mitigation trends</p>
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                  <AnalyticsChart />
                  <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                    <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                      <TrendingUp className="h-4.5 w-4.5 text-teal-600" />
                      Larvae Eradication Report
                    </h4>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center py-3 border-b border-slate-50">
                        <div>
                          <p className="text-xs font-bold text-slate-700">Total Cleanings (Month)</p>
                          <span className="text-[10px] text-slate-400 font-semibold">Automatic biothermal cycles</span>
                        </div>
                        <span className="text-sm font-black text-slate-800">142 cycles</span>
                      </div>
                      <div className="flex justify-between items-center py-3 border-b border-slate-50">
                        <div>
                          <p className="text-xs font-bold text-slate-700">Pheromone Attractant Level</p>
                          <span className="text-[10px] text-slate-400 font-semibold">Average yeast/glucose mixture</span>
                        </div>
                        <span className="text-sm font-black text-teal-600">92% capacity</span>
                      </div>
                      <div className="flex justify-between items-center py-3">
                        <div>
                          <p className="text-xs font-bold text-slate-700">Target Eradication Rate</p>
                          <span className="text-[10px] text-slate-400 font-semibold">Calculated biothermal kill rate</span>
                        </div>
                        <span className="text-sm font-black text-emerald-600">99.85% efficiency</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 4. SYSTEM SETTINGS */}
            {activeTab === "settings" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-black text-slate-800 uppercase tracking-wider">IoT Settings & Calibrations</h3>
                  <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mt-1">Configure biosensor thresholds and shock durations</p>
                </div>
                <div className="max-w-3xl rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <div className="space-y-6">
                    {/* Setting 1: Temp */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4 border-b border-slate-50">
                      <div className="max-w-md">
                        <div className="flex items-center gap-2">
                          <Sliders className="h-4.5 w-4.5 text-teal-600" />
                          <h4 className="text-xs font-black text-slate-855 uppercase tracking-wider">Shock target temperature</h4>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 font-semibold leading-relaxed">Target temperature sustained to guarantee larval elimination (Default: 42.5°C).</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          step="0.1"
                          value={thresholdTemp}
                          onChange={(e) => setThresholdTemp(Number(e.target.value))}
                          className="w-24 rounded-xl border border-slate-200 bg-slate-50 py-2.5 px-3 text-center text-xs font-black text-slate-800"
                        />
                        <span className="text-xs font-bold text-slate-400">°C</span>
                      </div>
                    </div>

                    {/* Setting 2: Duration */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4 border-b border-slate-50">
                      <div className="max-w-md">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4.5 w-4.5 text-teal-600" />
                          <h4 className="text-xs font-black text-slate-855 uppercase tracking-wider">Coil Activation Duration</h4>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 font-semibold leading-relaxed">Length of time in minutes the biothermal heating coil stays energized.</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={shockDuration}
                          onChange={(e) => setShockDuration(Number(e.target.value))}
                          className="w-24 rounded-xl border border-slate-200 bg-slate-50 py-2.5 px-3 text-center text-xs font-black text-slate-800"
                        />
                        <span className="text-xs font-bold text-slate-400">mins</span>
                      </div>
                    </div>

                    {/* Setting 3: Phone */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4 border-b border-slate-50">
                      <div className="max-w-md">
                        <div className="flex items-center gap-2">
                          <ShieldAlert className="h-4.5 w-4.5 text-teal-600" />
                          <h4 className="text-xs font-black text-slate-855 uppercase tracking-wider">Vector control SMS Alert</h4>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 font-semibold leading-relaxed">Emergency SMS notification recipient number for high larvae spikes.</p>
                      </div>
                      <input
                        type="text"
                        value={alertPhone}
                        onChange={(e) => setAlertPhone(e.target.value)}
                        className="w-56 rounded-xl border border-slate-200 bg-slate-50 py-2.5 px-4 text-xs font-black text-slate-800"
                      />
                    </div>

                    {/* Setting 4: Email */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4">
                      <div className="max-w-md">
                        <div className="flex items-center gap-2">
                          <Info className="h-4.5 w-4.5 text-teal-600" />
                          <h4 className="text-xs font-black text-slate-855 uppercase tracking-wider">JNEX Telemetry Email Address</h4>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 font-semibold leading-relaxed">E-mail for daily raw sensor analytics packet exports.</p>
                      </div>
                      <input
                        type="email"
                        value={alertEmail}
                        onChange={(e) => setAlertEmail(e.target.value)}
                        className="w-56 rounded-xl border border-slate-200 bg-slate-50 py-2.5 px-4 text-xs font-black text-slate-800"
                      />
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between items-center">
                    <span className="text-[9px] font-bold text-slate-400 uppercase">Configured by Janith Suraweera</span>
                    <button 
                      onClick={() => alert("System settings updated successfully.")}
                      className="rounded-xl bg-slate-900 px-6 py-3 text-xs font-bold text-white shadow-md hover:bg-slate-800 transition-colors uppercase tracking-wider"
                    >
                      Save Configurations
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 5. TECHNICAL SUPPORT */}
            {activeTab === "support" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-black text-slate-800 uppercase tracking-wider">Technical Diagnostics & Support</h3>
                  <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mt-1">Submit IoT node calibration tickets</p>
                </div>
                
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                    <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-4">Create Support Ticket</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Target Sensor Trap</label>
                        <select className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-2.5 text-xs font-semibold text-slate-650 outline-none">
                          <option>Trap-005 (Offline / Connection Lost)</option>
                          <option>Trap-002 (Low Chamber Water warning)</option>
                          <option>General system alignment</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Issue description</label>
                        <textarea
                          placeholder="Provide details of hardware malfunctions, sensor failures, or visual indicator errors..."
                          className="w-full h-28 rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 text-xs font-semibold text-slate-600 outline-none focus:border-teal-500/50 focus:bg-white"
                        />
                      </div>
                      <button 
                        onClick={() => alert("Support ticket registered in JNEX dispatch portal.")}
                        className="w-full rounded-xl bg-slate-900 py-3 text-xs font-bold text-white hover:bg-slate-800 transition-colors uppercase tracking-wider"
                      >
                        Submit Dispatch Request
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                    <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-4">Calibration FAQs</h4>
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-slate-700">How long does a thermal clean sequence run?</span>
                        <p className="text-xs text-slate-500 font-semibold leading-relaxed">It remains active for 15 minutes to raise the chamber water above 42°C. Temperatures are sustained to guarantee larval termination.</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-slate-700">How do traps attract mosquitoes?</span>
                        <p className="text-xs text-slate-500 font-semibold leading-relaxed">Ovitraps simulate stagnant water spots using dark contours and organic yeast/pheromone mixtures, drawing mosquitoes to oviposit inside the trap chamber.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </main>
      </div>
    </div>
  );
}
