"use client";

import React from "react";
import { 
  LayoutDashboard, 
  MapPin, 
  BarChart3, 
  Settings, 
  HelpCircle, 
  ShieldAlert,
  ArrowUpRight,
  X 
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  isOpen, 
  setIsOpen 
}: SidebarProps) {
  
  const menuItems = [
    { id: "dashboard", name: "Dashboard Hub", icon: LayoutDashboard },
    { id: "locations", name: "Spatial Tracker", icon: MapPin },
    { id: "analytics", name: "Telemetry Insights", icon: BarChart3 },
    { id: "settings", name: "System Settings", icon: Settings },
    { id: "support", name: "Technical Support", icon: HelpCircle },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar container */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-100 bg-white px-6 py-6 transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand / Logo */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 text-white shadow-md shadow-teal-500/25">
              <ShieldAlert className="h-5.5 w-5.5" />
            </div>
            <div>
              <h1 className="font-black text-slate-800 tracking-tight text-lg leading-tight">OviShield</h1>
              <p className="text-[10px] font-extrabold text-teal-600 uppercase tracking-widest">Bio-IoT Network</p>
            </div>
          </div>
          {/* Close button for mobile */}
          <button 
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 lg:hidden"
            onClick={() => setIsOpen(false)}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="mt-12 flex-1 space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false);
                }}
                className={`flex w-full items-center gap-3.5 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                  isActive 
                    ? "bg-slate-900 text-white shadow-md shadow-slate-950/20" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                }`}
              >
                <Icon className={`h-5 w-5 transition-transform duration-200 ${isActive ? "scale-110 text-teal-400" : ""}`} />
                <span>{item.name}</span>
                {isActive && (
                  <span className="ml-auto h-2 w-2 rounded-full bg-teal-400 animate-pulse" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Developer & Agency Attribution Widget */}
        <div className="mt-auto pt-6 border-t border-slate-100">
          <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 p-4 text-white shadow-lg relative overflow-hidden group">
            <div className="absolute top-0 right-0 h-16 w-16 translate-x-4 -translate-y-4 rounded-full bg-teal-500/10 group-hover:scale-125 transition-transform duration-300" />
            
            <div className="relative">
              <span className="text-[9px] font-extrabold text-teal-400 uppercase tracking-widest block">System Developer</span>
              <h4 className="text-sm font-black tracking-tight mt-1">Janith Suraweera</h4>
              <p className="text-[10px] text-slate-300 font-semibold mt-0.5">Lead Solutions Architect</p>
              
              <a 
                href="https://jnexsolutions.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="mt-3.5 inline-flex items-center gap-1 text-[10px] font-bold text-teal-300 hover:text-teal-200 transition-colors uppercase tracking-wider"
              >
                <span>jnexsolutions.com</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
          <div className="text-center mt-3">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Controller OS v1.4.2</p>
          </div>
        </div>
      </aside>
    </>
  );
}
