/** Turns an SVG string into a data URI usable as <img src>. */
export function svgUri(svg: string): string {
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
