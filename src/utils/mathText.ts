import type { Lang } from "./i18n";

/**
 * Normalize a LaTeX expression before passing to KaTeX:
 * - Convert \lim_{...} to \lim\limits_{...}
 * - Convert decimal separators based on language:
 *   Vietnamese: {.} -> {,}
 *   English: {,} -> {.}
 */
export function normalizeTexForLang(tex: string, lang: Lang): string {
  let out = tex.replace(/\\lim_\{/g, "\\lim\\limits_{");
  if (lang === "vi") {
    out = out.replace(/\{\.\}/g, "{,}");
    // Also convert bare digit-dot-digit inside math if any appear
    out = out.replace(/(\d)\.(\d)/g, "$1{,}$2");
  } else {
    out = out.replace(/\{,\}/g, "{.}");
  }
  return out;
}

/**
 * Format a numeric value for display inside UI readouts using Vietnamese comma or English dot.
 */
export function formatDecimal(val: number, decimals: number, lang: Lang): string {
  const fixed = val.toFixed(decimals);
  return lang === "vi" ? fixed.replace(".", ",") : fixed;
}

/**
 * Strip parenthetical plural notes such as " (plural: foci)" before speaking or matching.
 */
export function stripPluralNote(term: string): string {
  return term.replace(/\s*\(plural:[^)]*\)/gi, "").trim();
}

const DIGIT_WORDS: Record<string, string> = {
  "0": "zero",
  "1": "one",
  "2": "two",
  "3": "three",
  "4": "four",
  "5": "five",
  "6": "six",
  "7": "seven",
  "8": "eight",
  "9": "nine",
};

function readDigits(s: string): string {
  return s
    .split("")
    .map((ch) => DIGIT_WORDS[ch] ?? ch)
    .join(" ");
}

/**
 * Convert a LaTeX formula string into natural spoken English.
 */
export function latexToEnglishSpeech(latex: string): string {
  let s = latex;
  s = s.replace(/\{\.\}/g, ".").replace(/\{,\}/g, ".");
  s = s.replace(/\\left|\\right/g, "");
  // Fractions: \dfrac{a}{b}, \frac{a}{b}, \frac12
  for (let i = 0; i < 4; i++) {
    s = s.replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, " $1 over $2 ");
  }
  s = s.replace(/\\d?frac([0-9a-zA-Z])([0-9a-zA-Z])/g, " $1 over $2 ");
  // Square roots
  s = s.replace(/\\sqrt\{([^{}]+)\}/g, " square root of $1 ");
  s = s.replace(/\\sqrt([0-9a-zA-Z])/g, " square root of $1 ");
  // Specific common subscripts from the lesson
  s = s.replace(/([A-Za-z])_\{?(\d+)\}?/g, (_m, letter: string, digits: string) => {
    return `${letter} ${readDigits(digits)}`;
  });
  s = s.replace(/\\Delta_\{?(\d+)\}?/g, (_m, digits: string) => `delta ${readDigits(digits)}`);
  s = s.replace(/\\Delta/g, "delta");
  // Powers
  s = s.replace(/\^2\b/g, " squared ");
  s = s.replace(/\^\{2\}/g, " squared ");
  s = s.replace(/\^3\b/g, " cubed ");
  s = s.replace(/\^\{3\}/g, " cubed ");
  s = s.replace(/\^\{([^{}]+)\}/g, " to the power of $1 ");
  s = s.replace(/\^(\d+)/g, " to the power of $1 ");
  // Symbols & commands
  s = s.replace(/\\pm/g, " plus or minus ");
  s = s.replace(/\\le|\\leq/g, " is less than or equal to ");
  s = s.replace(/\\ge|\\geq/g, " is greater than or equal to ");
  s = s.replace(/\\approx/g, " is approximately ");
  s = s.replace(/\\Rightarrow/g, ", therefore ");
  s = s.replace(/\\to/g, " tends to ");
  s = s.replace(/\\equiv/g, " coincides with ");
  s = s.replace(/\\cdot/g, " times ");
  s = s.replace(/\\times/g, " times ");
  s = s.replace(/\\max/g, "maximum");
  s = s.replace(/\\min/g, "minimum");
  s = s.replace(/\\lim\\limits_\{([^{}]+)\}/g, " limit as $1 ");
  s = s.replace(/\\lim_\{([^{}]+)\}/g, " limit as $1 ");
  s = s.replace(/\\;/g, " ");
  s = s.replace(/\\,/g, " ");
  s = s.replace(/\\ /g, " ");
  s = s.replace(/\{([^{}]+)\}/g, "$1");
  s = s.replace(/;/g, " , ");
  s = s.replace(/=/g, " equals ");
  s = s.replace(/\+/g, " plus ");
  s = s.replace(/−|-/g, " minus ");
  // Unicode subscripts sometimes present outside $...$
  s = s.replace(/₁/g, " one ").replace(/₂/g, " two ").replace(/₀/g, " zero ");
  // Cleanup backslashes and whitespace
  s = s.replace(/\\/g, " ");
  s = s.replace(/\s+/g, " ").trim();
  return s;
}

/**
 * Convert mixed text containing $...$ math segments into spoken English.
 */
export function mathTextToEnglishSpeech(input: string): string {
  const parts = input.split(/(\$[^$]+\$)/g);
  return parts
    .map((part) => {
      if (part.startsWith("$") && part.endsWith("$") && part.length >= 2) {
        return latexToEnglishSpeech(part.slice(1, -1));
      }
      return part
        .replace(/F₁/g, "F one")
        .replace(/F₂/g, "F two")
        .replace(/x₀/g, "x zero")
        .replace(/y₀/g, "y zero")
        .replace(/−/g, "minus ")
        .replace(/\b(\d+)\/(\d+)\b/g, "$1 over $2");
    })
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Parse a student's short answer supporting:
 * - decimal comma (0,4) or dot (0.4)
 * - fractions (31/5, -3/4)
 * - whitespace trimming and unicode minus
 */
export function parseShortAnswer(raw: string): number | null {
  const cleaned = raw.trim().replace(/\s+/g, "").replace(/−/g, "-").replace(/,/g, ".");
  if (!cleaned) return null;

  if (cleaned.includes("/")) {
    const pieces = cleaned.split("/");
    if (pieces.length !== 2) return null;
    const num = Number(pieces[0]);
    const den = Number(pieces[1]);
    if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return null;
    return num / den;
  }

  const val = Number(cleaned);
  if (!Number.isFinite(val)) return null;
  return val;
}

export const SHORT_ANSWER_TOLERANCE = 0.00005;

export function checkShortAnswer(raw: string, expected: number): { valid: boolean; correct: boolean } {
  const parsed = parseShortAnswer(raw);
  if (parsed === null) return { valid: false, correct: false };
  return { valid: true, correct: Math.abs(parsed - expected) <= SHORT_ANSWER_TOLERANCE };
}

/**
 * Normalize a spoken transcript for loose word matching against a glossary term.
 */
export function normalizeSpokenText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
