import { useState } from "react";
import type { Lang } from "../utils/i18n";
import { uiText } from "../utils/i18n";
import { FigureSwitch } from "./figures/FigureSwitch";

const EXPLORE_MODES = [
  "main",
  "rectangle",
  "ratios",
  "eccentricity",
  "directrix",
  "compression",
  "auxiliary",
  "whisper",
  "solar",
  "kepler",
] as const;

type ExploreMode = (typeof EXPLORE_MODES)[number];

const MODE_DESC: Record<ExploreMode, { vi: string; en: string }> = {
  main: {
    vi: "Kéo điểm M trên elip để kiểm chứng MF₁ + MF₂ = 2a và tỉ số MF₁ / d(M, Δ₁) = e.",
    en: "Drag point M along the ellipse to verify MF₁ + MF₂ = 2a and MF₁ / d(M, Δ₁) = e.",
  },
  rectangle: {
    vi: "Mọi điểm khác đỉnh của elip đều nằm trong hình chữ nhật cơ sở có các đỉnh (±a; ±b).",
    en: "All non-vertex points lie inside the base rectangle with corners (±a; ±b).",
  },
  ratios: {
    vi: "So sánh hình dáng elip với b/a = 1/4, 1/2, 4/5: càng gần 1 elip càng tròn.",
    en: "Compare ellipse shapes at b/a = 1/4, 1/2, 4/5: closer to 1 means rounder.",
  },
  eccentricity: {
    vi: "So sánh tâm sai e = 0,1; 0,5; 0,68; 0,86: e càng gần 1 elip càng dẹt.",
    en: "Compare eccentricities e = 0.1, 0.5, 0.68, 0.86: closer to 1 means flatter.",
  },
  directrix: {
    vi: "Hai đường chuẩn Δ₁: x = −a/e và Δ₂: x = a/e tương ứng với hai tiêu điểm F₁, F₂.",
    en: "Directrices Δ₁: x = −a/e and Δ₂: x = a/e correspond to foci F₁ and F₂.",
  },
  compression: {
    vi: "Phép co đường tròn x² + y² = 4 về trục hoành với hệ số k tạo thành elip.",
    en: "Compressing circle x² + y² = 4 towards the x-axis by factor k creates an ellipse.",
  },
  auxiliary: {
    vi: "Đường tròn phụ có đường kính là trục nhỏ (x² + y² = b²).",
    en: "The auxiliary (minor) circle has the minor axis as diameter (x² + y² = b²).",
  },
  whisper: {
    vi: "Âm thanh phát từ tiêu điểm F₁ phản xạ qua vòm nửa elip hội tụ về tiêu điểm F₂.",
    en: "Sound emitted at focus F₁ reflects off the elliptical dome to converge at F₂.",
  },
  solar: {
    vi: "Trái Đất chuyển động trên quỹ đạo elip nhận tâm Mặt Trời là một tiêu điểm.",
    en: "The Earth orbits along an ellipse with the Sun's centre at one focus.",
  },
  kepler: {
    vi: "Bán kính qua tiêu quét các diện tích bằng nhau (S₁ = S₂) trong những khoảng thời gian bằng nhau.",
    en: "The focal radius sweeps equal areas (S₁ = S₂) in equal time intervals.",
  },
};

export function ExploreTab({ lang }: { lang: Lang }) {
  const [mode, setMode] = useState<ExploreMode>("main");

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3">
        <div className="space-y-1">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">{uiText.explore.title[lang]}</h1>
          <p className="text-sm text-slate-600">{uiText.explore.subtitle[lang]}</p>
        </div>

        {/* Mode selector buttons */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {EXPLORE_MODES.map((m) => {
            const active = mode === m;
            return (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border whitespace-nowrap transition-colors ${
                  active
                    ? "bg-[#0369A1] border-[#0369A1] text-white"
                    : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {uiText.explore.modes[m][lang]}
              </button>
            );
          })}
        </div>
      </section>

      <div className="space-y-2.5">
        <p className="text-sm text-slate-600 px-1">{MODE_DESC[mode][lang]}</p>
        <FigureSwitch key={mode} figure={mode} lang={lang} />
      </div>
    </div>
  );
}
