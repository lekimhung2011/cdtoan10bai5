import { CheckCircle2, Circle, Eye, EyeOff, Lightbulb, RotateCcw } from "lucide-react";
import { useState } from "react";
import { meta, textbook } from "../data/lessonData";
import { useSpeechSynthesis } from "../hooks/useSpeech";
import type { Lang } from "../utils/i18n";
import { blockKindMeta, uiText } from "../utils/i18n";
import { mathTextToEnglishSpeech } from "../utils/mathText";
import { FigureSwitch } from "./figures/FigureSwitch";
import { MathText } from "./MathText";
import { SpeakButton } from "./SpeakButton";

interface TextbookTabProps {
  lang: Lang;
  understoodIds: string[];
  onToggleUnderstood: (id: string) => void;
  onResetProgress: () => void;
}

export function TextbookTab({ lang, understoodIds, onToggleUnderstood, onResetProgress }: TextbookTabProps) {
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});
  const { speak, speakingId, ttsError } = useSpeechSynthesis();

  const totalBlocks = textbook.reduce((sum, sec) => sum + sec.blocks.length, 0);
  const doneCount = understoodIds.length;
  const pct = totalBlocks > 0 ? Math.round((doneCount / totalBlocks) * 100) : 0;

  const toggleHint = (id: string) => setOpenHints((prev) => ({ ...prev, [id]: !prev[id] }));
  const toggleSolution = (id: string) => setOpenSolutions((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="space-y-6">
      {/* Lesson Header & Progress */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 space-y-4">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-slate-500">
            {meta.topic[lang]} <span aria-hidden="true">·</span> {uiText.pages[lang]} {meta.pages}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900" style={{ textWrap: "balance" }}>
            {meta.title[lang]}
          </h1>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-xs font-semibold text-slate-700">{uiText.goalsTitle[lang]}</h2>
          <ul className="space-y-1 text-sm text-slate-600 list-disc pl-5">
            {meta.goals.map((g, i) => (
              <li key={i}>{g[lang]}</li>
            ))}
          </ul>
        </div>

        {/* Study progress bar */}
        <div className="pt-2 border-t border-slate-100 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-slate-700">
              {uiText.textbook.progress[lang]}:{" "}
              <strong className="font-mono tabular-nums text-[#0369A1]">
                {doneCount}/{totalBlocks}
              </strong>{" "}
              ({pct}%)
            </span>
            {doneCount > 0 && (
              <button
                type="button"
                onClick={onResetProgress}
                className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{uiText.textbook.resetProgress[lang]}</span>
              </button>
            )}
          </div>
          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#0369A1] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Section jump navigation */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {textbook.map((sec) => (
            <a
              key={sec.id}
              href={`#sec-${sec.id}`}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 hover:bg-[#E0F2FE] hover:text-[#0369A1] transition-colors whitespace-nowrap"
            >
              {sec.title[lang]}
            </a>
          ))}
        </div>
      </section>

      {lang === "en" && ttsError === "NO_TTS" && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
          {uiText.glossary.noTts[lang]}
        </div>
      )}

      {/* Textbook Sections */}
      <div className="space-y-8">
        {textbook.map((section) => (
          <section key={section.id} id={`sec-${section.id}`} className="scroll-mt-16 space-y-4">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 border-b border-slate-200 pb-2">
              {section.title[lang]}
            </h2>

            <div className="space-y-4">
              {section.blocks.map((block) => {
                const style = blockKindMeta[block.kind] ?? blockKindMeta.note;
                const isDone = understoodIds.includes(block.id);
                const hintOpen = !!openHints[block.id];
                const solOpen = !!openSolutions[block.id];

                return (
                  <article
                    key={block.id}
                    className={`rounded-2xl border overflow-hidden transition-colors ${style.bg} ${style.border}`}
                  >
                    {/* Block header */}
                    <div
                      className={`px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 ${style.headerBg} ${style.border}`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <h3 className={`text-sm font-bold ${style.badgeText}`}>{block.label[lang]}</h3>
                        <span aria-hidden="true" className="text-slate-400 text-xs">
                          ·
                        </span>
                        <span className="text-xs font-medium text-slate-600 whitespace-nowrap font-mono tabular-nums">
                          {uiText.textbook.pageShort[lang]} {block.page}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {lang === "en" && (
                          <SpeakButton
                            compact
                            label={uiText.glossary.listenPrompt.en}
                            isSpeaking={speakingId === `blk-${block.id}`}
                            onClick={() =>
                              speak(
                                `${block.label.en}. ${mathTextToEnglishSpeech(block.content.en)}`,
                                `blk-${block.id}`
                              )
                            }
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => onToggleUnderstood(block.id)}
                          aria-pressed={isDone}
                          className={`inline-flex items-center gap-1.5 min-h-[34px] px-2.5 py-1 rounded-lg border text-xs font-medium whitespace-nowrap transition-colors ${
                            isDone
                              ? "bg-[#047857] border-[#047857] text-white"
                              : "bg-white/90 border-slate-200 text-slate-700 hover:bg-white"
                          }`}
                        >
                          {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                          <span>{isDone ? uiText.textbook.understood[lang] : uiText.textbook.markUnderstood[lang]}</span>
                        </button>
                      </div>
                    </div>

                    {/* Block body */}
                    <div className="p-4 space-y-4">
                      <div className="text-[15px] leading-relaxed text-slate-800">
                        <MathText text={block.content[lang]} lang={lang} />
                      </div>

                      {/* Embedded Interactive SVG Figure */}
                      {block.figure && (
                        <div className="pt-1">
                          <FigureSwitch figure={block.figure} lang={lang} compact />
                        </div>
                      )}

                      {/* Hint & Solution controls (hidden by default) */}
                      {(block.hint || block.solution) && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {block.hint && (
                            <button
                              type="button"
                              onClick={() => toggleHint(block.id)}
                              className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                                hintOpen
                                  ? "bg-amber-600 border-amber-600 text-white"
                                  : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                              }`}
                            >
                              <Lightbulb className="w-3.5 h-3.5" />
                              <span>{hintOpen ? uiText.textbook.hideHint[lang] : uiText.textbook.showHint[lang]}</span>
                            </button>
                          )}
                          {block.solution && (
                            <button
                              type="button"
                              onClick={() => toggleSolution(block.id)}
                              className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                                solOpen
                                  ? "bg-[#0369A1] border-[#0369A1] text-white"
                                  : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                              }`}
                            >
                              {solOpen ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                              <span>
                                {solOpen ? uiText.textbook.hideSolution[lang] : uiText.textbook.showSolution[lang]}
                              </span>
                            </button>
                          )}
                        </div>
                      )}

                      {block.hint && hintOpen && (
                        <div className="rounded-xl border border-amber-200 bg-white/95 px-3.5 py-2.5 text-sm text-slate-700">
                          <span className="font-semibold text-amber-800 mr-1.5">{uiText.textbook.showHint[lang]}:</span>
                          <MathText text={block.hint[lang]} lang={lang} />
                        </div>
                      )}

                      {block.solution && solOpen && (
                        <div className="rounded-xl border border-sky-200 bg-white/95 px-3.5 py-3 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#0369A1]">
                              {lang === "vi" ? "Lời giải" : "Solution"}
                            </span>
                            {lang === "en" && (
                              <SpeakButton
                                compact
                                label={uiText.glossary.listenSolution.en}
                                isSpeaking={speakingId === `sol-${block.id}`}
                                onClick={() => speak(mathTextToEnglishSpeech(block.solution!.en), `sol-${block.id}`)}
                              />
                            )}
                          </div>
                          <div className="text-sm leading-relaxed text-slate-800">
                            <MathText text={block.solution[lang]} lang={lang} />
                          </div>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
