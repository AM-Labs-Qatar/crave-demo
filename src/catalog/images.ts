/** Pattern tiles stand in for dishes that have no photograph. */
export function isPatternImage(src: string) {
  return src.includes("-pattern.") || src.startsWith("/brand/");
}
