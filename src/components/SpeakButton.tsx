import { Square, Volume2 } from "lucide-react";
import { uiText } from "../utils/i18n";

interface SpeakButtonProps {
  label: string;
  isSpeaking: boolean;
  onClick: () => void;
  title?: string;
  compact?: boolean;
}

export function SpeakButton({ label, isSpeaking, onClick, title, compact = false }: SpeakButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title ?? label}
      aria-label={isSpeaking ? uiText.glossary.stopAudio.en : label}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1] ${
        compact ? "min-h-[34px] px-2.5 py-1" : "min-h-[38px] px-3 py-1.5"
      } ${
        isSpeaking
          ? "bg-[#0369A1] border-[#0369A1] text-white"
          : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300"
      }`}
    >
      {isSpeaking ? <Square className="w-3.5 h-3.5 fill-current" /> : <Volume2 className="w-3.5 h-3.5" />}
      <span>{isSpeaking ? uiText.glossary.stopAudio.en : label}</span>
    </button>
  );
}
