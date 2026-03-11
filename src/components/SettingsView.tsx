"use client";

import { useState } from "react";
import {
  Bell,
  Globe,
  Key,
  Mail,
  MessageSquare,
  Save,
  Shield,
  Smartphone,
  Users,
  Webhook,
} from "lucide-react";

export default function SettingsView() {
  const [activeSection, setActiveSection] = useState("notifications");

  const sections = [
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "integrations", label: "Integrations", icon: Webhook },
    { id: "team", label: "Team", icon: Users },
    { id: "api", label: "API Keys", icon: Key },
    { id: "general", label: "General", icon: Globe },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Settings</h2>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Configure your monitoring preferences and integrations
        </p>
      </div>

      <div className="flex gap-6">
        {/* Settings Nav */}
        <div className="w-56 flex-shrink-0">
          <nav className="space-y-1">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors text-left"
                  style={{
                    backgroundColor: activeSection === section.id ? "var(--accent-blue)" : "transparent",
                    color: activeSection === section.id ? "#fff" : "var(--text-secondary)",
                  }}
                >
                  <Icon className="w-4 h-4" />
                  {section.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          {activeSection === "notifications" && (
            <div className="space-y-6">
              <div
                className="rounded-xl p-6"
                style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
              >
                <h3 className="text-base font-semibold mb-4" style={{ color: "var(--text-primary)" }}>
                  Notification Channels
                </h3>
                <div className="space-y-4">
                  {[
                    { icon: Mail, label: "Email Notifications", desc: "Send alerts to team@example.com", enabled: true },
                    { icon: MessageSquare, label: "Slack Integration", desc: "#monitoring channel", enabled: true },
                    { icon: Smartphone, label: "SMS Alerts", desc: "+1 (555) 123-4567", enabled: false },
                    { icon: Webhook, label: "Webhook", desc: "https://hooks.example.com/alerts", enabled: true },
                  ].map((channel) => (
                    <div
                      key={channel.label}
                      className="flex items-center justify-between p-4 rounded-lg"
                      style={{ backgroundColor: "var(--bg-tertiary)" }}
                    >
                      <div className="flex items-center gap-3">
                        <channel.icon className="w-5 h-5" style={{ color: "var(--accent-blue)" }} />
                        <div>
                          <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{channel.label}</p>
                          <p className="text-xs" style={{ color: "var(--text-muted)" }}>{channel.desc}</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <div
                          className="w-10 h-5 rounded-full transition-colors relative"
                          style={{ backgroundColor: channel.enabled ? "var(--accent-blue)" : "var(--bg-primary)" }}
                        >
                          <div
                            className="absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform"
                            style={{ left: channel.enabled ? "22px" : "2px" }}
                          />
                        </div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="rounded-xl p-6"
                style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
              >
                <h3 className="text-base font-semibold mb-4" style={{ color: "var(--text-primary)" }}>
                  Alert Thresholds
                </h3>
                <div className="space-y-4">
                  {[
                    { label: "Response Time Warning", value: "500", unit: "ms" },
                    { label: "Response Time Critical", value: "2000", unit: "ms" },
                    { label: "Downtime Alert After", value: "2", unit: "checks" },
                    { label: "SSL Expiry Warning", value: "30", unit: "days" },
                  ].map((threshold) => (
                    <div key={threshold.label} className="flex items-center justify-between">
                      <label className="text-sm" style={{ color: "var(--text-secondary)" }}>{threshold.label}</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          defaultValue={threshold.value}
                          className="w-24 px-3 py-1.5 rounded-lg text-sm text-right outline-none"
                          style={{
                            backgroundColor: "var(--bg-tertiary)",
                            border: "1px solid var(--border-color)",
                            color: "var(--text-primary)",
                          }}
                        />
                        <span className="text-xs w-12" style={{ color: "var(--text-muted)" }}>{threshold.unit}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium text-white"
                style={{ backgroundColor: "var(--accent-blue)" }}
              >
                <Save className="w-4 h-4" /> Save Settings
              </button>
            </div>
          )}

          {activeSection === "integrations" && (
            <div
              className="rounded-xl p-6"
              style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
            >
              <h3 className="text-base font-semibold mb-4" style={{ color: "var(--text-primary)" }}>
                Available Integrations
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: "Slack", status: "Connected", color: "var(--accent-green)" },
                  { name: "PagerDuty", status: "Connected", color: "var(--accent-green)" },
                  { name: "Jira", status: "Not Connected", color: "var(--text-muted)" },
                  { name: "Datadog", status: "Not Connected", color: "var(--text-muted)" },
                  { name: "Grafana", status: "Connected", color: "var(--accent-green)" },
                  { name: "OpsGenie", status: "Not Connected", color: "var(--text-muted)" },
                ].map((int) => (
                  <div
                    key={int.name}
                    className="p-4 rounded-lg flex items-center justify-between"
                    style={{ backgroundColor: "var(--bg-tertiary)" }}
                  >
                    <div>
                      <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{int.name}</p>
                      <p className="text-xs" style={{ color: int.color }}>{int.status}</p>
                    </div>
                    <button
                      className="px-3 py-1 rounded text-xs"
                      style={{
                        backgroundColor: int.status === "Connected" ? "var(--bg-primary)" : "var(--accent-blue)",
                        color: int.status === "Connected" ? "var(--text-secondary)" : "#fff",
                      }}
                    >
                      {int.status === "Connected" ? "Configure" : "Connect"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === "team" && (
            <div
              className="rounded-xl p-6"
              style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>Team Members</h3>
                <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-white" style={{ backgroundColor: "var(--accent-blue)" }}>
                  Invite Member
                </button>
              </div>
              <div className="space-y-3">
                {[
                  { name: "John Smith", email: "john@example.com", role: "Admin" },
                  { name: "Sarah Chen", email: "sarah@example.com", role: "Editor" },
                  { name: "Mike Johnson", email: "mike@example.com", role: "Viewer" },
                ].map((member) => (
                  <div
                    key={member.email}
                    className="flex items-center justify-between p-3 rounded-lg"
                    style={{ backgroundColor: "var(--bg-tertiary)" }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ backgroundColor: "var(--accent-purple)" }}>
                        {member.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{member.name}</p>
                        <p className="text-xs" style={{ color: "var(--text-muted)" }}>{member.email}</p>
                      </div>
                    </div>
                    <span className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: "var(--bg-primary)", color: "var(--text-secondary)" }}>
                      {member.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === "api" && (
            <div
              className="rounded-xl p-6"
              style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
            >
              <h3 className="text-base font-semibold mb-4" style={{ color: "var(--text-primary)" }}>API Keys</h3>
              <div className="space-y-3">
                {[
                  { name: "Production Key", key: "wt_live_****************************a7f2", created: "Jan 15, 2026" },
                  { name: "Development Key", key: "wt_test_****************************3b91", created: "Feb 20, 2026" },
                ].map((apiKey) => (
                  <div
                    key={apiKey.name}
                    className="flex items-center justify-between p-4 rounded-lg"
                    style={{ backgroundColor: "var(--bg-tertiary)" }}
                  >
                    <div>
                      <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{apiKey.name}</p>
                      <p className="text-xs font-mono mt-0.5" style={{ color: "var(--text-muted)" }}>{apiKey.key}</p>
                      <p className="text-[10px] mt-1" style={{ color: "var(--text-muted)" }}>Created: {apiKey.created}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-3 py-1 rounded text-xs" style={{ backgroundColor: "var(--bg-primary)", color: "var(--text-secondary)" }}>
                        Reveal
                      </button>
                      <button className="px-3 py-1 rounded text-xs" style={{ backgroundColor: "rgba(239,68,68,0.1)", color: "var(--accent-red)" }}>
                        Revoke
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-4 px-4 py-2 rounded-lg text-sm font-medium text-white" style={{ backgroundColor: "var(--accent-blue)" }}>
                Generate New Key
              </button>
            </div>
          )}

          {activeSection === "general" && (
            <div className="space-y-6">
              <div
                className="rounded-xl p-6"
                style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
              >
                <h3 className="text-base font-semibold mb-4" style={{ color: "var(--text-primary)" }}>
                  General Settings
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-1.5" style={{ color: "var(--text-secondary)" }}>Organization Name</label>
                    <input
                      type="text"
                      defaultValue="Acme Corp"
                      className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                      style={{ backgroundColor: "var(--bg-tertiary)", border: "1px solid var(--border-color)", color: "var(--text-primary)" }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-1.5" style={{ color: "var(--text-secondary)" }}>Default Check Interval</label>
                    <select
                      className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                      style={{ backgroundColor: "var(--bg-tertiary)", border: "1px solid var(--border-color)", color: "var(--text-primary)" }}
                    >
                      <option>15 seconds</option>
                      <option>30 seconds</option>
                      <option selected>60 seconds</option>
                      <option>5 minutes</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm mb-1.5" style={{ color: "var(--text-secondary)" }}>Timezone</label>
                    <select
                      className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                      style={{ backgroundColor: "var(--bg-tertiary)", border: "1px solid var(--border-color)", color: "var(--text-primary)" }}
                    >
                      <option>UTC</option>
                      <option selected>US/Eastern</option>
                      <option>US/Pacific</option>
                      <option>Europe/London</option>
                    </select>
                  </div>
                </div>
              </div>
              <button
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium text-white"
                style={{ backgroundColor: "var(--accent-blue)" }}
              >
                <Save className="w-4 h-4" /> Save Settings
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
