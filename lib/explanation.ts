// Admin-panel bugs left some explanations empty or as the literal word
// "undefined" (sometimes with trailing punctuation: "undefined.", "undefined ."),
// so treat those as having no explanation.
const UNDEFINED_ONLY = /^\s*undefined\s*[.!?,;:]*\s*$/i;

export const getExplanation = (value: unknown): string | null => {
  if (typeof value !== "string") return null;
  const text = value.trim();
  if (!text || UNDEFINED_ONLY.test(text)) return null;
  return text;
};
