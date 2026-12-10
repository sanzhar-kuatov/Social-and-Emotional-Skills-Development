/** 3 stars with no mistakes, 2 stars with up to 3 mistakes, otherwise 1. Every finished task earns a star. */
export function starsFor(mistakes: number): 1 | 2 | 3 {
  if (mistakes === 0) return 3;
  if (mistakes <= 3) return 2;
  return 1;
}
