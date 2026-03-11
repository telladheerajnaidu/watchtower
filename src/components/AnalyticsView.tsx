"use client";

import { useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import { generatePerformanceData, generateRegionData } from "@/lib/mock-data";

export default function AnalyticsView() {
  const perfData = useMemo(() => generatePerformanceData(48), []);
  const regionData = useMemo(() => generateRegionData(), []);

  const tooltipStyle = {
    backgroundColor: "var(--bg-tertiary)",
    border: "1px solid var(--border-color)",
    borderRadius: "8px",
    fontSize: "12px",
    color: "var(--text-primary)",
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Analytics</h2>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Deep performance insights and trend analysis
        </p>
      </div>

      {/* Response Time Breakdown */}
      <div
        className="rounded-xl p-5"
        style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
      >
        <h3 className="text-sm font-semibold mb-1" style={{ color: "var(--text-primary)" }}>
          Response Time Breakdown
        </h3>
        <p className="text-xs mb-4" style={{ color: "var(--text-muted)" }}>
          DNS, Connect, TLS, TTFB, and Download phases over 48 hours
        </p>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={perfData}>
            <defs>
              <linearGradient id="dnsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent-cyan)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="var(--accent-cyan)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="connectGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent-blue)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="var(--accent-blue)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="tlsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent-purple)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="var(--accent-purple)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="ttfbGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent-yellow)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="var(--accent-yellow)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="downloadGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent-green)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="var(--accent-green)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
            <XAxis dataKey="time" tick={{ fontSize: 10, fill: "var(--text-muted)" }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 10, fill: "var(--text-muted)" }} tickLine={false} axisLine={false} unit="ms" />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ fontSize: "11px", color: "var(--text-secondary)" }} />
            <Area type="monotone" dataKey="dns" stackId="1" stroke="var(--accent-cyan)" fill="url(#dnsGrad)" strokeWidth={1.5} />
            <Area type="monotone" dataKey="connect" stackId="1" stroke="var(--accent-blue)" fill="url(#connectGrad)" strokeWidth={1.5} />
            <Area type="monotone" dataKey="tls" stackId="1" stroke="var(--accent-purple)" fill="url(#tlsGrad)" strokeWidth={1.5} />
            <Area type="monotone" dataKey="ttfb" stackId="1" stroke="var(--accent-yellow)" fill="url(#ttfbGrad)" strokeWidth={1.5} />
            <Area type="monotone" dataKey="download" stackId="1" stroke="var(--accent-green)" fill="url(#downloadGrad)" strokeWidth={1.5} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Uptime Trend */}
        <div
          className="rounded-xl p-5"
          style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
        >
          <h3 className="text-sm font-semibold mb-1" style={{ color: "var(--text-primary)" }}>Uptime Trend</h3>
          <p className="text-xs mb-4" style={{ color: "var(--text-muted)" }}>Availability percentage over time</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={perfData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="time" tick={{ fontSize: 10, fill: "var(--text-muted)" }} tickLine={false} axisLine={false} />
              <YAxis domain={[97, 100]} tick={{ fontSize: 10, fill: "var(--text-muted)" }} tickLine={false} axisLine={false} unit="%" />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="uptime" stroke="var(--accent-green)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Error Rate */}
        <div
          className="rounded-xl p-5"
          style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
        >
          <h3 className="text-sm font-semibold mb-1" style={{ color: "var(--text-primary)" }}>Error Rate</h3>
          <p className="text-xs mb-4" style={{ color: "var(--text-muted)" }}>Number of errors per check interval</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={perfData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="time" tick={{ fontSize: 10, fill: "var(--text-muted)" }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "var(--text-muted)" }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="errors" fill="var(--accent-red)" radius={[4, 4, 0, 0]} barSize={8} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Region Table */}
      <div
        className="rounded-xl p-5"
        style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
      >
        <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--text-primary)" }}>
          Performance by Region
        </h3>
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
              {["Region", "Avg Response", "Uptime", "Checks", "Errors"].map((h) => (
                <th key={h} className="text-left px-4 py-2 text-xs font-medium" style={{ color: "var(--text-muted)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {regionData.map((r) => (
              <tr key={r.region} style={{ borderBottom: "1px solid var(--border-color)" }}>
                <td className="px-4 py-3 text-sm" style={{ color: "var(--text-primary)" }}>{r.region}</td>
                <td className="px-4 py-3 text-sm" style={{
                  color: r.responseTime < 150 ? "var(--accent-green)" : r.responseTime < 300 ? "var(--accent-yellow)" : "var(--accent-red)",
                }}>{r.responseTime}ms</td>
                <td className="px-4 py-3 text-sm" style={{ color: "var(--accent-green)" }}>{r.uptime}%</td>
                <td className="px-4 py-3 text-sm" style={{ color: "var(--text-secondary)" }}>{r.checks.toLocaleString()}</td>
                <td className="px-4 py-3 text-sm" style={{ color: r.errors > 10 ? "var(--accent-red)" : "var(--text-secondary)" }}>{r.errors}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
