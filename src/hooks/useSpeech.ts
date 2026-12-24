import { useCallback, useEffect, useRef, useState } from "react";
import { normalizeSpokenText } from "../utils/mathText";

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

type SpeechRecognitionCtor = new () => BrowserSpeechRecognition;

function getRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

function pickEnGbVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang.toLowerCase() === "en-gb") ??
    voices.find((v) => v.lang.toLowerCase().startsWith("en-gb")) ??
    voices.find((v) => v.lang.toLowerCase().startsWith("en")) ??
    null
  );
}

export function useSpeechSynthesis() {
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [ttsError, setTtsError] = useState<string | null>(null);
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;

  useEffect(() => {
    return () => {
      if (supported) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // ignore
        }
      }
    };
  }, [supported]);

  const stop = useCallback(() => {
    if (!supported) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
    setSpeakingId(null);
  }, [supported]);

  const speak = useCallback(
    (text: string, id: string) => {
      if (!supported) {
        setTtsError("NO_TTS");
        return;
      }
      setTtsError(null);
      if (speakingId === id) {
        stop();
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "en-GB";
        const voice = pickEnGbVoice();
        if (voice) utterance.voice = voice;
        utterance.rate = 0.94;
        utterance.onend = () => setSpeakingId((cur) => (cur === id ? null : cur));
        utterance.onerror = () => setSpeakingId((cur) => (cur === id ? null : cur));
        setSpeakingId(id);
        window.speechSynthesis.speak(utterance);
      } catch {
        setSpeakingId(null);
        setTtsError("NO_TTS");
      }
    },
    [supported, speakingId, stop]
  );

  return { speak, stop, speakingId, ttsError, supported };
}

export type RecognitionState = {
  activeTerm: string | null;
  transcript: string;
  matched: boolean | null;
  error: "NO_STT" | "MIC_DENIED" | "ERROR" | null;
};

export function useSpeechRecognition() {
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const [state, setState] = useState<RecognitionState>({
    activeTerm: null,
    transcript: "",
    matched: null,
    error: null,
  });

  const supported = getRecognitionCtor() !== null;

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const stop = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
    }
    setState((prev) => ({ ...prev, activeTerm: null }));
  }, []);

  const start = useCallback(
    (cardKey: string, targetText: string) => {
      const Ctor = getRecognitionCtor();
      if (!Ctor) {
        setState({ activeTerm: null, transcript: "", matched: null, error: "NO_STT" });
        return;
      }

      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
      }

      if (state.activeTerm === cardKey) {
        setState((prev) => ({ ...prev, activeTerm: null }));
        return;
      }

      const rec = new Ctor();
      rec.lang = "en-GB";
      rec.interimResults = false;
      rec.maxAlternatives = 3;
      recognitionRef.current = rec;

      setState({ activeTerm: cardKey, transcript: "", matched: null, error: null });

      rec.onresult = (event) => {
        const res = event.results?.[0];
        if (!res || res.length === 0) {
          setState({ activeTerm: null, transcript: "", matched: false, error: "ERROR" });
          return;
        }
        const targetNorm = normalizeSpokenText(targetText);
        // Handle British/American spelling variants gently (centre/center)
        const targetVariants = new Set([
          targetNorm,
          targetNorm.replace(/\bcentre\b/g, "center"),
          targetNorm.replace(/\bcenter\b/g, "centre"),
        ]);

        let bestHeard = res[0].transcript.trim();
        let ok = false;
        for (let i = 0; i < res.length; i++) {
          const alt = res[i].transcript.trim();
          const altNorm = normalizeSpokenText(alt);
          if (
            targetVariants.has(altNorm) ||
            altNorm.includes(targetNorm) ||
            (targetNorm.length >= 4 && altNorm.replace(/\s+/g, "") === targetNorm.replace(/\s+/g, ""))
          ) {
            bestHeard = alt;
            ok = true;
            break;
          }
        }
        setState({ activeTerm: null, transcript: bestHeard, matched: ok, error: null });
      };

      rec.onerror = (event) => {
        const err = event.error;
        if (err === "not-allowed" || err === "service-not-allowed") {
          setState({ activeTerm: null, transcript: "", matched: null, error: "MIC_DENIED" });
        } else {
          setState({ activeTerm: null, transcript: "", matched: null, error: "ERROR" });
        }
      };

      rec.onend = () => {
        setState((prev) => (prev.activeTerm === cardKey ? { ...prev, activeTerm: null } : prev));
      };

      try {
        rec.start();
      } catch {
        setState({ activeTerm: null, transcript: "", matched: null, error: "ERROR" });
      }
    },
    [state.activeTerm]
  );

  return { state, start, stop, supported };
}
