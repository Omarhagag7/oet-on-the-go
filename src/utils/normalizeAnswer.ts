// Normalises an answer for comparison:
//  - trims leading/trailing whitespace
//  - collapses runs of whitespace to a single space
//  - lowercases
// Spelling must otherwise be exact.
export function normalizeAnswer(value: string): string {
  return value.trim().replace(/\s+/g, ' ').toLowerCase();
}

export function isAnswerCorrect(input: string, term: string): boolean {
  return normalizeAnswer(input) === normalizeAnswer(term);
}
