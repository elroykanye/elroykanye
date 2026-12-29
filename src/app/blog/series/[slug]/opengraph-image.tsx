import { shareCard } from "@/lib/share-card";
import { getAllSeries, getSeriesBySlug } from "@/lib/blog";

export const alt = "Blog series";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllSeries().map((s) => ({ slug: s.slug }));
}

export default async function SeriesOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const series = getSeriesBySlug(slug);
  const name = series?.name ?? slug;
  const count = series?.posts.length ?? 0;

  return shareCard(name, "Blog series", `${count} ${count === 1 ? "part" : "parts"}`);
}
