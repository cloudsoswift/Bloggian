"use client";

import { useEffect, useState } from "react";
import { PostEditor } from "@/components/studio/PostEditor";
import { type Post } from "@/lib/content/schema";

export function PostEditorClient({ slug }: { slug: string }) {
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/dev/posts/${slug}`)
      .then((res) => res.json())
      .then((data) => {
        setPost(data);
        setLoading(false);
      });
  }, [slug]);

  if (loading) return <div>Loading post...</div>;
  if (post && 'error' in post) return <div>Error: {(post as any).error}</div>;
  if (!post) return <div>Post not found</div>;

  return <PostEditor initialPost={post} />;
}
