"use client";

import { useState } from "react";
import {
  ArrowUpDown,
  Clock,
  FlaskConical,
  Globe,
  MapPin,
  MoreVertical,
  Pause,
  Play,
  Plus,
  Search,
  Zap,
} from "lucide-react";
import StatusBadge from "./StatusBadge";
import { testConfigs } from "@/lib/mock-data";

const testTypeColors: Record<string, string> = {
  HTTP: "var(--accent-blue)",
  API: "var(--accent-purple)",
  DNS: "var(--accent-cyan)",
  SSL: "var(--accent-green)",
  TCP: "var(--accent-yellow)",
  Transaction: "var(--accent-red)",
  WebSocket: "#f97316",
  Traceroute: "#ec4899",
};

export default function TestsView() {
  const [search, setSearch] = useState("");

  const filtered = testConfigs.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Synthetic Tests</h2>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Configure and manage synthetic monitoring tests
          </p>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors"
          style={{ backgroundColor: "var(--accent-blue)" }}
        >
          <Plus className="w-4 h-4" /> Create Test
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Active Tests", value: testConfigs.filter((t) => t.status === "active").length, icon: Zap, color: "var(--accent-green)" },
          { label: "Paused Tests", value: testConfigs.filter((t) => t.status === "paused").length, icon: Pause, color: "var(--text-muted)" },
          { label: "Total Locations", value: testConfigs.reduce((a, t) => a + t.locations, 0), icon: MapPin, color: "var(--accent-blue)" },
          { label: "Tests/Minute", value: "~48", icon: Clock, color: "var(--accent-purple)" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl p-4 flex items-center gap-3"
            style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
          >
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${stat.color}15` }}>
              <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
            </div>
            <div>
              <p className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>{stat.value}</p>
              <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div
        className="flex items-center gap-2 px-3 py-2 rounded-lg max-w-md"
        style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
      >
        <Search className="w-4 h-4" style={{ color: "var(--text-muted)" }} />
        <input
          type="text"
          placeholder="Search tests..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent border-none outline-none text-sm flex-1"
          style={{ color: "var(--text-primary)" }}
        />
      </div>

      {/* Test Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((test) => (
          <div
            key={test.id}
            className="rounded-xl p-5 transition-all hover:translate-y-[-2px]"
            style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                  style={{ backgroundColor: testTypeColors[test.type] || "var(--accent-blue)" }}
                >
                  {test.type.slice(0, 3).toUpperCase()}
                </div>
                <div>
                  <h4 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{test.name}</h4>
                  <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>{test.type} Test</p>
                </div>
              </div>
              <StatusBadge status={test.status as "active" | "paused"} />
            </div>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--text-secondary)" }}>
                <Clock className="w-3.5 h-3.5" /> {test.frequency}
              </div>
              <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--text-secondary)" }}>
                <Globe className="w-3.5 h-3.5" /> {test.locations} locations
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4 pt-3" style={{ borderTop: "1px solid var(--border-color)" }}>
              <button
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                style={{ backgroundColor: "var(--bg-tertiary)", color: "var(--text-secondary)" }}
              >
                {test.status === "active" ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                {test.status === "active" ? "Pause" : "Resume"}
              </button>
              <button
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                style={{ backgroundColor: "var(--bg-tertiary)", color: "var(--text-secondary)" }}
              >
                <FlaskConical className="w-3 h-3" /> Run Now
              </button>
              <button
                className="p-1.5 rounded-lg transition-colors"
                style={{ backgroundColor: "var(--bg-tertiary)", color: "var(--text-muted)" }}
              >
                <MoreVertical className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
