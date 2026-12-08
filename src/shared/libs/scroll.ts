export function toScrollPercentage(
  scrolled: number,
  pageHeight: number,
  viewportHeight: number,
) {
  const scrollable = pageHeight - viewportHeight;
  return scrollable > 0 ? (scrolled / scrollable) * 100 : 0;
}
