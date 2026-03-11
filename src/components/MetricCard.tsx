"use client";

import { LucideIcon, TrendingDown, TrendingUp } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  iconColor: string;
  trend?: { value: number; positive: boolean };
}

export default function MetricCard({ title, value, subtitle, icon: Icon, iconColor, trend }: MetricCardProps) {
  return (
    <div
      className="rounded-xl p-5 transition-all hover:translate-y-[-2px]"
      style={{
        backgroundColor: "var(--bg-card)",
        border: "1px solid var(--border-color)",
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className="flex items-center justify-center w-10 h-10 rounded-lg"
          style={{ backgroundColor: `${iconColor}15` }}
        >
          <Icon className="w-5 h-5" style={{ color: iconColor }} />
        </div>
        {trend && (
          <div className="flex items-center gap-1 text-xs" style={{ color: trend.positive ? "var(--accent-green)" : "var(--accent-red)" }}>
            {trend.positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {trend.value}%
          </div>
        )}
      </div>
      <h3 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>{value}</h3>
      <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>{title}</p>
      {subtitle && <p className="text-[10px] mt-0.5" style={{ color: "var(--text-muted)" }}>{subtitle}</p>}
    </div>
  );
}
