export function getGalleryNavTheme(
  scrollY: number,
  boundary: number,
  lightSections: ReadonlyArray<{ top: number; bottom: number }>
): "dark" | "light";
