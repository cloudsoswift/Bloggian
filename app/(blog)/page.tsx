import Link from "next/link";
import { getPublishedPosts } from "@/lib/content/posts";
import { getSiteConfig } from "@/lib/content/site";

export default function Home() {
  const siteConfig = getSiteConfig();
  const latestPosts = getPublishedPosts().slice(0, 3);

  return (
    <div className="space-y-12">
      <section className="text-center space-y-4 py-12">
        <h1 className="text-5xl font-extrabold tracking-tight">
          Welcome to {siteConfig.title}
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          {siteConfig.description}
        </p>
        <div className="pt-4">
          <Link
            href="/blog"
            className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
          >
            블로그 글 읽기
          </Link>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <h2 className="text-3xl font-bold">최신 글</h2>
          <Link href="/blog" className="text-primary hover:underline font-medium">
            전체 보기 &rarr;
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block space-y-3"
            >
              {post.cover && (
                <div className="aspect-video overflow-hidden rounded-lg bg-muted">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.cover}
                    alt={post.title}
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                </div>
              )}
              <div className="space-y-1">
                <h3 className="text-xl font-bold group-hover:underline">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {post.description}
                </p>
                <div className="text-xs text-muted-foreground pt-1">
                  {post.date}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
