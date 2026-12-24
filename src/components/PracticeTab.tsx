import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { mcq, shortAnswer, trueFalse } from "../data/lessonData";
import { useSpeechSynthesis } from "../hooks/useSpeech";
import type { Lang } from "../utils/i18n";
import { uiText } from "../utils/i18n";
import { checkShortAnswer, formatDecimal, mathTextToEnglishSpeech } from "../utils/mathText";
import { readStorage, writeStorage } from "../utils/storage";
import { MathText } from "./MathText";
import { SpeakButton } from "./SpeakButton";

type LevelFilter = "ALL" | "NB" | "TH" | "VD";
type PracticeSection = "mcq" | "tf" | "sa";

interface PracticeState {
  mcqAnswers: Record<string, number>;
  tfAnswers: Record<string, Record<number, boolean>>;
  saInputs: Record<string, string>;
  saChecked: Record<string, { valid: boolean; correct: boolean }>;
}

const STORAGE_KEY = "elip_practice_v1";

const EMPTY_STATE: PracticeState = {
  mcqAnswers: {},
  tfAnswers: {},
  saInputs: {},
  saChecked: {},
};

const OPTION_LETTERS = ["A", "B", "C", "D"];

export function PracticeTab({ lang }: { lang: Lang }) {
  const [state, setState] = useState<PracticeState>(() => readStorage<PracticeState>(STORAGE_KEY, EMPTY_STATE));
  const [level, setLevel] = useState<LevelFilter>("ALL");
  const [section, setSection] = useState<PracticeSection>("mcq");
  const [onlyWrong, setOnlyWrong] = useState(false);

  const { speak, speakingId, ttsError } = useSpeechSynthesis();

  const updateState = (updater: (prev: PracticeState) => PracticeState) => {
    setState((prev) => {
      const next = updater(prev);
      writeStorage(STORAGE_KEY, next);
      return next;
    });
  };

  // Compute global score across all items
  const stats = useMemo(() => {
    let mcqCorrect = 0;
    let mcqAnswered = 0;
    let mcqWrongCount = 0;
    for (const q of mcq) {
      if (state.mcqAnswers[q.id] !== undefined) {
        mcqAnswered++;
        if (state.mcqAnswers[q.id] === q.answer) mcqCorrect++;
        else mcqWrongCount++;
      }
    }

    let tfCorrect = 0;
    let tfAnswered = 0;
    let tfWrongCount = 0;
    for (const q of trueFalse) {
      const map = state.tfAnswers[q.id] ?? {};
      let hasWrong = false;
      q.statements.forEach((st, idx) => {
        if (map[idx] !== undefined) {
          tfAnswered++;
          if (map[idx] === st.answer) tfCorrect++;
          else hasWrong = true;
        }
      });
      if (hasWrong) tfWrongCount++;
    }

    let saCorrect = 0;
    let saAnswered = 0;
    let saWrongCount = 0;
    for (const q of shortAnswer) {
      const res = state.saChecked[q.id];
      if (res && res.valid) {
        saAnswered++;
        if (res.correct) saCorrect++;
        else saWrongCount++;
      }
    }

    const totalItems = mcq.length + trueFalse.reduce((s, q) => s + q.statements.length, 0) + shortAnswer.length;
    const totalCorrect = mcqCorrect + tfCorrect + saCorrect;
    const totalAnswered = mcqAnswered + tfAnswered + saAnswered;
    const totalWrongQuestions = mcqWrongCount + tfWrongCount + saWrongCount;

    return {
      mcqCorrect,
      mcqAnswered,
      mcqWrongCount,
      tfCorrect,
      tfAnswered,
      tfWrongCount,
      saCorrect,
      saAnswered,
      saWrongCount,
      totalItems,
      totalCorrect,
      totalAnswered,
      totalWrongQuestions,
    };
  }, [state]);

  const handleReset = () => {
    setOnlyWrong(false);
    updateState(() => EMPTY_STATE);
  };

  const handleSelectMcq = (id: string, optIdx: number) => {
    updateState((prev) => ({
      ...prev,
      mcqAnswers: { ...prev.mcqAnswers, [id]: optIdx },
    }));
  };

  const handleSelectTf = (id: string, stmtIdx: number, val: boolean) => {
    updateState((prev) => ({
      ...prev,
      tfAnswers: {
        ...prev.tfAnswers,
        [id]: { ...(prev.tfAnswers[id] ?? {}), [stmtIdx]: val },
      },
    }));
  };

  const handleSaInput = (id: string, val: string) => {
    updateState((prev) => ({
      ...prev,
      saInputs: { ...prev.saInputs, [id]: val },
    }));
  };

  const handleCheckSa = (id: string, expected: number) => {
    const raw = state.saInputs[id] ?? "";
    const result = checkShortAnswer(raw, expected);
    updateState((prev) => ({
      ...prev,
      saChecked: { ...prev.saChecked, [id]: result },
    }));
  };

  const filteredMcq = mcq.filter((q) => {
    if (level !== "ALL" && q.level !== level) return false;
    if (onlyWrong) {
      const picked = state.mcqAnswers[q.id];
      return picked !== undefined && picked !== q.answer;
    }
    return true;
  });

  const filteredTf = trueFalse.filter((q) => {
    if (level !== "ALL" && q.level !== level) return false;
    if (onlyWrong) {
      const map = state.tfAnswers[q.id] ?? {};
      return q.statements.some((st, idx) => map[idx] !== undefined && map[idx] !== st.answer);
    }
    return true;
  });

  const filteredSa = shortAnswer.filter((q) => {
    if (level !== "ALL" && q.level !== level) return false;
    if (onlyWrong) {
      const res = state.saChecked[q.id];
      return !!res && res.valid && !res.correct;
    }
    return true;
  });

  return (
    <div className="space-y-5">
      {/* Header & Score Summary */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              {uiText.practice.title[lang]}
            </h1>
            <p className="text-sm text-slate-600 mt-0.5 font-mono tabular-nums">
              {uiText.practice.score[lang]}: <strong className="text-[#0369A1]">{stats.totalCorrect}</strong> /{" "}
              {stats.totalItems}
              <span aria-hidden="true" className="mx-2 text-slate-300">
                ·
              </span>
              {lang === "vi" ? "Đã làm" : "Answered"}: {stats.totalAnswered}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setOnlyWrong((v) => !v)}
              disabled={!onlyWrong && stats.totalWrongQuestions === 0}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap disabled:opacity-45 disabled:cursor-not-allowed ${
                onlyWrong
                  ? "bg-[#DC2626] border-[#DC2626] text-white"
                  : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {onlyWrong
                ? uiText.practice.showAll[lang]
                : `${uiText.practice.reviewWrong[lang]} (${stats.totalWrongQuestions})`}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{uiText.practice.retry[lang]}</span>
            </button>
          </div>
        </div>

        {/* Section switcher */}
        <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl">
          {(["mcq", "tf", "sa"] as const).map((sec) => {
            const active = section === sec;
            const label = uiText.practice.sections[sec][lang];
            const count = sec === "mcq" ? mcq.length : sec === "tf" ? trueFalse.length : shortAnswer.length;
            return (
              <button
                key={sec}
                type="button"
                onClick={() => setSection(sec)}
                className={`min-h-[42px] px-1.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold transition-colors flex flex-col sm:flex-row items-center justify-center sm:gap-1 ${
                  active ? "bg-white text-[#0369A1] shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <span className="truncate max-w-full">{label}</span>
                <span className="font-mono text-[10px] sm:text-[11px] opacity-75">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Level filter */}
        <div className="flex flex-wrap gap-1.5">
          {(["ALL", "NB", "TH", "VD"] as const).map((lv) => {
            const active = level === lv;
            const label = lv === "ALL" ? uiText.practice.allLevels[lang] : uiText.practice.levels[lv][lang];
            return (
              <button
                key={lv}
                type="button"
                onClick={() => setLevel(lv)}
                className={`min-h-[34px] px-3 py-1 rounded-lg border text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "bg-[#0369A1] border-[#0369A1] text-white"
                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>

      {lang === "en" && ttsError === "NO_TTS" && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
          {uiText.glossary.noTts[lang]}
        </div>
      )}

      {/* SECTION 1: MCQ */}
      {section === "mcq" && (
        <div className="space-y-4">
          {filteredMcq.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              {onlyWrong ? uiText.practice.noWrong[lang] : uiText.practice.noQuestions[lang]}
            </div>
          ) : (
            filteredMcq.map((q) => {
              const picked = state.mcqAnswers[q.id];
              const answered = picked !== undefined;
              const isRight = picked === q.answer;

              return (
                <article key={q.id} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3.5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1 flex-1 min-w-0">
                      <div className="text-xs font-medium text-slate-500">
                        <span className="font-mono">{q.id.replace("mc", lang === "vi" ? "Câu " : "Item ")}</span>
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>
                        <span>{q.level}</span>
                      </div>
                      <div className="text-[15px] leading-relaxed text-slate-900 font-medium">
                        <MathText text={q.question[lang]} lang={lang} />
                      </div>
                    </div>
                    {lang === "en" && (
                      <SpeakButton
                        compact
                        label={uiText.glossary.listenPrompt.en}
                        isSpeaking={speakingId === q.id}
                        onClick={() => speak(mathTextToEnglishSpeech(q.question.en), q.id)}
                      />
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, idx) => {
                      const chosen = picked === idx;
                      const correctOpt = idx === q.answer;
                      let cls =
                        "bg-white border-slate-200 text-slate-800 hover:bg-slate-50 hover:border-slate-300";
                      if (answered) {
                        if (correctOpt) {
                          cls = "bg-[#ECFDF5] border-[#059669] text-[#065F46]";
                        } else if (chosen && !correctOpt) {
                          cls = "bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]";
                        } else {
                          cls = "bg-slate-50 border-slate-200 text-slate-500";
                        }
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSelectMcq(q.id, idx)}
                          className={`min-h-[46px] px-3.5 py-2.5 rounded-xl border text-left text-sm flex items-center gap-2.5 transition-colors ${cls}`}
                        >
                          <span className="font-mono font-bold text-xs shrink-0 w-5">{OPTION_LETTERS[idx]}.</span>
                          <span className="flex-1 min-w-0">
                            <MathText text={opt} lang={lang} />
                          </span>
                          {answered && correctOpt && <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />}
                          {answered && chosen && !correctOpt && <XCircle className="w-4 h-4 text-[#DC2626] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {answered && (
                    <div
                      className={`rounded-xl border px-3.5 py-2.5 text-sm space-y-1 ${
                        isRight
                          ? "bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]"
                          : "bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-xs">
                          {isRight ? uiText.practice.correct[lang] : uiText.practice.wrong[lang]}
                        </span>
                        {lang === "en" && (
                          <SpeakButton
                            compact
                            label={uiText.glossary.listenSolution.en}
                            isSpeaking={speakingId === `exp-${q.id}`}
                            onClick={() => speak(mathTextToEnglishSpeech(q.explain.en), `exp-${q.id}`)}
                          />
                        )}
                      </div>
                      <div className="text-slate-800">
                        <span className="font-medium mr-1">{uiText.practice.explanation[lang]}:</span>
                        <MathText text={q.explain[lang]} lang={lang} />
                      </div>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      )}

      {/* SECTION 2: TRUE / FALSE */}
      {section === "tf" && (
        <div className="space-y-4">
          {filteredTf.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              {onlyWrong ? uiText.practice.noWrong[lang] : uiText.practice.noQuestions[lang]}
            </div>
          ) : (
            filteredTf.map((q) => {
              const answers = state.tfAnswers[q.id] ?? {};
              return (
                <article key={q.id} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3.5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1 flex-1 min-w-0">
                      <div className="text-xs font-medium text-slate-500">
                        <span className="font-mono">{q.id.replace("tf", lang === "vi" ? "Câu " : "Item ")}</span>
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>
                        <span>{q.level}</span>
                      </div>
                      <div className="text-[15px] leading-relaxed text-slate-900 font-medium">
                        <MathText text={q.stem[lang]} lang={lang} />
                      </div>
                    </div>
                    {lang === "en" && (
                      <SpeakButton
                        compact
                        label={uiText.glossary.listenPrompt.en}
                        isSpeaking={speakingId === q.id}
                        onClick={() => speak(mathTextToEnglishSpeech(q.stem.en), q.id)}
                      />
                    )}
                  </div>

                  <div className="space-y-2.5">
                    {q.statements.map((st, idx) => {
                      const picked = answers[idx];
                      const answered = picked !== undefined;
                      const isRight = picked === st.answer;
                      const labelChar = ["a", "b", "c", "d"][idx];

                      return (
                        <div key={idx} className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 space-y-2">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                            <div className="text-sm text-slate-800 flex-1 min-w-0">
                              <span className="font-semibold text-slate-600 mr-1.5">{labelChar})</span>
                              <MathText text={st.text[lang]} lang={lang} />
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleSelectTf(q.id, idx, true)}
                                className={`min-h-[38px] min-w-[68px] px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                                  picked === true
                                    ? st.answer
                                      ? "bg-[#059669] border-[#059669] text-white"
                                      : "bg-[#DC2626] border-[#DC2626] text-white"
                                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                                }`}
                              >
                                {uiText.practice.trueBtn[lang]}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSelectTf(q.id, idx, false)}
                                className={`min-h-[38px] min-w-[68px] px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                                  picked === false
                                    ? !st.answer
                                      ? "bg-[#059669] border-[#059669] text-white"
                                      : "bg-[#DC2626] border-[#DC2626] text-white"
                                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                                }`}
                              >
                                {uiText.practice.falseBtn[lang]}
                              </button>
                            </div>
                          </div>

                          {answered && (
                            <div
                              className={`text-xs flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-slate-200/80 ${
                                isRight ? "text-[#065F46]" : "text-[#991B1B]"
                              }`}
                            >
                              <div>
                                <span className="font-semibold mr-1.5">
                                  {isRight ? uiText.practice.correct[lang] : uiText.practice.wrong[lang]} (
                                  {st.answer ? uiText.practice.trueBtn[lang] : uiText.practice.falseBtn[lang]})
                                </span>
                                <span className="text-slate-700">
                                  <MathText text={st.explain[lang]} lang={lang} />
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            })
          )}
        </div>
      )}

      {/* SECTION 3: SHORT ANSWER */}
      {section === "sa" && (
        <div className="space-y-4">
          <p className="text-xs text-slate-500 px-1">{uiText.practice.shortHelp[lang]}</p>

          {filteredSa.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              {onlyWrong ? uiText.practice.noWrong[lang] : uiText.practice.noQuestions[lang]}
            </div>
          ) : (
            filteredSa.map((q) => {
              const inputVal = state.saInputs[q.id] ?? "";
              const checked = state.saChecked[q.id];

              return (
                <article key={q.id} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3.5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1 flex-1 min-w-0">
                      <div className="text-xs font-medium text-slate-500">
                        <span className="font-mono">{q.id.replace("sa", lang === "vi" ? "Câu " : "Item ")}</span>
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>
                        <span>{q.level}</span>
                      </div>
                      <div className="text-[15px] leading-relaxed text-slate-900 font-medium">
                        <MathText text={q.question[lang]} lang={lang} />
                      </div>
                    </div>
                    {lang === "en" && (
                      <SpeakButton
                        compact
                        label={uiText.glossary.listenPrompt.en}
                        isSpeaking={speakingId === q.id}
                        onClick={() => speak(mathTextToEnglishSpeech(q.question.en), q.id)}
                      />
                    )}
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleCheckSa(q.id, q.answer);
                    }}
                    className="flex flex-col sm:flex-row gap-2"
                  >
                    <input
                      type="text"
                      inputMode="decimal"
                      value={inputVal}
                      onChange={(e) => handleSaInput(q.id, e.target.value)}
                      placeholder={uiText.practice.shortPlaceholder[lang]}
                      className="flex-1 min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 font-mono focus:outline-2 focus:outline-[#0369A1] focus:border-[#0369A1]"
                    />
                    <button
                      type="submit"
                      className="min-h-[42px] px-5 py-2 rounded-xl bg-[#0369A1] text-white text-sm font-semibold hover:bg-[#075985] transition-colors whitespace-nowrap"
                    >
                      {uiText.practice.check[lang]}
                    </button>
                  </form>

                  {checked && !checked.valid && (
                    <p className="text-xs text-[#B45309]">{uiText.practice.invalidNumber[lang]}</p>
                  )}

                  {checked && checked.valid && (
                    <div
                      className={`rounded-xl border px-3.5 py-2.5 text-sm space-y-1 ${
                        checked.correct
                          ? "bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]"
                          : "bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-xs inline-flex items-center gap-1.5">
                          {checked.correct ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <XCircle className="w-4 h-4" />
                          )}
                          {checked.correct ? uiText.practice.correct[lang] : uiText.practice.wrong[lang]}
                        </span>
                        {lang === "en" && (
                          <SpeakButton
                            compact
                            label={uiText.glossary.listenSolution.en}
                            isSpeaking={speakingId === `exp-${q.id}`}
                            onClick={() => speak(mathTextToEnglishSpeech(q.explain.en), `exp-${q.id}`)}
                          />
                        )}
                      </div>
                      <p className="text-slate-800 text-sm">
                        <span className="font-medium">{uiText.practice.answerLabel[lang]}: </span>
                        <span className="font-mono font-semibold">
                          {formatDecimal(q.answer, q.answer % 1 === 0 ? 0 : String(q.answer).split(".")[1]?.length ?? 2, lang)}
                        </span>
                        <span aria-hidden="true" className="mx-2 text-slate-400">
                          ·
                        </span>
                        <MathText text={q.explain[lang]} lang={lang} />
                      </p>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
