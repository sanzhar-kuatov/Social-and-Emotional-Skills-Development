/** Resolves local illustration paths, e.g. img('nature/fox'). All images are bundled; no URLs. */
const files = import.meta.glob('./assets/img/**/*.{webp,png,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const byKey: Record<string, string> = {};
for (const [path, url] of Object.entries(files)) {
  const key = path.replace('./assets/img/', '').replace(/\.(webp|png|svg)$/, '');
  byKey[key] = url;
}

export function img(key: string): string {
  const url = byKey[key];
  if (!url) throw new Error(`Image not found: ${key}`);
  return url;
}

export const allImageKeys = () => Object.keys(byKey);
