import type { GalleryItem } from "@/components/gallery/gallery";
import { categories, type Photo } from "@/lib/catalog";
import { media } from "@/lib/media";

/**
 * Server-side: turns catalogue photos into what the (client) gallery needs.
 * Long lists keep only the dominant colour as placeholder: the blurred
 * previews are ~1 KB each and would bloat a 43-photo page for little gain.
 */
export function galleryItems(list: Photo[], { blurredPlaceholders = list.length <= 16 } = {}): GalleryItem[] {
  return list.map((p) => {
    const src = media(p.key);
    return {
      key: p.key,
      code: p.code,
      title: p.title,
      alt: p.alt,
      caption: p.caption,
      category: p.category,
      categoryName: categories.find((c) => c.slug === p.category)?.name ?? "",
      src: blurredPlaceholders ? src : { ...src, placeholder: "" },
      focus: p.focus,
    };
  });
}

export const galleryFilters = categories.map((c) => ({ id: c.slug, label: c.name }));
