import { shareCard } from "@/lib/share-card";

export const alt = "Elroy Kimbi’s blog";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function BlogImage() {
  return shareCard("The blog", "Writing", "Engineering  /  Notes from the Grassfields");
}
