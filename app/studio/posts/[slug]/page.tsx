import { PostEditorClient } from "./PostEditorClient";

export async function generateStaticParams() {
  return [];
}

interface EditPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function EditPostPage({ params }: EditPostPageProps) {
  const { slug } = await params;
  return <PostEditorClient slug={slug} />;
}
