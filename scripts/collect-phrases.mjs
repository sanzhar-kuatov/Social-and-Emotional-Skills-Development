// Writes scripts/phrases.json: every sentence the app can say, with its clip key.
import { createServer } from 'vite';
import { writeFileSync } from 'node:fs';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  const mod = await server.ssrLoadModule('/src/audio/phrases.ts');
  const phrases = mod.allPhrases();
  writeFileSync(new URL('./phrases.json', import.meta.url), JSON.stringify(phrases, null, 1), 'utf8');
  console.log(`${phrases.length} phrases → scripts/phrases.json`);
} finally {
  await server.close();
}
