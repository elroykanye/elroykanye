import { shareCard } from "@/lib/share-card";
import { siteConfig } from "@/lib/site";
import { getAllPosts, getPostBySlug, formatDate } from "@/lib/blog";

export const alt = "Blog post";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function PostOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const title = post?.title ?? siteConfig.name;
  const date = post ? formatDate(post.date) : "";

  return shareCard(title, post?.series ?? "Blog", date);
}
