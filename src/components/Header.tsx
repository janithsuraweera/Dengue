"use client";

import React, { useState } from "react";
import { Search, Bell, Menu, CheckCircle2, AlertTriangle, Thermometer, ExternalLink } from "lucide-react";

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export default function Header({ sidebarOpen, setSidebarOpen }: HeaderProps) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "critical",
      message: "Larvae detected in Trap-003. Thermal shock cycle triggered.",
      time: "2 mins ago",
      icon: AlertTriangle,
      iconColor: "text-rose-500 bg-rose-50 border border-rose-100",
      unread: true,
    },
    {
      id: 2,
      type: "warning",
      message: "Trap-005 water temp high (32°C). Optimizing sensor calibration.",
      time: "15 mins ago",
      icon: Thermometer,
      iconColor: "text-amber-500 bg-amber-50 border border-amber-100",
      unread: true,
    },
    {
      id: 3,
      type: "info",
      message: "Trap-001 daily thermal cleaning completed successfully.",
      time: "2 hours ago",
      icon: CheckCircle2,
      iconColor: "text-teal-500 bg-teal-50 border border-teal-100",
      unread: false,
    },
  ]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, unread: false })));
  };

  return (
    <header className="sticky top-0 z-30 flex h-20 w-full items-center justify-between border-b border-slate-100 bg-white/70 px-6 backdrop-blur-md lg:px-8">
      {/* Left: Mobile Toggle & Title */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 lg:hidden"
        >
          <Menu className="h-5.5 w-5.5" />
        </button>
        <div className="hidden sm:block">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-black text-slate-800 tracking-tight">System Controller HUD</h2>
            <a 
              href="https://jnexsolutions.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 rounded-md bg-teal-50 px-1.5 py-0.5 text-[9px] font-bold text-teal-600 hover:bg-teal-100 transition-colors uppercase tracking-wider"
            >
              <span>JNEX CLOUD SYNC</span>
              <ExternalLink className="h-2 w-2" />
            </a>
          </div>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Real-time vector control telemetry</p>
        </div>
      </div>

      {/* Right: Search, Notifications & Profile */}
      <div className="flex items-center gap-4">
        {/* Search Input */}
        <div className="relative hidden md:block w-72">
          <span className="absolute inset-y-0 left-3.5 flex items-center text-slate-400">
            <Search className="h-4.5 w-4.5 stroke-[2.5]" />
          </span>
          <input
            type="text"
            placeholder="Search active devices..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-11 pr-4 text-xs font-semibold text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-teal-500/50 focus:bg-white focus:ring-4 focus:ring-teal-500/5"
          />
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className={`relative flex h-11 w-11 items-center justify-center rounded-xl border transition-all ${
              notificationsOpen 
                ? "border-teal-200 bg-teal-50/50 text-teal-600" 
                : "border-slate-200 text-slate-500 hover:bg-slate-50"
            }`}
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute top-2.5 right-2.5 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-500"></span>
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {notificationsOpen && (
            <>
              {/* Click Overlay */}
              <div 
                className="fixed inset-0 z-40" 
                onClick={() => setNotificationsOpen(false)}
              />
              <div className="absolute right-0 mt-3 z-50 w-80 md:w-96 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl shadow-slate-200/80 animate-in fade-in slide-in-from-top-3 duration-200">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Active telemetry alerts</h3>
                  {unreadCount > 0 && (
                    <button 
                      onClick={markAllAsRead}
                      className="text-[10px] font-extrabold text-teal-600 hover:text-teal-700 uppercase"
                    >
                      Dismiss all
                    </button>
                  )}
                </div>

                <div className="mt-2 divide-y divide-slate-50 max-h-72 overflow-y-auto">
                  {notifications.map((notif) => {
                    const NotifIcon = notif.icon;
                    return (
                      <div 
                        key={notif.id} 
                        className={`flex gap-3 py-3 items-start transition-colors duration-150 rounded-lg px-2 -mx-2 hover:bg-slate-50/80 ${
                          notif.unread ? "bg-teal-50/10" : ""
                        }`}
                      >
                        <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${notif.iconColor}`}>
                          <NotifIcon className="h-4.5 w-4.5" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <p className={`text-xs text-slate-600 leading-normal ${notif.unread ? "font-semibold text-slate-900" : ""}`}>
                            {notif.message}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-medium text-slate-400">{notif.time}</span>
                            {notif.unread && (
                              <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-2 border-l border-slate-150">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-teal-600 text-white font-extrabold text-xs shadow-sm flex items-center justify-center">
            JS
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-teal-600 bg-emerald-500 animate-pulse" />
          </div>
          <div className="hidden xl:block text-left">
            <h4 className="text-xs font-black text-slate-800 leading-none">Janith Suraweera</h4>
            <span className="text-[9px] font-bold text-slate-400 mt-1 block uppercase tracking-wider">Vector Control Architect</span>
          </div>
        </div>
      </div>
    </header>
  );
}
