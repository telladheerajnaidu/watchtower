export interface Monitor {
  id: string;
  name: string;
  url: string;
  type: "HTTP" | "HTTPS" | "DNS" | "TCP" | "PING" | "API";
  status: "up" | "down" | "degraded" | "paused";
  uptime: number;
  responseTime: number;
  lastChecked: string;
  interval: number;
  region: string;
  ssl?: { valid: boolean; daysUntilExpiry: number };
  tags: string[];
}

export interface Alert {
  id: string;
  monitorId: string;
  monitorName: string;
  type: "down" | "slow" | "ssl" | "dns" | "certificate";
  severity: "critical" | "warning" | "info";
  message: string;
  timestamp: string;
  acknowledged: boolean;
  resolvedAt?: string;
}

export interface TestResult {
  id: string;
  monitorId: string;
  timestamp: string;
  responseTime: number;
  statusCode: number;
  dnsTime: number;
  connectTime: number;
  tlsTime: number;
  ttfb: number;
  downloadTime: number;
  totalTime: number;
  region: string;
  success: boolean;
}

export interface PerformanceDataPoint {
  time: string;
  responseTime: number;
  uptime: number;
  errors: number;
  dns: number;
  connect: number;
  tls: number;
  ttfb: number;
  download: number;
}

const regions = [
  "US East (Virginia)",
  "US West (Oregon)",
  "EU West (Ireland)",
  "EU Central (Frankfurt)",
  "Asia Pacific (Tokyo)",
  "Asia Pacific (Singapore)",
  "South America (São Paulo)",
  "Australia (Sydney)",
];

export const monitors: Monitor[] = [
  {
    id: "mon_1",
    name: "Production API",
    url: "https://api.example.com/health",
    type: "HTTPS",
    status: "up",
    uptime: 99.98,
    responseTime: 142,
    lastChecked: "2 min ago",
    interval: 60,
    region: "US East (Virginia)",
    ssl: { valid: true, daysUntilExpiry: 234 },
    tags: ["production", "api", "critical"],
  },
  {
    id: "mon_2",
    name: "Marketing Website",
    url: "https://www.example.com",
    type: "HTTPS",
    status: "up",
    uptime: 99.95,
    responseTime: 387,
    lastChecked: "1 min ago",
    interval: 60,
    region: "US East (Virginia)",
    ssl: { valid: true, daysUntilExpiry: 89 },
    tags: ["production", "website"],
  },
  {
    id: "mon_3",
    name: "Payment Gateway",
    url: "https://payments.example.com/status",
    type: "HTTPS",
    status: "up",
    uptime: 99.999,
    responseTime: 95,
    lastChecked: "30 sec ago",
    interval: 30,
    region: "US East (Virginia)",
    ssl: { valid: true, daysUntilExpiry: 312 },
    tags: ["production", "payments", "critical"],
  },
  {
    id: "mon_4",
    name: "CDN Endpoint",
    url: "https://cdn.example.com/probe",
    type: "HTTPS",
    status: "degraded",
    uptime: 98.72,
    responseTime: 892,
    lastChecked: "1 min ago",
    interval: 60,
    region: "EU West (Ireland)",
    ssl: { valid: true, daysUntilExpiry: 45 },
    tags: ["production", "cdn"],
  },
  {
    id: "mon_5",
    name: "Database Cluster",
    url: "db-primary.internal:5432",
    type: "TCP",
    status: "up",
    uptime: 99.99,
    responseTime: 12,
    lastChecked: "15 sec ago",
    interval: 15,
    region: "US East (Virginia)",
    tags: ["infrastructure", "database", "critical"],
  },
  {
    id: "mon_6",
    name: "DNS Resolution",
    url: "example.com",
    type: "DNS",
    status: "up",
    uptime: 100,
    responseTime: 23,
    lastChecked: "5 min ago",
    interval: 300,
    region: "Global",
    tags: ["infrastructure", "dns"],
  },
  {
    id: "mon_7",
    name: "Staging Environment",
    url: "https://staging.example.com",
    type: "HTTPS",
    status: "down",
    uptime: 94.21,
    responseTime: 0,
    lastChecked: "1 min ago",
    interval: 120,
    region: "US West (Oregon)",
    ssl: { valid: false, daysUntilExpiry: -3 },
    tags: ["staging", "website"],
  },
  {
    id: "mon_8",
    name: "Auth Service",
    url: "https://auth.example.com/ping",
    type: "API",
    status: "up",
    uptime: 99.97,
    responseTime: 67,
    lastChecked: "30 sec ago",
    interval: 30,
    region: "US East (Virginia)",
    ssl: { valid: true, daysUntilExpiry: 178 },
    tags: ["production", "auth", "critical"],
  },
  {
    id: "mon_9",
    name: "Redis Cache",
    url: "redis.internal:6379",
    type: "TCP",
    status: "up",
    uptime: 99.995,
    responseTime: 3,
    lastChecked: "10 sec ago",
    interval: 15,
    region: "US East (Virginia)",
    tags: ["infrastructure", "cache"],
  },
  {
    id: "mon_10",
    name: "Search Service",
    url: "https://search.example.com/health",
    type: "HTTPS",
    status: "degraded",
    uptime: 97.84,
    responseTime: 1243,
    lastChecked: "2 min ago",
    interval: 60,
    region: "Asia Pacific (Tokyo)",
    ssl: { valid: true, daysUntilExpiry: 156 },
    tags: ["production", "search"],
  },
  {
    id: "mon_11",
    name: "Email Service",
    url: "https://mail.example.com/status",
    type: "HTTPS",
    status: "up",
    uptime: 99.91,
    responseTime: 234,
    lastChecked: "3 min ago",
    interval: 120,
    region: "EU Central (Frankfurt)",
    ssl: { valid: true, daysUntilExpiry: 201 },
    tags: ["production", "email"],
  },
  {
    id: "mon_12",
    name: "Load Balancer",
    url: "lb.example.com",
    type: "PING",
    status: "up",
    uptime: 99.999,
    responseTime: 8,
    lastChecked: "5 sec ago",
    interval: 10,
    region: "US East (Virginia)",
    tags: ["infrastructure", "network"],
  },
];

