"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { type Post } from "@/lib/content/schema";

const Editor = dynamic(() => import("./MDXEditor"), {
  ssr: false,
});

interface PostEditorProps {
  initialPost?: Post;
  isNew?: boolean;
}

export function PostEditor({ initialPost, isNew = false }: PostEditorProps) {
  const router = useRouter();
  const [post, setPost] = useState<Post>(
    initialPost || {
      title: "",
      slug: "",
      description: "",
      date: new Date().toISOString().split("T")[0],
      tags: [],
      author: "magic",
      draft: true,
      content: "",
    }
  );
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const url = isNew ? "/api/dev/posts" : `/api/dev/posts/${post.slug}`;
    const method = isNew ? "POST" : "PUT";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(post),
    });

    if (res.ok) {
      router.push("/studio");
      router.refresh();
    } else {
      const data = await res.json().catch(() => null);
      alert(data?.error || "Failed to save post");
    }
    setSaving(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">
          {isNew ? "Create New Post" : `Edit: ${post.title}`}
        </h1>
        <div className="space-x-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-4 py-2 border rounded-md hover:bg-muted"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Post"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Title</label>
            <input
              type="text"
              value={post.title}
              onChange={(e) => setPost({ ...post, title: e.target.value })}
              className="w-full p-2 border rounded-md text-xl font-bold"
              placeholder="Post Title"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Content</label>
            <Editor
              markdown={post.content}
              onChange={(content) => setPost({ ...post, content })}
            />
          </div>
        </div>

        <div className="space-y-6 bg-background p-6 rounded-lg border h-fit">
          <div className="space-y-2">
            <label className="text-sm font-medium">Slug</label>
            <input
              type="text"
              value={post.slug}
              onChange={(e) => setPost({ ...post, slug: e.target.value })}
              className="w-full p-2 border rounded-md"
              placeholder="hello-world"
              required
              disabled={!isNew}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <textarea
              value={post.description}
              onChange={(e) => setPost({ ...post, description: e.target.value })}
              className="w-full p-2 border rounded-md"
              rows={3}
              placeholder="Brief summary..."
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Date</label>
            <input
              type="date"
              value={post.date}
              onChange={(e) => setPost({ ...post, date: e.target.value })}
              className="w-full p-2 border rounded-md"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Tags (comma separated)</label>
            <input
              type="text"
              value={post.tags?.join(", ") || ""}
              onChange={(e) =>
                setPost({
                  ...post,
                  tags: e.target.value.split(",").map((t) => t.trim()).filter(Boolean),
                })
              }
              className="w-full p-2 border rounded-md"
              placeholder="nextjs, markdown"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="draft"
              checked={post.draft}
              onChange={(e) => setPost({ ...post, draft: e.target.checked })}
              className="h-4 w-4"
            />
            <label htmlFor="draft" className="text-sm font-medium">
              Save as Draft
            </label>
          </div>
        </div>
      </div>
    </form>
  );
}
