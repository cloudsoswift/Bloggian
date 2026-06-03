import { notFound } from "next/navigation";
import { getPublishedPosts, getPostBySlug } from "@/lib/content/posts";
import { MarkdownRenderer } from "@/components/blog/MarkdownRenderer";

interface PostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const posts = getPublishedPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.description,
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post || post.draft) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto py-8">
      <header className="mb-8 space-y-4 text-center">
        <div className="text-sm text-muted-foreground">{post.date}</div>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          {post.title}
        </h1>
        <p className="text-xl text-muted-foreground">{post.description}</p>
        <div className="flex justify-center gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-muted px-2 py-1 rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>
      </header>

      {post.cover && (
        <div className="mb-12 aspect-video overflow-hidden rounded-xl bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.cover}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <MarkdownRenderer content={post.content} />
    </article>
  );
}
