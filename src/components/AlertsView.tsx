"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Bell,
  BellOff,
  Check,
  CheckCircle,
  Clock,
  Filter,
  ShieldAlert,
  XCircle,
} from "lucide-react";
import { alerts } from "@/lib/mock-data";

export default function AlertsView() {
  const [filter, setFilter] = useState<"all" | "active" | "acknowledged" | "resolved">("all");

  const filtered = alerts.filter((a) => {
    if (filter === "active") return !a.acknowledged && !a.resolvedAt;
    if (filter === "acknowledged") return a.acknowledged && !a.resolvedAt;
    if (filter === "resolved") return !!a.resolvedAt;
    return true;
  });

  const severityIcon = (severity: string) => {
    switch (severity) {
      case "critical":
        return <XCircle className="w-5 h-5" style={{ color: "var(--accent-red)" }} />;
      case "warning":
        return <AlertTriangle className="w-5 h-5" style={{ color: "var(--accent-yellow)" }} />;
      default:
        return <ShieldAlert className="w-5 h-5" style={{ color: "var(--accent-blue)" }} />;
    }
  };

  const severityBg = (severity: string) => {
    switch (severity) {
      case "critical":
        return "rgba(239,68,68,0.08)";
      case "warning":
        return "rgba(234,179,8,0.08)";
      default:
        return "rgba(59,130,246,0.08)";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Alerts</h2>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            {alerts.filter((a) => !a.acknowledged).length} active alerts requiring attention
          </p>
        </div>
        <div className="flex gap-2">
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)", color: "var(--text-secondary)" }}
          >
            <BellOff className="w-4 h-4" /> Mute All
          </button>
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)", color: "var(--text-secondary)" }}
          >
            <Check className="w-4 h-4" /> Acknowledge All
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-1 p-1 rounded-lg w-fit" style={{ backgroundColor: "var(--bg-card)" }}>
        {(["all", "active", "acknowledged", "resolved"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="px-4 py-1.5 rounded-md text-sm capitalize transition-colors"
            style={{
              backgroundColor: filter === f ? "var(--accent-blue)" : "transparent",
              color: filter === f ? "#fff" : "var(--text-muted)",
            }}
          >
            {f}
            {f === "active" && (
              <span className="ml-1.5 px-1.5 py-0.5 rounded-full text-[10px]" style={{ backgroundColor: "rgba(239,68,68,0.2)", color: "var(--accent-red)" }}>
                {alerts.filter((a) => !a.acknowledged && !a.resolvedAt).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Alert List */}
      <div className="space-y-3">
        {filtered.map((alert) => (
          <div
            key={alert.id}
            className="rounded-xl p-4 transition-all animate-slide-in"
            style={{
              backgroundColor: severityBg(alert.severity),
              border: `1px solid ${alert.severity === "critical" ? "rgba(239,68,68,0.2)" : alert.severity === "warning" ? "rgba(234,179,8,0.2)" : "var(--border-color)"}`,
            }}
          >
            <div className="flex items-start gap-4">
              <div className="mt-0.5">{severityIcon(alert.severity)}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <h4 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                      {alert.monitorName}
                    </h4>
                    <span
                      className="px-2 py-0.5 rounded text-[10px] font-medium uppercase"
                      style={{
                        backgroundColor: alert.severity === "critical" ? "rgba(239,68,68,0.15)" : alert.severity === "warning" ? "rgba(234,179,8,0.15)" : "rgba(59,130,246,0.15)",
                        color: alert.severity === "critical" ? "var(--accent-red)" : alert.severity === "warning" ? "var(--accent-yellow)" : "var(--accent-blue)",
                      }}
                    >
                      {alert.severity}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded text-[10px] font-medium uppercase"
                      style={{ backgroundColor: "var(--bg-tertiary)", color: "var(--text-muted)" }}
                    >
                      {alert.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {alert.resolvedAt && (
                      <span className="flex items-center gap-1 text-[10px]" style={{ color: "var(--accent-green)" }}>
                        <CheckCircle className="w-3 h-3" /> Resolved
                      </span>
                    )}
                    {alert.acknowledged && !alert.resolvedAt && (
                      <span className="flex items-center gap-1 text-[10px]" style={{ color: "var(--accent-yellow)" }}>
                        <Check className="w-3 h-3" /> Acknowledged
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>{alert.message}</p>
                <div className="flex items-center gap-4 mt-2">
                  <span className="flex items-center gap-1 text-[10px]" style={{ color: "var(--text-muted)" }}>
                    <Clock className="w-3 h-3" />
                    {new Date(alert.timestamp).toLocaleString()}
                  </span>
                  {!alert.acknowledged && (
                    <button
                      className="text-[10px] px-2 py-0.5 rounded transition-colors"
                      style={{ backgroundColor: "var(--bg-tertiary)", color: "var(--accent-blue)" }}
                    >
                      Acknowledge
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Bell className="w-12 h-12 mx-auto mb-3" style={{ color: "var(--text-muted)" }} />
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>No alerts in this category</p>
          </div>
        )}
      </div>
    </div>
  );
}
