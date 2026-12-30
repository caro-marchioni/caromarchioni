export function getGalleryNavTheme(scrollY, boundary, lightSections, topTolerance = 0) {
  if (scrollY <= topTolerance) return "dark";

  const overLightSection = lightSections.some(
    section => section.top <= boundary && section.bottom > boundary
  );

  return overLightSection ? "dark" : "light";
}
