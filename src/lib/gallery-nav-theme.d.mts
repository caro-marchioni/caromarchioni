export function getGalleryNavTheme(
  scrollY: number,
  boundary: number,
  lightSections: ReadonlyArray<{ top: number; bottom: number }>,
  topTolerance?: number
): "dark" | "light";
