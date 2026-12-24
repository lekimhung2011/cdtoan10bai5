import { RotateCcw } from "lucide-react";
import React, { useCallback, useRef, useState } from "react";
import type { Lang } from "../../utils/i18n";
import { uiText } from "../../utils/i18n";
import { formatDecimal } from "../../utils/mathText";

export type MainEllipsePreset = "main" | "rectangle" | "ratios" | "eccentricity" | "directrix";

interface MainEllipseFigureProps {
  preset?: MainEllipsePreset;
  lang: Lang;
  compact?: boolean;
}

const RATIO_PRESETS = [
  { label: "1/4", ratio: 0.25, a: 6, b: 1.5 },
  { label: "1/2", ratio: 0.5, a: 6, b: 3 },
  { label: "4/5", ratio: 0.8, a: 6, b: 4.8 },
];

const ECC_PRESETS = [
  { e: 0.1, a: 6, b: 6 * Math.sqrt(1 - 0.1 * 0.1) },
  { e: 0.5, a: 6, b: 6 * Math.sqrt(1 - 0.5 * 0.5) },
  { e: 0.68, a: 6, b: 6 * Math.sqrt(1 - 0.68 * 0.68) },
  { e: 0.86, a: 6, b: 6 * Math.sqrt(1 - 0.86 * 0.86) },
];

function getInitialValues(preset: MainEllipsePreset) {
  switch (preset) {
    case "rectangle":
      return { a: 5, b: 3, showRect: true, showDirectrix: false, showFocal: false, theta: 0.9 };
    case "ratios":
      return { a: 6, b: 3, showRect: false, showDirectrix: false, showFocal: false, theta: 0.75 };
    case "eccentricity":
      return { a: 6, b: +(6 * Math.sqrt(1 - 0.68 * 0.68)).toFixed(2), showRect: false, showDirectrix: false, showFocal: true, theta: 0.85 };
    case "directrix":
      return { a: 5, b: 3, showRect: false, showDirectrix: true, showFocal: true, theta: 0.95 };
    default:
      return { a: 5, b: 3, showRect: true, showDirectrix: true, showFocal: true, theta: 0.95 };
  }
}

