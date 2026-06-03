import Link from "next/link";
import { getPublishedPosts } from "@/lib/content/posts";

export const metadata = {
  title: "Blog",
  description: "모든 블로그 포스트 목록입니다.",
};

export default function BlogPage() {
  const posts = getPublishedPosts();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-4xl font-bold">Blog</h1>
      <div className="divide-y">
        {posts.map((post) => (
          <article key={post.slug} className="py-8 first:pt-0">
            <Link href={`/blog/${post.slug}`} className="group space-y-2 block">
              <div className="text-sm text-muted-foreground">{post.date}</div>
              <h2 className="text-2xl font-bold group-hover:underline">
                {post.title}
              </h2>
              <p className="text-muted-foreground">{post.description}</p>
              <div className="flex gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-muted px-2 py-1 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
