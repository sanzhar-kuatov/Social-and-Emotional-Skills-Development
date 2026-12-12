/** Shared content types. Game content lives in src/data and only uses these shapes. */

export type ThemeKey =
  | 'meadow' | 'forest' | 'kazakh' | 'professions' | 'family'
  | 'space' | 'clothing' | 'tools' | 'weather' | 'emotions';

/** Something the child can drag (a card in the tray). */
export interface Piece {
  id: string;
  label: string;
  img?: string;
  emoji?: string;
  /** id of the target this piece belongs to */
  target: string;
}

/** A place a piece can be dropped on. */
export interface Target {
  id: string;
  label: string;
  img?: string;
  emoji?: string;
  /** extra text shown under the label (e.g. a short explanation after matching) */
  caption?: string;
  /** background picture for baskets */
  bg?: string;
}

export type BoardLayout = 'grid' | 'baskets' | 'ring' | 'row';
export type TargetStyle = 'silhouette' | 'card' | 'label' | 'slot' | 'basket' | 'scene';

export interface BoardActivity {
  kind: 'board';
  id: string;
  title: string;
  instruction: string;
  layout: BoardLayout;
  targetStyle: TargetStyle;
  targets: Target[];
  pieces: Piece[];
  /** grid columns (grid layout) */
  columns?: number;
  /** picture in the middle of a ring layout */
  center?: { img?: string; label?: string };
  /** how many pieces are offered at once */
  traySize?: number;
  trayPosition?: 'bottom' | 'right';
  /** keep the target order instead of shuffling (e.g. numbered slots) */
  fixedTargets?: boolean;
  /** show piece labels in the tray (off for silhouette games so the name is revealed on match) */
  showPieceLabels?: boolean;
}

export interface QuizOption {
  id: string;
  label?: string;
  img?: string;
  emoji?: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  /** spoken form of the prompt, when it should differ from the text shown */
  say?: string;
  promptImg?: string;
  promptEmoji?: string;
  options: QuizOption[];
  answer: string;
  /** shown after the right answer: a short explanation */
  note?: string;
}

export interface QuizActivity {
  kind: 'quiz';
  id: string;
  title: string;
  instruction: string;
  questions: QuizQuestion[];
  /** ask only this many (random) questions per play */
  count?: number;
  optionStyle: 'image' | 'text' | 'imageText';
  /** keep option order (e.g. "Жанды / Жансыз") */
  fixedOptions?: boolean;
  /** show the answer plus (optionsCount - 1) random other options, so every replay differs */
  optionsCount?: number;
}

export type Activity = BoardActivity | QuizActivity;

export interface ModuleDef {
  id: string;
  number: number;
  title: string;
  english: string;
  /** learning objective, shown in the teacher section */
  objective: string;
  /** what the PDF page(s) the module comes from */
  source: string;
  cover: string;
  theme: ThemeKey;
  color: string;
  activities: Activity[];
  /** warm messages shown on the completion screen */
  tips?: string[];
}
