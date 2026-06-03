import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { PostFrontmatterSchema, type Post, type PostFrontmatter } from "./schema";

const POSTS_PATH = path.join(process.cwd(), "content/posts");
const DRAFTS_PATH = path.join(process.cwd(), "content/drafts");

export function getAllPosts(includeDraftsDir = false): Post[] {
  const paths = [POSTS_PATH];
  if (includeDraftsDir) {
    paths.push(DRAFTS_PATH);
  }

  const posts: Post[] = [];

  paths.forEach((dirPath) => {
    if (!fs.existsSync(dirPath)) return;

    const files = fs.readdirSync(dirPath);
    files
      .filter((file) => file.endsWith(".md"))
      .forEach((file) => {
        const filePath = path.join(dirPath, file);
        const fileContents = fs.readFileSync(filePath, "utf8");
        const { data, content } = matter(fileContents);
        
        try {
          const frontmatter = PostFrontmatterSchema.parse(data);
          posts.push({
            ...frontmatter,
            content,
          });
        } catch (error) {
          console.error(`Error parsing frontmatter for ${file}:`, error);
        }
      });
  });

  return posts.sort((a, b) => (new Date(b.date).getTime() - new Date(a.date).getTime()));
}

export function getPublishedPosts(): Post[] {
  return getAllPosts().filter((post) => !post.draft);
}

export function getPostBySlug(slug: string, includeDrafts = false): Post | null {
  const posts = getAllPosts(includeDrafts);
  return posts.find((post) => post.slug === slug) || null;
}

export function getAllTags(): string[] {
  const posts = getPublishedPosts();
  const tags = new Set<string>();
  posts.forEach((post) => {
    post.tags.forEach((tag) => tags.add(tag));
  });
  return Array.from(tags).sort();
}

export function getPostsByTag(tag: string): Post[] {
  return getPublishedPosts().filter((post) => post.tags.includes(tag));
}

export function savePost(post: Post) {
  const { content, ...frontmatter } = post;
  const fileContent = matter.stringify(content, frontmatter);
  const fileName = `${post.slug}.md`;
  const filePath = path.join(post.draft ? DRAFTS_PATH : POSTS_PATH, fileName);

  // If moving from drafts to posts or vice versa, delete the old file
  const oldPathInPosts = path.join(POSTS_PATH, fileName);
  const oldPathInDrafts = path.join(DRAFTS_PATH, fileName);

  if (post.draft && fs.existsSync(oldPathInPosts)) {
    fs.unlinkSync(oldPathInPosts);
  } else if (!post.draft && fs.existsSync(oldPathInDrafts)) {
    fs.unlinkSync(oldPathInDrafts);
  }

  if (!fs.existsSync(path.dirname(filePath))) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
  }

  fs.writeFileSync(filePath, fileContent, "utf8");
}

export function deletePost(slug: string) {
  const fileName = `${slug}.md`;
  const paths = [path.join(POSTS_PATH, fileName), path.join(DRAFTS_PATH, fileName)];

  paths.forEach((p) => {
    if (fs.existsSync(p)) {
      fs.unlinkSync(p);
    }
  });
}
