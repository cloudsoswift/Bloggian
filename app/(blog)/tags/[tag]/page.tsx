import Link from "next/link";
import { getAllTags, getPostsByTag } from "@/lib/content/posts";

interface TagPageProps {
  params: Promise<{
    tag: string;
  }>;
}

export async function generateStaticParams() {
  const tags = getAllTags();
  return tags.map((tag) => ({
    tag: encodeURIComponent(tag),
  }));
}

export async function generateMetadata({ params }: TagPageProps) {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);
  return {
    title: `Posts tagged with #${decodedTag}`,
    description: `Browse all posts tagged with #${decodedTag}`,
  };
}

export default async function TagPage({ params }: TagPageProps) {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);
  const posts = getPostsByTag(decodedTag);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-end justify-between">
        <h1 className="text-4xl font-bold italic">#{decodedTag}</h1>
        <p className="text-muted-foreground">{posts.length} posts</p>
      </div>
      <div className="divide-y">
        {posts.map((post) => (
          <article key={post.slug} className="py-8 first:pt-0">
            <Link href={`/blog/${post.slug}`} className="group space-y-2 block">
              <div className="text-sm text-muted-foreground">{post.date}</div>
              <h2 className="text-2xl font-bold group-hover:underline">
                {post.title}
              </h2>
              <p className="text-muted-foreground">{post.description}</p>
            </Link>
          </article>
        ))}
      </div>
      <div className="pt-8">
        <Link href="/tags" className="text-primary hover:underline">
          &larr; All Tags
        </Link>
      </div>
    </div>
  );
}
