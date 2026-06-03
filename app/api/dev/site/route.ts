import { NextResponse } from "next/server";
import { getSiteConfig, saveSiteConfig } from "@/lib/content/site";
import { isDevMode } from "@/lib/mode";

export async function GET() {
  if (!isDevMode()) {
    return new Response("Not Found", { status: 404 });
  }

  const config = getSiteConfig();
  return NextResponse.json(config);
}

export async function PUT(request: Request) {
  if (!isDevMode()) {
    return new Response("Not Found", { status: 404 });
  }

  try {
    const body = await request.json();
    saveSiteConfig(body);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error saving site config:", error);
    return NextResponse.json({ error: "Failed to save site config" }, { status: 500 });
  }
}
