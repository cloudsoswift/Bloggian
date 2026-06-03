import { NextResponse } from "next/server";
import { getPostBySlug, savePost, deletePost } from "@/lib/content/posts";
import { isDevMode } from "@/lib/mode";

export const dynamic = "force-static";

export async function generateStaticParams() {
  return [];
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  if (!isDevMode()) {
    return new Response("Not Found", { status: 404 });
  }

  const { slug } = await params;
  const post = getPostBySlug(slug, true);

  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  return NextResponse.json(post);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  if (!isDevMode()) {
    return new Response("Not Found", { status: 404 });
  }

  try {
    const body = await request.json();
    // We should ensure the slug matches or handle rename if slug changes
    // For simplicity, we assume slug is consistent for now or handle as new post
    savePost(body);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error updating post:", error);
    return NextResponse.json({ error: "Failed to update post" }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  if (!isDevMode()) {
    return new Response("Not Found", { status: 404 });
  }

  const { slug } = await params;
  try {
    deletePost(slug);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting post:", error);
    return NextResponse.json({ error: "Failed to delete post" }, { status: 500 });
  }
}
