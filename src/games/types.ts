import type { Activity } from '../types';

export interface GameProps<A extends Activity = Activity> {
  activity: A;
  moduleId: string;
  color: string;
  /** every attempt, for feedback and statistics */
  onAnswer: (correct: boolean) => void;
  onProgress: (done: number, total: number) => void;
  /** all tasks finished; mistakes = number of wrong attempts */
  onComplete: (mistakes: number) => void;
}
