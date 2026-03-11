"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import DashboardView from "@/components/DashboardView";
import MonitorsView from "@/components/MonitorsView";
import AlertsView from "@/components/AlertsView";
import TestsView from "@/components/TestsView";
import AnalyticsView from "@/components/AnalyticsView";
import SettingsView from "@/components/SettingsView";
import {
  Bell,
  ChevronDown,
  Globe,
  HelpCircle,
  RefreshCw,
  Search,
  User,
} from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardView />;
      case "monitors":
        return <MonitorsView />;
      case "alerts":
        return <AlertsView />;
      case "tests":
        return <TestsView />;
      case "analytics":
        return <AnalyticsView />;
      case "settings":
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--bg-primary)" }}>
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content */}
      <div className="ml-[240px] min-h-screen transition-all">
        {/* Top Bar */}
        <header
          className="sticky top-0 z-40 flex items-center justify-between h-14 px-6"
          style={{
            backgroundColor: "var(--bg-secondary)",
            borderBottom: "1px solid var(--border-color)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg w-72"
            style={{ backgroundColor: "var(--bg-tertiary)" }}
          >
            <Search className="w-4 h-4" style={{ color: "var(--text-muted)" }} />
            <input
              type="text"
              placeholder="Search monitors, alerts, tests..."
              className="bg-transparent border-none outline-none text-sm flex-1"
              style={{ color: "var(--text-primary)" }}
            />
            <kbd
              className="px-1.5 py-0.5 rounded text-[10px]"
              style={{ backgroundColor: "var(--bg-primary)", color: "var(--text-muted)" }}
            >
              /
            </kbd>
          </div>

          <div className="flex items-center gap-3">
            {/* Global Status */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ backgroundColor: "var(--bg-tertiary)" }}>
              <span className="w-2 h-2 rounded-full animate-pulse-dot" style={{ backgroundColor: "var(--accent-green)" }} />
              <span className="text-xs" style={{ color: "var(--text-secondary)" }}>All Systems Operational</span>
            </div>

            <button
              className="p-2 rounded-lg transition-colors"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "var(--bg-tertiary)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; }}
              title="Refresh"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            <button
              className="p-2 rounded-lg transition-colors relative"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "var(--bg-tertiary)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; }}
            >
              <Bell className="w-4 h-4" />
              <span
                className="absolute top-1 right-1 w-2 h-2 rounded-full"
                style={{ backgroundColor: "var(--accent-red)" }}
              />
            </button>

            <button
              className="p-2 rounded-lg transition-colors"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "var(--bg-tertiary)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; }}
            >
              <HelpCircle className="w-4 h-4" />
            </button>

            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg cursor-pointer"
              style={{ backgroundColor: "var(--bg-tertiary)" }}
            >
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                style={{ background: "linear-gradient(135deg, var(--accent-blue), var(--accent-purple))" }}
              >
                JS
              </div>
              <span className="text-xs" style={{ color: "var(--text-secondary)" }}>John S.</span>
              <ChevronDown className="w-3 h-3" style={{ color: "var(--text-muted)" }} />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">{renderContent()}</main>
      </div>
    </div>
  );
}
