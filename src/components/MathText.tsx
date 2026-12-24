import katex from "katex";
import { useMemo } from "react";
import type { Lang } from "../utils/i18n";
import { normalizeTexForLang } from "../utils/mathText";

interface MathTextProps {
  text: string;
  lang: Lang;
  className?: string;
}

/**
 * Renders text mixed with inline $...$ LaTeX segments via KaTeX.
 * Short inline formulas are rendered directly inline without overflow-x or align-middle.
 */
export function MathText({ text, lang, className }: MathTextProps) {
  const htmlParts = useMemo(() => {
    const parts = text.split(/(\$[^$]+\$)/g);
    return parts.map((part, idx) => {
      if (part.startsWith("$") && part.endsWith("$") && part.length >= 2) {
        const rawTex = part.slice(1, -1);
        const tex = normalizeTexForLang(rawTex, lang);
        try {
          const rendered = katex.renderToString(tex, {
            throwOnError: false,
            displayMode: false,
            strict: false,
          });
          return { type: "math" as const, key: idx, content: rendered };
        } catch {
          return { type: "text" as const, key: idx, content: part };
        }
      }
      return { type: "text" as const, key: idx, content: part };
    });
  }, [text, lang]);

  return (
    <span className={className}>
      {htmlParts.map((part) =>
        part.type === "math" ? (
          <span key={part.key} dangerouslySetInnerHTML={{ __html: part.content }} />
        ) : (
          <span key={part.key}>{part.content}</span>
        )
      )}
    </span>
  );
}

interface FormulaTexProps {
  tex: string;
  lang: Lang;
  displayMode?: boolean;
  className?: string;
}

/**
 * Renders raw LaTeX (no $ delimiters), e.g., from formulas[].tex.
 * Display formulas wrap in horizontal scroll container so 360px screens never overflow.
 */
export function FormulaTex({ tex, lang, displayMode = true, className = "" }: FormulaTexProps) {
  const html = useMemo(() => {
    const normalized = normalizeTexForLang(tex, lang);
    try {
      return katex.renderToString(normalized, {
        throwOnError: false,
        displayMode,
        strict: false,
      });
    } catch {
      return normalized;
    }
  }, [tex, lang, displayMode]);

  if (!displayMode) {
    return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
  }

  return (
    <div className={`katex-display-wrap ${className}`} dangerouslySetInnerHTML={{ __html: html }} />
  );
}
