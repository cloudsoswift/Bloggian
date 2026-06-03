import fs from "fs";
import path from "path";
import { SiteConfigSchema, type SiteConfig } from "./schema";

const SITE_CONFIG_PATH = path.join(process.cwd(), "content/site.json");

export function getSiteConfig(): SiteConfig {
  try {
    const fileContents = fs.readFileSync(SITE_CONFIG_PATH, "utf8");
    const json = JSON.parse(fileContents);
    return SiteConfigSchema.parse(json);
  } catch (error) {
    console.error("Error reading site config:", error);
    // Fallback or throw error
    throw new Error("Failed to read site config");
  }
}

export function saveSiteConfig(config: SiteConfig) {
  const json = JSON.stringify(config, null, 2);
  fs.writeFileSync(SITE_CONFIG_PATH, json, "utf8");
}
