import { getSiteConfig } from "@/lib/content/site";

export function Footer() {
  const siteConfig = getSiteConfig();

  return (
    <footer className="border-t mt-12">
      <div className="container mx-auto px-4 py-8 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} {siteConfig.title}. All rights reserved.</p>
        <p className="mt-2">{siteConfig.description}</p>
      </div>
    </footer>
  );
}
