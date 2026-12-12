import type { BoardActivity, Piece, QuizQuestion, Target } from '../types';

/**
 * What the voice says in each situation. Used both by the games and by the clip generator
 * (src/audio/phrases.ts), so every spoken sentence has a recorded clip.
 */

/** Said when a child taps a target before choosing a card. Null = say nothing (would give the answer away). */
export function targetLine(a: BoardActivity, t: Target, matched: boolean): string | null {
  switch (a.targetStyle) {
    case 'silhouette':
    case 'slot':
      return matched ? t.label : null;
    case 'label':
      return t.caption ? `${t.label}, ${t.caption}` : t.label;
    default:
      return t.label;
  }
}

/** Said after a correct match, following the praise. */
export function matchLine(a: BoardActivity, t: Target, p: Piece): string {
  if (a.targetStyle === 'silhouette' && t.caption) return `${t.label}. ${t.caption}`;
  if (a.targetStyle === 'basket') return p.label;
  if (a.targetStyle === 'scene') return p.label;
  return t.label === p.label ? t.label : p.label;
}

/** The spoken form of a quiz question. */
export const questionLine = (q: QuizQuestion) => q.say ?? q.prompt;
