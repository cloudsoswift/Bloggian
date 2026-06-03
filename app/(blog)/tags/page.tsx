import Link from "next/link";
import { getAllTags, getPostsByTag } from "@/lib/content/posts";

export const metadata = {
  title: "Tags",
  description: "모든 태그 목록입니다.",
};

export default function TagsPage() {
  const tags = getAllTags();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-4xl font-bold">Tags</h1>
      <div className="flex flex-wrap gap-4">
        {tags.map((tag) => {
          const count = getPostsByTag(tag).length;
          return (
            <Link
              key={tag}
              href={`/tags/${tag}`}
              className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg flex items-center gap-2 transition-colors"
            >
              <span className="font-medium">#{tag}</span>
              <span className="text-xs bg-background px-2 py-0.5 rounded-full border">
                {count}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
