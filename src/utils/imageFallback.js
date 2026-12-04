export const FALLBACK_BAG_IMAGE =
  "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&auto=format&fit=crop&q=80";

/**
 * Swap broken remote product/category images to the verified fallback image once.
 */
export function handleImageError(e) {
  e.currentTarget.onerror = null;
  e.currentTarget.src = FALLBACK_BAG_IMAGE;
}
