import { shareCard } from "@/lib/share-card";
import { getAllTags, getPostsByTagSlug } from "@/lib/blog";

export const alt = "Blog tag";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllTags().map((t) => ({ slug: t.slug }));
}

export default async function TagOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = getPostsByTagSlug(slug);
  const tag = result?.tag ?? slug;
  const count = result?.posts.length ?? 0;

  return shareCard(`#${tag}`, "Blog topic", `${count} ${count === 1 ? "post" : "posts"}`);
}
