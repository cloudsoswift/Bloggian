import { z } from "zod";

export const SiteConfigSchema = z.object({
  title: z.string(),
  description: z.string(),
  baseUrl: z.string().url(),
  language: z.string().default("ko"),
  theme: z.object({
    accentColor: z.string(),
    headingFont: z.string().default("default"),
    codeTheme: z.string().default("github-dark"),
  }),
});

export type SiteConfig = z.infer<typeof SiteConfigSchema>;

export const PostFrontmatterSchema = z.object({
  title: z.string(),
  slug: z.string(),
  description: z.string(),
  date: z.string(),
  updatedAt: z.string().optional(),
  tags: z.array(z.string()).default([]),
  author: z.string().default("Anonymous"),
  draft: z.boolean().default(false),
  cover: z.string().optional(),
});

export type PostFrontmatter = z.infer<typeof PostFrontmatterSchema>;

export interface Post extends PostFrontmatter {
  content: string;
}
