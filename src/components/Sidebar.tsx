"use client";

import { useState } from "react";
import {
  Activity,
  BarChart3,
  Bell,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  Globe,
  LayoutDashboard,
  Settings,
  Shield,
  Zap,
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "monitors", label: "Monitors", icon: Activity },
  { id: "alerts", label: "Alerts", icon: Bell },
  { id: "tests", label: "Tests", icon: FlaskConical },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`fixed left-0 top-0 h-screen flex flex-col transition-all duration-300 z-50 ${
        collapsed ? "w-[68px]" : "w-[240px]"
      }`}
      style={{ backgroundColor: "var(--bg-secondary)", borderRight: "1px solid var(--border-color)" }}
    >
      <div className="flex items-center gap-3 px-4 h-16" style={{ borderBottom: "1px solid var(--border-color)" }}>
        <div className="flex items-center justify-center w-9 h-9 rounded-lg" style={{ background: "linear-gradient(135deg, var(--accent-blue), var(--accent-purple))" }}>
          <Shield className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <div>
            <h1 className="text-base font-bold" style={{ color: "var(--text-primary)" }}>WatchTower</h1>
            <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>Monitoring Platform</p>
          </div>
        )}
      </div>

      <nav className="flex-1 py-4 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 transition-all text-sm ${
                collapsed ? "justify-center" : ""
              }`}
              style={{
                backgroundColor: isActive ? "var(--accent-blue)" : "transparent",
                color: isActive ? "#fff" : "var(--text-secondary)",
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = "var(--bg-tertiary)";
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = "transparent";
              }}
              title={collapsed ? item.label : undefined}
            >
              <Icon className="w-[18px] h-[18px] flex-shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="px-2 pb-4">
        {!collapsed && (
          <div className="px-3 py-3 rounded-lg mb-3" style={{ backgroundColor: "var(--bg-tertiary)" }}>
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4" style={{ color: "var(--accent-yellow)" }} />
              <span className="text-xs font-medium" style={{ color: "var(--text-primary)" }}>Pro Plan</span>
            </div>
            <div className="w-full h-1.5 rounded-full" style={{ backgroundColor: "var(--bg-primary)" }}>
              <div className="h-full rounded-full w-[72%]" style={{ background: "linear-gradient(90deg, var(--accent-blue), var(--accent-purple))" }} />
            </div>
            <p className="text-[10px] mt-1.5" style={{ color: "var(--text-muted)" }}>72% of 500 monitors used</p>
          </div>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs transition-colors"
          style={{ color: "var(--text-muted)" }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "var(--bg-tertiary)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; }}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <><ChevronLeft className="w-4 h-4" /><span>Collapse</span></>}
        </button>
      </div>
    </aside>
  );
}
