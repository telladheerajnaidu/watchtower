"use client";

import { useState } from "react";
import {
  ArrowUpDown,
  Clock,
  ExternalLink,
  Filter,
  Globe,
  Lock,
  MoreVertical,
  Plus,
  Search,
  Wifi,
} from "lucide-react";
import StatusBadge from "./StatusBadge";
import { monitors } from "@/lib/mock-data";

export default function MonitorsView() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const filtered = monitors.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) || m.url.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || m.status === statusFilter;
    const matchesType = typeFilter === "all" || m.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Monitors</h2>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            {monitors.length} monitors configured across {new Set(monitors.map((m) => m.region)).size} regions
          </p>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors"
          style={{ backgroundColor: "var(--accent-blue)" }}
        >
          <Plus className="w-4 h-4" /> Add Monitor
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-lg flex-1 max-w-md"
          style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
        >
          <Search className="w-4 h-4" style={{ color: "var(--text-muted)" }} />
          <input
            type="text"
            placeholder="Search monitors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none text-sm flex-1"
            style={{ color: "var(--text-primary)" }}
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-lg text-sm outline-none cursor-pointer"
          style={{
            backgroundColor: "var(--bg-card)",
            border: "1px solid var(--border-color)",
            color: "var(--text-secondary)",
          }}
        >
          <option value="all">All Status</option>
          <option value="up">Up</option>
          <option value="down">Down</option>
          <option value="degraded">Degraded</option>
          <option value="paused">Paused</option>
        </select>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-3 py-2 rounded-lg text-sm outline-none cursor-pointer"
          style={{
            backgroundColor: "var(--bg-card)",
            border: "1px solid var(--border-color)",
            color: "var(--text-secondary)",
          }}
        >
          <option value="all">All Types</option>
          <option value="HTTP">HTTP</option>
          <option value="HTTPS">HTTPS</option>
          <option value="TCP">TCP</option>
          <option value="DNS">DNS</option>
          <option value="PING">PING</option>
          <option value="API">API</option>
        </select>
      </div>

      {/* Monitor List */}
      <div
        className="rounded-xl overflow-hidden"
        style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
      >
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
              {["Monitor", "Status", "Uptime", "Response Time", "Type", "Region", "Interval", ""].map((h) => (
                <th
                  key={h}
                  className="text-left px-4 py-3 text-xs font-medium"
                  style={{ color: "var(--text-muted)" }}
                >
                  {h && (
                    <span className="flex items-center gap-1 cursor-pointer hover:opacity-80">
                      {h}
                      {h !== "" && <ArrowUpDown className="w-3 h-3" />}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((monitor) => (
              <tr
                key={monitor.id}
                className="transition-colors cursor-pointer"
                style={{ borderBottom: "1px solid var(--border-color)" }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "var(--bg-tertiary)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; }}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                        {monitor.name}
                      </span>
                      <span className="text-xs flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
                        {monitor.ssl ? <Lock className="w-3 h-3" /> : <Globe className="w-3 h-3" />}
                        {monitor.url}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={monitor.status} />
                </td>
                <td className="px-4 py-3">
                  <span
                    className="text-sm font-medium"
                    style={{
                      color: monitor.uptime >= 99.9
                        ? "var(--accent-green)"
                        : monitor.uptime >= 99
                        ? "var(--accent-yellow)"
                        : "var(--accent-red)",
                    }}
                  >
                    {monitor.uptime}%
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className="text-sm"
                    style={{
                      color: monitor.responseTime === 0
                        ? "var(--text-muted)"
                        : monitor.responseTime < 200
                        ? "var(--accent-green)"
                        : monitor.responseTime < 500
                        ? "var(--accent-yellow)"
                        : "var(--accent-red)",
                    }}
                  >
                    {monitor.responseTime === 0 ? "—" : `${monitor.responseTime}ms`}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className="px-2 py-0.5 rounded text-[10px] font-medium"
                    style={{ backgroundColor: "var(--bg-tertiary)", color: "var(--text-secondary)" }}
                  >
                    {monitor.type}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs" style={{ color: "var(--text-secondary)" }}>{monitor.region}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
                    <Clock className="w-3 h-3" />
                    {monitor.interval}s
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button className="p-1 rounded hover:opacity-80" style={{ color: "var(--text-muted)" }}>
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <Wifi className="w-12 h-12 mx-auto mb-3" style={{ color: "var(--text-muted)" }} />
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>No monitors match your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
