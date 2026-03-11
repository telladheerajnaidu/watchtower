"use client";

interface StatusBadgeProps {
  status: "up" | "down" | "degraded" | "paused" | "active";
  size?: "sm" | "md";
}

const statusConfig = {
  up: { color: "var(--accent-green)", bg: "rgba(34,197,94,0.1)", label: "Operational" },
  active: { color: "var(--accent-green)", bg: "rgba(34,197,94,0.1)", label: "Active" },
  down: { color: "var(--accent-red)", bg: "rgba(239,68,68,0.1)", label: "Down" },
  degraded: { color: "var(--accent-yellow)", bg: "rgba(234,179,8,0.1)", label: "Degraded" },
  paused: { color: "var(--text-muted)", bg: "rgba(90,97,120,0.1)", label: "Paused" },
};

export default function StatusBadge({ status, size = "sm" }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ${
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-3 py-1 text-xs"
      }`}
      style={{ backgroundColor: config.bg, color: config.color }}
    >
      <span
        className={`rounded-full animate-pulse-dot ${size === "sm" ? "w-1.5 h-1.5" : "w-2 h-2"}`}
        style={{ backgroundColor: config.color }}
      />
      {config.label}
    </span>
  );
}
