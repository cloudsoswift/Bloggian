import Link from "next/link";
import { getSiteConfig } from "@/lib/content/site";

export function Header() {
  const siteConfig = getSiteConfig();

  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-6 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          {siteConfig.title}
        </Link>
        <nav className="space-x-4 flex items-center">
          <Link href="/blog" className="hover:underline">
            Blog
          </Link>
          <Link href="/tags" className="hover:underline">
            Tags
          </Link>
          <Link href="/studio" className="text-sm bg-secondary px-3 py-1 rounded-md hover:bg-secondary/80">
            Studio
          </Link>
        </nav>
      </div>
    </header>
  );
}
