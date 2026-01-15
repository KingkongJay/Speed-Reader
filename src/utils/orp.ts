/**
 * Calculate Optimal Recognition Point (ORP) for a word
 * Returns the index of the character to highlight (typically 1/3 into the word)
 */
export function calculateORP(word: string): number {
  if (word.length <= 1) return 0;
  return Math.floor((word.length - 1) / 3);
}

/**
 * Split a word into three parts: before ORP, ORP character, and after ORP
 */
export function splitWordAtORP(word: string): {
  before: string;
  orp: string;
  after: string;
} {
  const orpIndex = calculateORP(word);
  return {
    before: word.slice(0, orpIndex),
    orp: word.charAt(orpIndex),
    after: word.slice(orpIndex + 1),
  };
}
