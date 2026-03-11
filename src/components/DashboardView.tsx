"use client";

import { useMemo } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Bell,
  CheckCircle2,
  Clock,
  Globe,
  Server,
  ShieldAlert,
  Timer,
  Wifi,
  XCircle,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import MetricCard from "./MetricCard";
import StatusBadge from "./StatusBadge";
import UptimeBar from "./UptimeBar";
import {
  monitors,
  alerts,
  generatePerformanceData,
  generateUptimeTimeline,
  generateRegionData,
} from "@/lib/mock-data";

export default function DashboardView() {
  const perfData = useMemo(() => generatePerformanceData(24), []);
  const uptimeData = useMemo(() => generateUptimeTimeline(90), []);
  const regionData = useMemo(() => generateRegionData(), []);

  const upCount = monitors.filter((m) => m.status === "up").length;
  const downCount = monitors.filter((m) => m.status === "down").length;
  const degradedCount = monitors.filter((m) => m.status === "degraded").length;
  const activeAlerts = alerts.filter((a) => !a.acknowledged).length;
  const avgResponseTime = Math.round(
    monitors.filter((m) => m.responseTime > 0).reduce((a, b) => a + b.responseTime, 0) /
      monitors.filter((m) => m.responseTime > 0).length
  );
  const overallUptime = (monitors.reduce((a, b) => a + b.uptime, 0) / monitors.length).toFixed(2);

  const pieData = [
    { name: "Up", value: upCount, color: "var(--accent-green)" },
    { name: "Degraded", value: degradedCount, color: "var(--accent-yellow)" },
    { name: "Down", value: downCount, color: "var(--accent-red)" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Dashboard</h2>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Real-time overview of your digital experience monitors
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs px-3 py-1.5 rounded-lg" style={{ backgroundColor: "var(--bg-tertiary)", color: "var(--text-secondary)" }}>
            Last updated: just now
          </span>
          <button
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-sm font-medium text-white transition-colors"
            style={{ backgroundColor: "var(--accent-blue)" }}
          >
            <Activity className="w-4 h-4" /> Live
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Overall Uptime"
          value={`${overallUptime}%`}
          subtitle="Last 30 days"
          icon={CheckCircle2}
          iconColor="var(--accent-green)"
          trend={{ value: 0.03, positive: true }}
        />
        <MetricCard
          title="Avg Response Time"
          value={`${avgResponseTime}ms`}
          subtitle="Across all monitors"
          icon={Timer}
          iconColor="var(--accent-blue)"
          trend={{ value: 2.1, positive: false }}
        />
        <MetricCard
          title="Active Monitors"
          value={`${upCount}/${monitors.length}`}
          subtitle={`${downCount} down, ${degradedCount} degraded`}
          icon={Server}
          iconColor="var(--accent-purple)"
        />
        <MetricCard
          title="Active Alerts"
          value={activeAlerts}
          subtitle={`${alerts.length} total this week`}
          icon={Bell}
          iconColor="var(--accent-red)"
          trend={{ value: 15, positive: false }}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Response Time Chart */}
        <div
          className="lg:col-span-2 rounded-xl p-5"
          style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Response Time</h3>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>Average response time over 24 hours</p>
            </div>
            <div className="flex gap-1">
              {["1H", "6H", "24H", "7D", "30D"].map((period) => (
                <button
                  key={period}
                  className="px-2 py-1 rounded text-[10px] font-medium transition-colors"
                  style={{
                    backgroundColor: period === "24H" ? "var(--accent-blue)" : "var(--bg-tertiary)",
                    color: period === "24H" ? "#fff" : "var(--text-muted)",
                  }}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={perfData}>
              <defs>
                <linearGradient id="responseGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--accent-blue)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--accent-blue)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="time" tick={{ fontSize: 10, fill: "var(--text-muted)" }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "var(--text-muted)" }} tickLine={false} axisLine={false} unit="ms" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--bg-tertiary)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "var(--text-primary)",
                }}
              />
              <Area type="monotone" dataKey="responseTime" stroke="var(--accent-blue)" fill="url(#responseGradient)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Status Distribution */}
        <div
          className="rounded-xl p-5"
          style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
        >
          <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--text-primary)" }}>Monitor Status</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={65} paddingAngle={4} dataKey="value">
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span style={{ color: "var(--text-secondary)" }}>{item.name}</span>
                </div>
                <span className="font-medium" style={{ color: "var(--text-primary)" }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Uptime & Alerts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* 90-Day Uptime */}
        <div
          className="rounded-xl p-5"
          style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>90-Day Uptime</h3>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>Daily uptime across all monitors</p>
            </div>
            <div className="flex items-center gap-3 text-[10px]" style={{ color: "var(--text-muted)" }}>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm" style={{ backgroundColor: "var(--accent-green)" }} /> Up</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm" style={{ backgroundColor: "var(--accent-yellow)" }} /> Degraded</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm" style={{ backgroundColor: "var(--accent-red)" }} /> Down</span>
            </div>
          </div>
          <UptimeBar data={uptimeData} />
          <div className="flex justify-between mt-2 text-[10px]" style={{ color: "var(--text-muted)" }}>
            <span>90 days ago</span>
            <span>Today</span>
          </div>
        </div>

        {/* Recent Alerts */}
        <div
          className="rounded-xl p-5"
          style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Recent Alerts</h3>
            <button className="text-xs flex items-center gap-1" style={{ color: "var(--accent-blue)" }}>
              View all <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-3">
            {alerts.slice(0, 4).map((alert) => (
              <div
                key={alert.id}
                className="flex items-start gap-3 p-3 rounded-lg"
                style={{ backgroundColor: "var(--bg-tertiary)" }}
              >
                <div className="mt-0.5">
                  {alert.severity === "critical" ? (
                    <XCircle className="w-4 h-4" style={{ color: "var(--accent-red)" }} />
                  ) : alert.severity === "warning" ? (
                    <AlertTriangle className="w-4 h-4" style={{ color: "var(--accent-yellow)" }} />
                  ) : (
                    <ShieldAlert className="w-4 h-4" style={{ color: "var(--accent-blue)" }} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium truncate" style={{ color: "var(--text-primary)" }}>
                      {alert.monitorName}
                    </span>
                    <span className="text-[10px] ml-2 flex-shrink-0" style={{ color: "var(--text-muted)" }}>
                      {new Date(alert.timestamp).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                  <p className="text-[11px] mt-0.5 truncate" style={{ color: "var(--text-secondary)" }}>
                    {alert.message}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Region Performance */}
      <div
        className="rounded-xl p-5"
        style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Global Performance</h3>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>Response time by monitoring region</p>
          </div>
          <Globe className="w-5 h-5" style={{ color: "var(--text-muted)" }} />
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={regionData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 10, fill: "var(--text-muted)" }} unit="ms" />
            <YAxis
              dataKey="region"
              type="category"
              tick={{ fontSize: 10, fill: "var(--text-secondary)" }}
              width={160}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--bg-tertiary)",
                border: "1px solid var(--border-color)",
                borderRadius: "8px",
                fontSize: "12px",
                color: "var(--text-primary)",
              }}
            />
            <Bar dataKey="responseTime" fill="var(--accent-blue)" radius={[0, 4, 4, 0]} barSize={16} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
