/**
 * Lists every sentence the app can say. `npm run audio` loads this file (through Vite),
 * then scripts/generate_audio.py records one MP3 per phrase into src/assets/audio/.
 */
import { MODULES } from '../data/modules';
import { DONE, GREETING, MODULE_DONE, PRAISE, TRY_AGAIN } from '../data/feedback';
import { matchLine, questionLine, targetLine } from './lines';
import { phraseKey } from './speech';

export function allPhrases(): { key: string; text: string }[] {
  const out = new Set<string>([...PRAISE, TRY_AGAIN, DONE, MODULE_DONE, GREETING]);
  for (const m of MODULES) {
    out.add(m.title);
    m.tips?.forEach((t) => out.add(t));
    for (const a of m.activities) {
      out.add(a.instruction);
      if (a.kind === 'board') {
        a.pieces.forEach((p) => out.add(p.label));
        for (const t of a.targets) {
          [targetLine(a, t, false), targetLine(a, t, true)].forEach((s) => s && out.add(s));
          a.pieces.filter((p) => p.target === t.id).forEach((p) => out.add(matchLine(a, t, p)));
        }
      } else {
        for (const q of a.questions) {
          out.add(questionLine(q));
          if (q.note) out.add(q.note);
          q.options.forEach((o) => o.label && out.add(o.label));
        }
      }
    }
  }
  return [...out].map((text) => ({ key: phraseKey(text), text: text.replace(/\s+/g, ' ').trim() }));
}
