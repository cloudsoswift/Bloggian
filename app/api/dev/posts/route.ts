import { NextResponse } from "next/server";
import { getAllPosts, savePost, getPostBySlug } from "@/lib/content/posts";
import { isDevMode } from "@/lib/mode";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isDevMode()) {
    return NextResponse.json([]);
  }

  const posts = getAllPosts(true);
  return NextResponse.json(posts);
}

export async function POST(request: Request) {
  if (!isDevMode()) {
    return new Response("Not Found", { status: 404 });
  }

  try {
    const body = await request.json();
    
    // Check if a post with this slug already exists to prevent accidental overwrites
    const existingPost = getPostBySlug(body.slug, true);
    if (existingPost) {
      return NextResponse.json({ error: "A post with this slug already exists. Please choose a different slug." }, { status: 400 });
    }

    savePost(body);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error saving post:", error);
    return NextResponse.json({ error: "Failed to save post" }, { status: 500 });
  }
}
