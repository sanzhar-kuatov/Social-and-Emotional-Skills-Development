import type { QuizQuestion } from '../types';

export interface Entry {
  id: string;
  label: string;
  img: string;
  /** accusative form for "… тап" prompts, e.g. "Торсықты" */
  acc?: string;
  note?: string;
}

/** "Find X" questions: prompt names an entry, options are pictures of all entries. */
export function findQuestions(entries: Entry[], prompt: (e: Entry) => string, withLabels = false): QuizQuestion[] {
  return entries.map((e) => ({
    id: e.id,
    prompt: prompt(e),
    answer: e.id,
    note: e.note,
    options: entries.map((o) => ({ id: o.id, img: o.img, label: withLabels ? o.label : undefined })),
  }));
}

/** "Who/what is this?" questions: prompt shows a picture, options are names. */
export function nameQuestions(entries: Entry[], prompt: string): QuizQuestion[] {
  return entries.map((e) => ({
    id: e.id,
    prompt,
    promptImg: e.img,
    answer: e.id,
    note: e.note,
    options: entries.map((o) => ({ id: o.id, label: o.label })),
  }));
}
