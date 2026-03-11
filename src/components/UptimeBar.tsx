"use client";

interface UptimeBarProps {
  data: Array<{ date: string; status: string; uptime: number }>;
}

const statusColors: Record<string, string> = {
  up: "var(--accent-green)",
  degraded: "var(--accent-yellow)",
  down: "var(--accent-red)",
};

export default function UptimeBar({ data }: UptimeBarProps) {
  return (
    <div className="flex gap-[2px] items-end h-8">
      {data.map((day, i) => (
        <div key={i} className="group relative flex-1 min-w-[3px]">
          <div
            className="w-full rounded-sm transition-all hover:opacity-80 cursor-pointer"
            style={{
              backgroundColor: statusColors[day.status] || statusColors.up,
              height: day.status === "up" ? "100%" : day.status === "degraded" ? "70%" : "40%",
              minHeight: "8px",
            }}
          />
          <div
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 rounded text-[10px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10"
            style={{ backgroundColor: "var(--bg-tertiary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }}
          >
            {day.date}: {day.uptime.toFixed(2)}%
          </div>
        </div>
      ))}
    </div>
  );
}
