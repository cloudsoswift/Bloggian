"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { type Post } from "@/lib/content/schema";

export default function StudioPostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dev/posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      });
  }, []);

  const handleDelete = async (slug: string) => {
    if (!confirm("Are you sure you want to delete this post?")) return;

    const res = await fetch(`/api/dev/posts/${slug}`, {
      method: "DELETE",
    });

    if (res.ok) {
      setPosts(posts.filter((p) => p.slug !== slug));
    } else {
      alert("Failed to delete post");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Posts</h1>
        <Link
          href="/studio/posts/new"
          className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium"
        >
          New Post
        </Link>
      </div>

      <div className="bg-background rounded-lg border overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-muted/50 border-b">
              <th className="p-4 font-semibold">Title</th>
              <th className="p-4 font-semibold">Date</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.slug} className="border-b last:border-0 hover:bg-muted/30">
                <td className="p-4">
                  <div className="font-medium">{post.title}</div>
                  <div className="text-sm text-muted-foreground">{post.slug}</div>
                </td>
                <td className="p-4 text-sm">{post.date}</td>
                <td className="p-4">
                  {post.draft ? (
                    <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                      Draft
                    </span>
                  ) : (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                      Published
                    </span>
                  )}
                </td>
                <td className="p-4 text-right space-x-2">
                  <Link
                    href={`/studio/posts/${post.slug}`}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(post.slug)}
                    className="text-sm text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
