"use client";

import { useEffect, useState } from "react";
import { type SiteConfig } from "@/lib/content/schema";

export default function StudioSitePage() {
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/dev/site")
      .then((res) => res.json())
      .then((data) => {
        setConfig(data);
        setLoading(false);
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!config) return;

    setSaving(true);
    const res = await fetch("/api/dev/site", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(config),
    });

    if (res.ok) {
      alert("Site configuration saved!");
    } else {
      alert("Failed to save site configuration");
    }
    setSaving(false);
  };

  if (loading) return <div>Loading...</div>;
  if (!config) return <div>Error loading config</div>;

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-3xl font-bold">Site Configuration</h1>

      <form onSubmit={handleSubmit} className="space-y-4 bg-background p-6 rounded-lg border">
        <div className="space-y-2">
          <label className="text-sm font-medium">Title</label>
          <input
            type="text"
            value={config.title}
            onChange={(e) => setConfig({ ...config, title: e.target.value })}
            className="w-full p-2 border rounded-md"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Description</label>
          <textarea
            value={config.description}
            onChange={(e) => setConfig({ ...config, description: e.target.value })}
            className="w-full p-2 border rounded-md"
            rows={3}
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Base URL</label>
          <input
            type="url"
            value={config.baseUrl}
            onChange={(e) => setConfig({ ...config, baseUrl: e.target.value })}
            className="w-full p-2 border rounded-md"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4 border-t pt-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Language</label>
            <input
              type="text"
              value={config.language}
              onChange={(e) => setConfig({ ...config, language: e.target.value })}
              className="w-full p-2 border rounded-md"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Accent Color</label>
            <div className="flex gap-2">
              <input
                type="color"
                value={config.theme.accentColor}
                onChange={(e) => setConfig({ 
                  ...config, 
                  theme: { ...config.theme, accentColor: e.target.value } 
                })}
                className="p-1 h-10 w-10 border rounded-md"
              />
              <input
                type="text"
                value={config.theme.accentColor}
                onChange={(e) => setConfig({ 
                  ...config, 
                  theme: { ...config.theme, accentColor: e.target.value } 
                })}
                className="flex-grow p-2 border rounded-md"
              />
            </div>
          </div>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={saving}
            className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Configuration"}
          </button>
        </div>
      </form>
    </div>
  );
}