export const alerts: Alert[] = [
  {
    id: "alert_1",
    monitorId: "mon_7",
    monitorName: "Staging Environment",
    type: "down",
    severity: "critical",
    message: "Monitor is DOWN - Connection refused (ECONNREFUSED)",
    timestamp: "2026-03-11T10:32:00Z",
    acknowledged: false,
  },
  {
    id: "alert_2",
    monitorId: "mon_4",
    monitorName: "CDN Endpoint",
    type: "slow",
    severity: "warning",
    message: "Response time exceeded threshold (892ms > 500ms)",
    timestamp: "2026-03-11T10:28:00Z",
    acknowledged: false,
  },
  {
    id: "alert_3",
    monitorId: "mon_10",
    monitorName: "Search Service",
    type: "slow",
    severity: "warning",
    message: "Response time exceeded threshold (1243ms > 800ms)",
    timestamp: "2026-03-11T10:15:00Z",
    acknowledged: true,
  },
  {
    id: "alert_4",
    monitorId: "mon_7",
    monitorName: "Staging Environment",
    type: "ssl",
    severity: "critical",
    message: "SSL certificate has expired 3 days ago",
    timestamp: "2026-03-08T00:00:00Z",
    acknowledged: true,
  },
  {
    id: "alert_5",
    monitorId: "mon_4",
    monitorName: "CDN Endpoint",
    type: "certificate",
    severity: "warning",
    message: "SSL certificate expires in 45 days",
    timestamp: "2026-03-11T06:00:00Z",
    acknowledged: false,
  },
  {
    id: "alert_6",
    monitorId: "mon_2",
    monitorName: "Marketing Website",
    type: "slow",
    severity: "info",
    message: "Response time spike detected (387ms, avg 210ms)",
    timestamp: "2026-03-11T09:45:00Z",
    acknowledged: true,
    resolvedAt: "2026-03-11T09:52:00Z",
  },
  {
    id: "alert_7",
    monitorId: "mon_1",
    monitorName: "Production API",
    type: "down",
    severity: "critical",
    message: "Monitor was DOWN for 2 minutes - 503 Service Unavailable",
    timestamp: "2026-03-10T22:14:00Z",
    acknowledged: true,
    resolvedAt: "2026-03-10T22:16:00Z",
  },
];

export function generatePerformanceData(hours: number = 24): PerformanceDataPoint[] {
  const data: PerformanceDataPoint[] = [];
  const now = new Date();

  for (let i = hours; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    const baseResponse = 150 + Math.random() * 50;
    const spike = Math.random() > 0.9 ? Math.random() * 300 : 0;
    const dns = 5 + Math.random() * 15;
    const connect = 10 + Math.random() * 20;
    const tls = 15 + Math.random() * 25;
    const ttfb = 40 + Math.random() * 60 + spike * 0.6;
    const download = 20 + Math.random() * 30;

    data.push({
      time: time.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      responseTime: Math.round(baseResponse + spike),
      uptime: spike > 200 ? 98 + Math.random() * 2 : 99.5 + Math.random() * 0.5,
      errors: spike > 200 ? Math.floor(Math.random() * 5) : 0,
      dns: Math.round(dns),
      connect: Math.round(connect),
      tls: Math.round(tls),
      ttfb: Math.round(ttfb),
      download: Math.round(download),
    });
  }

  return data;
}

export function generateRegionData() {
  return regions.map((region) => ({
    region,
    responseTime: Math.round(50 + Math.random() * 400),
    uptime: (98 + Math.random() * 2).toFixed(2),
    checks: Math.floor(1000 + Math.random() * 5000),
    errors: Math.floor(Math.random() * 20),
  }));
}

export function generateUptimeTimeline(days: number = 90) {
  const data = [];
  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const hasIncident = Math.random() > 0.92;
    data.push({
      date: date.toISOString().split("T")[0],
      status: hasIncident ? (Math.random() > 0.5 ? "degraded" : "down") : "up",
      uptime: hasIncident ? 95 + Math.random() * 4.5 : 99.5 + Math.random() * 0.5,
    });
  }
  return data;
}

export const testConfigs = [
  { id: "test_1", name: "Homepage Load Test", type: "HTTP", frequency: "1 min", locations: 8, status: "active" },
  { id: "test_2", name: "API Latency Check", type: "API", frequency: "30 sec", locations: 12, status: "active" },
  { id: "test_3", name: "DNS Propagation", type: "DNS", frequency: "5 min", locations: 15, status: "active" },
  { id: "test_4", name: "SSL Certificate Monitor", type: "SSL", frequency: "1 hour", locations: 1, status: "active" },
  { id: "test_5", name: "TCP Port Check", type: "TCP", frequency: "15 sec", locations: 4, status: "active" },
  { id: "test_6", name: "Transaction Flow", type: "Transaction", frequency: "5 min", locations: 6, status: "paused" },
  { id: "test_7", name: "WebSocket Health", type: "WebSocket", frequency: "1 min", locations: 3, status: "active" },
  { id: "test_8", name: "Traceroute Analysis", type: "Traceroute", frequency: "15 min", locations: 10, status: "active" },
];
