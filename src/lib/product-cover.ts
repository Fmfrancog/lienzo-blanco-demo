const COVER_IMAGE_OVERRIDES: Record<string, number> = {
  "playera-blanca-para-mujer-de-leon-con-lentes": 0,
};

export function getCoverImageIndex(images: readonly string[] = [], productId?: string): number {
  if (productId && productId in COVER_IMAGE_OVERRIDES) {
    const index = COVER_IMAGE_OVERRIDES[productId];
    if (index >= 0 && index < images.length) return index;
  }
  for (const number of [5, 4]) {
    const index = images.findIndex(image => new RegExp(`(?:/|[-_])0?${number}\\.[^.]+$`).test(image));
    if (index !== -1) return index;
  }
  return 0;
}