export function MainEllipseFigure({ preset = "main", lang, compact = false }: MainEllipseFigureProps) {
  const init = getInitialValues(preset);
  const [a, setA] = useState(init.a);
  const [b, setB] = useState(init.b);
  const [theta, setTheta] = useState(init.theta);
  const [showRect, setShowRect] = useState(init.showRect);
  const [showDirectrix, setShowDirectrix] = useState(init.showDirectrix);
  const [showFocal, setShowFocal] = useState(init.showFocal);
  const [dragging, setDragging] = useState(false);

  const svgRef = useRef<SVGSVGElement | null>(null);

  const c = Math.sqrt(Math.max(0.0001, a * a - b * b));
  const e = c / a;
  const ratio = b / a;
  const dX = (a * a) / c;

  // Point M on the ellipse
  const mx = a * Math.cos(theta);
  const my = b * Math.sin(theta);
  const mf1 = a + e * mx;
  const mf2 = a - e * mx;
  const distToD1 = Math.abs(mx + dX);

  // Choose SVG viewport scaling to keep directrices inside when shown and safe
  const vbW = 560;
  const vbH = 340;
  const cx = vbW / 2;
  const cy = vbH / 2;

  const maxVisibleX = showDirectrix ? Math.min(Math.max(a + 1.8, dX + 0.8), 11.5) : a + 1.6;
  const scaleX = (vbW / 2 - 34) / maxVisibleX;
  const scaleY = (vbH / 2 - 34) / Math.max(b + 1.1, 4.2);
  const scale = Math.min(scaleX, scaleY, 44);

  const toX = (x: number) => cx + x * scale;
  const toY = (y: number) => cy - y * scale;

  const directrixClamped = dX > maxVisibleX - 0.15;

  const updateAngleFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const px = ((clientX - rect.left) / rect.width) * vbW;
      const py = ((clientY - rect.top) / rect.height) * vbH;
      const wx = (px - cx) / scale;
      const wy = (cy - py) / scale;
      const nextTheta = Math.atan2(wy / b, wx / a);
      setTheta(nextTheta);
    },
    [a, b, cx, cy, scale]
  );

  const handlePointerDown = (ev: React.PointerEvent<SVGElement>) => {
    ev.currentTarget.setPointerCapture(ev.pointerId);
    setDragging(true);
    updateAngleFromPointer(ev.clientX, ev.clientY);
  };

  const handlePointerMove = (ev: React.PointerEvent<SVGElement>) => {
    if (!dragging) return;
    updateAngleFromPointer(ev.clientX, ev.clientY);
  };

  const handlePointerUp = () => setDragging(false);

  const handleAChange = (nextA: number) => {
    setA(nextA);
    if (b >= nextA - 0.2) {
      setB(Math.max(0.8, Number((nextA - 0.2).toFixed(2))));
    }
  };

  const handleBChange = (nextB: number) => {
    setB(Math.min(nextB, Number((a - 0.2).toFixed(2))));
  };

  const handleReset = () => {
    const def = getInitialValues(preset);
    setA(def.a);
    setB(def.b);
    setTheta(def.theta);
    setShowRect(def.showRect);
    setShowDirectrix(def.showDirectrix);
    setShowFocal(def.showFocal);
  };

  const mSvgX = toX(mx);
  const mSvgY = toY(my);
  const f1SvgX = toX(-c);
  const f2SvgX = toX(c);
  const d1SvgX = toX(-dX);
  const d2SvgX = toX(dX);

  // Label offsets to prevent overlap
  const mLabelDx = mx >= 0 ? 12 : -14;
  const mLabelDy = my >= 0 ? -12 : 18;
  const mAnchor = mx >= 0 ? "start" : "end";

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="bg-[#F8FAFC] border-b border-slate-200/80 px-3 py-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-600">{uiText.explore.dragHint[lang]}</span>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#0369A1] px-2 py-1 rounded-md hover:bg-white transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{uiText.explore.reset[lang]}</span>
        </button>
      </div>

      {/* Responsive SVG Canvas */}
      <div className="w-full bg-white p-2 sm:p-3">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${vbW} ${vbH}`}
          className="w-full h-auto block select-none touch-none"
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="img"
          aria-label={lang === "vi" ? "Hình vẽ elip tương tác" : "Interactive ellipse diagram"}
        >
          {/* Subtle coordinate grid */}
          {Array.from({ length: 23 }, (_, i) => i - 11).map((gx) => {
            const sx = toX(gx);
            if (sx < 14 || sx > vbW - 14) return null;
            return (
              <line
                key={`gx-${gx}`}
                x1={sx}
                y1={12}
                x2={sx}
                y2={vbH - 12}
                stroke="#F1F5F9"
                strokeWidth="1"
              />
            );
          })}
          {Array.from({ length: 13 }, (_, i) => i - 6).map((gy) => {
            const sy = toY(gy);
            if (sy < 12 || sy > vbH - 12) return null;
            return (
              <line
                key={`gy-${gy}`}
                x1={14}
                y1={sy}
                x2={vbW - 14}
                y2={sy}
                stroke="#F1F5F9"
                strokeWidth="1"
              />
            );
          })}

          {/* Axes */}
          <line x1={14} y1={cy} x2={vbW - 16} y2={cy} stroke="#64748B" strokeWidth="1.25" />
          <polygon points={`${vbW - 16},${cy - 4} ${vbW - 8},${cy} ${vbW - 16},${cy + 4}`} fill="#64748B" />
          <line x1={cx} y1={vbH - 12} x2={cx} y2={16} stroke="#64748B" strokeWidth="1.25" />
          <polygon points={`${cx - 4},16 ${cx},8 ${cx + 4},16`} fill="#64748B" />
          <text x={vbW - 18} y={cy - 10} fontSize="13" fontStyle="italic" fill="#334155" fontWeight="600">
            x
          </text>
          <text x={cx + 9} y={19} fontSize="13" fontStyle="italic" fill="#334155" fontWeight="600">
            y
          </text>
          <text x={cx - 12} y={cy + 16} fontSize="11" fill="#475569" fontWeight="600">
            O
          </text>

          {/* Ghost comparison ellipses for ratios / eccentricity modes */}
          {preset === "ratios" &&
            RATIO_PRESETS.map((rp) => (
              <ellipse
                key={`rp-${rp.label}`}
                cx={cx}
                cy={cy}
                rx={rp.a * scale}
                ry={rp.b * scale}
                fill="none"
                stroke="#94A3B8"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                opacity="0.6"
              />
            ))}
          {preset === "eccentricity" &&
            ECC_PRESETS.map((ep) => (
              <ellipse
                key={`ep-${ep.e}`}
                cx={cx}
                cy={cy}
                rx={ep.a * scale}
                ry={ep.b * scale}
                fill="none"
                stroke="#94A3B8"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                opacity="0.6"
              />
            ))}

          {/* Base rectangle */}
          {showRect && (
            <g>
              <rect
                x={toX(-a)}
                y={toY(b)}
                width={2 * a * scale}
                height={2 * b * scale}
                fill="rgba(217, 119, 6, 0.04)"
                stroke="#D97706"
                strokeWidth="1.35"
                strokeDasharray="5 4"
              />
              {/* Corner coordinates subtle */}
              <text
                x={toX(a) + 4}
                y={toY(b) - 5}
                fontSize="10"
                fill="#B45309"
                paintOrder="stroke"
                stroke="#FFFFFF"
                strokeWidth="3"
              >
                ({formatDecimal(a, 1, lang).replace(/,0|\.0/, "")};{formatDecimal(b, 1, lang).replace(/,0|\.0/, "")})
              </text>
            </g>
          )}

          {/* Directrices */}
          {showDirectrix && !directrixClamped && (
            <g>
              <line
                x1={d1SvgX}
                y1={18}
                x2={d1SvgX}
                y2={vbH - 18}
                stroke="#0F766E"
                strokeWidth="1.5"
                strokeDasharray="6 4"
              />
              <line
                x1={d2SvgX}
                y1={18}
                x2={d2SvgX}
                y2={vbH - 18}
                stroke="#0F766E"
                strokeWidth="1.5"
                strokeDasharray="6 4"
              />
              <text
                x={d1SvgX}
                y={30}
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fill="#0F766E"
                paintOrder="stroke"
                stroke="#FFFFFF"
                strokeWidth="4"
              >
                Δ₁
              </text>
              <text
                x={d2SvgX}
                y={30}
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fill="#0F766E"
                paintOrder="stroke"
                stroke="#FFFFFF"
                strokeWidth="4"
              >
                Δ₂
              </text>
              {/* Perpendicular distance from M to Δ1 */}
              {showFocal && (
                <g>
                  <line
                    x1={mSvgX}
                    y1={mSvgY}
                    x2={d1SvgX}
                    y2={mSvgY}
                    stroke="#0F766E"
                    strokeWidth="1.6"
                    strokeDasharray="3 3"
                  />
                  <rect
                    x={d1SvgX}
                    y={my >= 0 ? mSvgY : mSvgY - 7}
                    width="7"
                    height="7"
                    fill="none"
                    stroke="#0F766E"
                    strokeWidth="1.1"
                  />
                  <circle cx={d1SvgX} cy={mSvgY} r="3" fill="#0F766E" />
                  <text
                    x={(mSvgX + d1SvgX) / 2}
                    y={mSvgY - 7}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="600"
                    fill="#0F766E"
                    paintOrder="stroke"
                    stroke="#FFFFFF"
                    strokeWidth="3.5"
                  >
                    d₁={formatDecimal(distToD1, 2, lang)}
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Main Ellipse */}
          <ellipse
            cx={cx}
            cy={cy}
            rx={a * scale}
            ry={b * scale}
            fill="rgba(3, 105, 161, 0.06)"
            stroke="#0369A1"
            strokeWidth="2.4"
          />

          {/* Focal radii MF1 and MF2 */}
          {showFocal && (
            <g>
              <line x1={f1SvgX} y1={cy} x2={mSvgX} y2={mSvgY} stroke="#DC2626" strokeWidth="1.8" />
              <line x1={f2SvgX} y1={cy} x2={mSvgX} y2={mSvgY} stroke="#047857" strokeWidth="1.8" />
              <text
                x={(f1SvgX + mSvgX) / 2 - 4}
                y={(cy + mSvgY) / 2 - 6}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="600"
                fill="#DC2626"
                paintOrder="stroke"
                stroke="#FFFFFF"
                strokeWidth="3.5"
              >
                {formatDecimal(mf1, 2, lang)}
              </text>
              <text
                x={(f2SvgX + mSvgX) / 2 + 4}
                y={(cy + mSvgY) / 2 + 13}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="600"
                fill="#047857"
                paintOrder="stroke"
                stroke="#FFFFFF"
                strokeWidth="3.5"
              >
                {formatDecimal(mf2, 2, lang)}
              </text>
            </g>
          )}

          {/* Vertices A1, A2, B1, B2 */}
          <g>
            <circle cx={toX(-a)} cy={cy} r="3.8" fill="#0369A1" />
            <text
              x={toX(-a) - 6}
              y={cy - 8}
              textAnchor="end"
              fontSize="11.5"
              fontWeight="600"
              fill="#0F172A"
              paintOrder="stroke"
              stroke="#FFFFFF"
              strokeWidth="3"
            >
              A₁
            </text>
            <circle cx={toX(a)} cy={cy} r="3.8" fill="#0369A1" />
            <text
              x={toX(a) + 6}
              y={cy - 8}
              textAnchor="start"
              fontSize="11.5"
              fontWeight="600"
              fill="#0F172A"
              paintOrder="stroke"
              stroke="#FFFFFF"
              strokeWidth="3"
            >
              A₂
            </text>
            <circle cx={cx} cy={toY(b)} r="3.8" fill="#0369A1" />
            <text
              x={cx + 8}
              y={toY(b) - 7}
              fontSize="11.5"
              fontWeight="600"
              fill="#0F172A"
              paintOrder="stroke"
              stroke="#FFFFFF"
              strokeWidth="3"
            >
              B₂
            </text>
            <circle cx={cx} cy={toY(-b)} r="3.8" fill="#0369A1" />
            <text
              x={cx + 8}
              y={toY(-b) + 15}
              fontSize="11.5"
              fontWeight="600"
              fill="#0F172A"
              paintOrder="stroke"
              stroke="#FFFFFF"
              strokeWidth="3"
            >
              B₁
            </text>
          </g>

          {/* Foci F1, F2 */}
          <g>
            <circle cx={f1SvgX} cy={cy} r="4.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
            <text
              x={f1SvgX}
              y={cy + 18}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill="#DC2626"
              paintOrder="stroke"
              stroke="#FFFFFF"
              strokeWidth="3.5"
            >
              F₁
            </text>
            <circle cx={f2SvgX} cy={cy} r="4.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
            <text
              x={f2SvgX}
              y={cy + 18}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill="#DC2626"
              paintOrder="stroke"
              stroke="#FFFFFF"
              strokeWidth="3.5"
            >
              F₂
            </text>
          </g>

          {/* Draggable point M with large hit area */}
          <g className="cursor-grab active:cursor-grabbing" onPointerDown={handlePointerDown}>
            <circle cx={mSvgX} cy={mSvgY} r="22" fill="transparent" />
            <circle cx={mSvgX} cy={mSvgY} r="9" fill="rgba(3, 105, 161, 0.16)" />
            <circle cx={mSvgX} cy={mSvgY} r="5.5" fill="#0369A1" stroke="#FFFFFF" strokeWidth="2" />
            <text
              x={mSvgX + mLabelDx}
              y={mSvgY + mLabelDy}
              textAnchor={mAnchor}
              fontSize="12"
              fontWeight="700"
              fill="#0369A1"
              paintOrder="stroke"
              stroke="#FFFFFF"
              strokeWidth="4"
            >
              M({formatDecimal(mx, 1, lang)}; {formatDecimal(my, 1, lang)})
            </text>
          </g>
        </svg>
      </div>

      {/* Live readout bar */}
      <div className="border-t border-slate-200/80 bg-[#F8FAFC] px-3 py-2.5 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono tabular-nums">
        <div>
          <span className="text-slate-500">c = </span>
          <strong className="text-slate-900">{formatDecimal(c, 2, lang)}</strong>
        </div>
        <div>
          <span className="text-slate-500">e = c/a = </span>
          <strong className="text-[#0369A1]">{formatDecimal(e, 3, lang)}</strong>
        </div>
        <div>
          <span className="text-slate-500">b/a = </span>
          <strong className="text-slate-900">{formatDecimal(ratio, 2, lang)}</strong>
        </div>
        <div>
          <span className="text-slate-500">2a = </span>
          <strong className="text-slate-900">{formatDecimal(2 * a, 1, lang)}</strong>
        </div>
        {showFocal && (
          <>
            <div>
              <span className="text-[#DC2626]">MF₁ = </span>
              <strong className="text-slate-900">{formatDecimal(mf1, 2, lang)}</strong>
            </div>
            <div>
              <span className="text-[#047857]">MF₂ = </span>
              <strong className="text-slate-900">{formatDecimal(mf2, 2, lang)}</strong>
            </div>
            <div>
              <span className="text-slate-500">MF₁+MF₂ = </span>
              <strong className="text-slate-900">{formatDecimal(mf1 + mf2, 2, lang)}</strong>
            </div>
            <div>
              <span className="text-[#0F766E]">MF₁/d₁ = </span>
              <strong className="text-[#0F766E]">{formatDecimal(mf1 / distToD1, 3, lang)}</strong>
            </div>
          </>
        )}
      </div>

      {/* Controls */}
      <div className="border-t border-slate-200 px-3 py-3 space-y-3">
        {directrixClamped && showDirectrix && (
          <p className="text-xs text-[#B45309] bg-[#FFFBEB] border border-[#FDE68A] rounded-lg px-2.5 py-1.5">
            {lang === "vi"
              ? `Đường chuẩn nằm rất xa (x = ±${formatDecimal(dX, 1, lang)}). Tăng độ lệch a − b để thấy đường chuẩn trong khung.`
              : `Directrices lie far outside (x = ±${formatDecimal(dX, 1, lang)}). Increase a − b to view them inside the frame.`}
          </p>
        )}

        {/* Quick presets for ratios or eccentricity */}
        {preset === "ratios" && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500">{uiText.explore.presets[lang]} (b/a):</span>
            {RATIO_PRESETS.map((rp) => {
              const active = Math.abs(ratio - rp.ratio) < 0.03;
              return (
                <button
                  key={rp.label}
                  type="button"
                  onClick={() => {
                    setA(rp.a);
                    setB(rp.b);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    active
                      ? "bg-[#0369A1] border-[#0369A1] text-white"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  b/a = {rp.label}
                </button>
              );
            })}
          </div>
        )}

        {preset === "eccentricity" && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500">{uiText.explore.presets[lang]} (e):</span>
            {ECC_PRESETS.map((ep) => {
              const active = Math.abs(e - ep.e) < 0.025;
              return (
                <button
                  key={ep.e}
                  type="button"
                  onClick={() => {
                    setA(ep.a);
                    setB(Number(ep.b.toFixed(2)));
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    active
                      ? "bg-[#0369A1] border-[#0369A1] text-white"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  e = {formatDecimal(ep.e, ep.e === 0.1 || ep.e === 0.5 ? 1 : 2, lang)}
                </button>
              );
            })}
          </div>
        )}

        {/* Sliders a and b (enforcing a > b > 0) */}
        <div className={`grid gap-3 ${compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"}`}>
          <label className="block space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-700">
                {lang === "vi" ? "Nửa trục lớn" : "Semi-major axis"} a
              </span>
              <span className="font-mono tabular-nums font-semibold text-[#0369A1]">
                {formatDecimal(a, 1, lang)}
              </span>
            </div>
            <input
              type="range"
              min={2}
              max={8}
              step={0.1}
              value={a}
              onChange={(ev) => handleAChange(Number(ev.target.value))}
              className="w-full ellipse-slider"
            />
          </label>
          <label className="block space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-700">
                {lang === "vi" ? "Nửa trục nhỏ" : "Semi-minor axis"} b (b &lt; a)
              </span>
              <span className="font-mono tabular-nums font-semibold text-[#0369A1]">
                {formatDecimal(b, 2, lang)}
              </span>
            </div>
            <input
              type="range"
              min={0.8}
              max={Math.max(0.9, Number((a - 0.2).toFixed(2)))}
              step={0.1}
              value={Math.min(b, Number((a - 0.2).toFixed(2)))}
              onChange={(ev) => handleBChange(Number(ev.target.value))}
              className="w-full ellipse-slider"
            />
          </label>
        </div>

        {/* Layer toggles */}
        <div className="flex flex-wrap gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => setShowRect((v) => !v)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              showRect
                ? "bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]"
                : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {uiText.explore.showRect[lang]}
          </button>
          <button
            type="button"
            onClick={() => setShowDirectrix((v) => !v)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              showDirectrix
                ? "bg-[#F0FDFA] border-[#99F6E4] text-[#115E59]"
                : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {uiText.explore.showDirectrix[lang]}
          </button>
          <button
            type="button"
            onClick={() => setShowFocal((v) => !v)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              showFocal
                ? "bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]"
                : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {uiText.explore.showFocal[lang]}
          </button>
        </div>
      </div>
    </div>
  );
}
