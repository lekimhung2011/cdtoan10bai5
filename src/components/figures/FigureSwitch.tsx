import type { Lang } from "../../utils/i18n";
import { AuxiliaryCircleFigure, CompressionFigure, OrbitFigure, WhisperFigure } from "./ExtraFigures";
import { MainEllipseFigure } from "./MainEllipseFigure";

interface FigureSwitchProps {
  figure: string;
  lang: Lang;
  compact?: boolean;
}

export function FigureSwitch({ figure, lang, compact = false }: FigureSwitchProps) {
  switch (figure) {
    case "main":
      return <MainEllipseFigure preset="main" lang={lang} compact={compact} />;
    case "rectangle":
      return <MainEllipseFigure preset="rectangle" lang={lang} compact={compact} />;
    case "ratios":
      return <MainEllipseFigure preset="ratios" lang={lang} compact={compact} />;
    case "eccentricity":
      return <MainEllipseFigure preset="eccentricity" lang={lang} compact={compact} />;
    case "directrix":
      return <MainEllipseFigure preset="directrix" lang={lang} compact={compact} />;
    case "compression":
      return <CompressionFigure lang={lang} />;
    case "auxiliary":
      return <AuxiliaryCircleFigure lang={lang} />;
    case "whisper":
      return <WhisperFigure lang={lang} />;
    case "solar":
      return <OrbitFigure mode="solar" lang={lang} />;
    case "kepler":
      return <OrbitFigure mode="kepler" lang={lang} />;
    default:
      return null;
  }
}
