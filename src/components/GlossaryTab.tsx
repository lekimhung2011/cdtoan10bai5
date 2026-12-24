import { CheckCircle2, Mic, MicOff, Square, Volume2, XCircle } from "lucide-react";
import { useState } from "react";
import { glossary } from "../data/lessonData";
import { useSpeechRecognition, useSpeechSynthesis } from "../hooks/useSpeech";
import type { Lang } from "../utils/i18n";
import { uiText } from "../utils/i18n";
import { stripPluralNote } from "../utils/mathText";

export function GlossaryTab({ lang }: { lang: Lang }) {
  const { speak, speakingId, ttsError } = useSpeechSynthesis();
  const { state: stt, start: startRec, stop: stopRec, supported: sttSupported } = useSpeechRecognition();
  const [lastRecCardKey, setLastRecCardKey] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">{uiText.glossary.title[lang]}</h1>
        <p className="text-sm text-slate-600 mt-1">
          {lang === "en" ? uiText.glossary.subtitleEn : uiText.glossary.subtitleVi}
        </p>

        {/* Browser speech notices in English mode */}
        {lang === "en" && ttsError === "NO_TTS" && (
          <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
            {uiText.glossary.noTts[lang]}
          </p>
        )}
        {lang === "en" && !sttSupported && (
          <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
            {uiText.glossary.noStt[lang]}
          </p>
        )}
      </section>

      {/* ENGLISH MODE: STRICTLY 6-FIELD FLASHCARDS (NO TABLE) */}
      {lang === "en" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {glossary.map((entry, idx) => {
            const cardKey = `gl-${idx}`;
            const spokenTerm = stripPluralNote(entry.term);
            const isSpeaking = speakingId === cardKey;
            const isRecording = stt.activeTerm === cardKey;
            const showResult =
              stt.activeTerm === null &&
              (stt.transcript !== "" || stt.error !== null) &&
              lastRecCardKey === cardKey;

            return (
              <article
                key={cardKey}
                className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-col gap-3"
              >
                {/* Field 1: Term & audio buttons */}
                <div className="flex flex-wrap items-start justify-between gap-2 pb-2.5 border-b border-slate-100">
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-medium text-slate-500 block">
                      {uiText.glossary.fields.term.en}
                    </span>
                    <h2 className="text-lg font-bold text-slate-900 break-words">{entry.term}</h2>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => speak(spokenTerm, cardKey)}
                      className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap ${
                        isSpeaking
                          ? "bg-[#0369A1] border-[#0369A1] text-white"
                          : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {isSpeaking ? <Square className="w-3.5 h-3.5 fill-current" /> : <Volume2 className="w-3.5 h-3.5" />}
                      <span>{isSpeaking ? uiText.glossary.stopAudio.en : uiText.glossary.listen.en}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (isRecording) {
                          stopRec();
                        } else {
                          setLastRecCardKey(cardKey);
                          startRec(cardKey, spokenTerm);
                        }
                      }}
                      className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap ${
                        isRecording
                          ? "bg-[#DC2626] border-[#DC2626] text-white"
                          : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                      <span>{isRecording ? uiText.glossary.stopListening.en : uiText.glossary.speak.en}</span>
                    </button>
                  </div>
                </div>

                {/* Live listening indicator or result */}
                {isRecording && (
                  <div className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs text-[#0369A1]">
                    {uiText.glossary.listening.en} ({spokenTerm})
                  </div>
                )}

                {showResult && stt.error === "NO_STT" && (
                  <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                    {uiText.glossary.noStt.en}
                  </div>
                )}
                {showResult && stt.error === "MIC_DENIED" && (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-900">
                    {uiText.glossary.micDenied.en}
                  </div>
                )}
                {showResult && stt.error === "ERROR" && (
                  <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                    {uiText.glossary.sttError.en}
                  </div>
                )}
                {showResult && !stt.error && stt.transcript && (
                  <div
                    className={`rounded-lg border px-3 py-2 text-xs flex items-start gap-2 ${
                      stt.matched
                        ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]"
                        : "border-[#FECACA] bg-[#FEF2F2] text-[#991B1B]"
                    }`}
                  >
                    {stt.matched ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-0.5">
                      <div className="font-semibold">
                        {stt.matched ? uiText.glossary.matchOk.en : uiText.glossary.matchRetry.en}
                      </div>
                      <div>
                        {uiText.glossary.heard.en}: <strong className="italic">"{stt.transcript}"</strong>
                      </div>
                    </div>
                  </div>
                )}

                {/* Remaining 5 fields explicitly labeled */}
                <dl className="space-y-2.5 text-sm">
                  <div>
                    <dt className="text-[11px] font-medium text-slate-500">{uiText.glossary.fields.ipa.en}</dt>
                    <dd className="ipa-text text-[15px] text-[#0369A1]">{entry.ipa}</dd>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <dt className="text-[11px] font-medium text-slate-500">{uiText.glossary.fields.pos.en}</dt>
                      <dd className="text-slate-700 italic">{entry.pos}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-medium text-slate-500">{uiText.glossary.fields.meaning.en}</dt>
                      <dd className="text-slate-900 font-semibold">{entry.meaning}</dd>
                    </div>
                  </div>

                  <div>
                    <dt className="text-[11px] font-medium text-slate-500">{uiText.glossary.fields.definition.en}</dt>
                    <dd className="text-slate-700 leading-relaxed">{entry.definition}</dd>
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <dt className="text-[11px] font-medium text-slate-500">{uiText.glossary.fields.example.en}</dt>
                    <dd className="text-slate-800 italic leading-relaxed">{entry.example}</dd>
                  </div>
                </dl>
              </article>
            );
          })}
        </div>
      ) : (
        /* VIETNAMESE MODE: Compact responsive list/table */
        <>
          <div className="md:hidden space-y-2.5">
            {glossary.map((entry, idx) => (
              <article key={idx} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-base font-bold text-slate-900">{entry.meaning}</h2>
                  <span className="text-sm font-medium text-[#0369A1]">{entry.term}</span>
                </div>
                <p className="ipa-text text-xs text-slate-500">{entry.ipa}</p>
                <p className="text-sm text-slate-700">{entry.definition}</p>
              </article>
            ))}
          </div>

          <div className="hidden md:block rounded-2xl border border-slate-200 bg-white overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">{uiText.glossary.fields.meaning.vi}</th>
                  <th className="py-3 px-4">{uiText.glossary.fields.term.vi}</th>
                  <th className="py-3 px-4">{uiText.glossary.fields.ipa.vi}</th>
                  <th className="py-3 px-4">{uiText.glossary.fields.definition.vi}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {glossary.map((entry, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 font-semibold text-slate-900">{entry.meaning}</td>
                    <td className="py-3 px-4 font-medium text-[#0369A1]">{entry.term}</td>
                    <td className="py-3 px-4 ipa-text text-slate-600">{entry.ipa}</td>
                    <td className="py-3 px-4 text-slate-700">{entry.definition}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
