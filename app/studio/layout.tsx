import { ensureDevMode } from "@/lib/mode";
import Link from "next/link";

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  ensureDevMode();

  return (
    <div className="flex min-h-screen bg-muted/30">
      <aside className="w-64 border-r bg-background flex flex-col">
        <div className="p-6 border-b">
          <Link href="/studio" className="text-xl font-bold">
            Studio
          </Link>
        </div>
        <nav className="flex-grow p-4 space-y-2">
          <Link
            href="/studio"
            className="block px-4 py-2 hover:bg-muted rounded-md"
          >
            Posts
          </Link>
          <Link
            href="/studio/site"
            className="block px-4 py-2 hover:bg-muted rounded-md"
          >
            Site Config
          </Link>
        </nav>
        <div className="p-4 border-t">
          <Link
            href="/"
            className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground"
          >
            &larr; Back to Blog
          </Link>
        </div>
      </aside>
      <main className="flex-grow p-8 overflow-auto">{children}</main>
    </div>
  );
}
