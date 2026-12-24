import { Pause, Play, Volume2 } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import type { Lang } from "../../utils/i18n";
import { uiText } from "../../utils/i18n";
import { formatDecimal } from "../../utils/mathText";

/* ──────────────────────────────────────────────────────────
 * 1. Compression Figure: x^2 + y^2 = 4, slider k, M, H, N
 * ────────────────────────────────────────────────────────── */
export function CompressionFigure({ lang }: { lang: Lang }) {
  const [k, setK] = useState(0.55);
  const [theta, setTheta] = useState(0.95);
  const [dragging, setDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const a = 2; // x^2 + y^2 = 4
  const vbW = 500;
  const vbH = 310;
  const cx = vbW / 2;
  const cy = vbH / 2;
  const scale = 60;
  const toX = (x: number) => cx + x * scale;
  const toY = (y: number) => cy - y * scale;

  const x0 = a * Math.cos(theta);
  const y0 = a * Math.sin(theta);
  const ny = k * y0;

  const updateAngle = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const px = ((clientX - rect.left) / rect.width) * vbW;
    const py = ((clientY - rect.top) / rect.height) * vbH;
    setTheta(Math.atan2((cy - py) / scale, (px - cx) / scale));
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="bg-[#F8FAFC] border-b border-slate-200/80 px-3 py-2 text-xs font-medium text-slate-600">
        {lang === "vi"
          ? "Phép co đường tròn x² + y² = 4 về trục Ox theo hệ số k"
          : "Compressing circle x² + y² = 4 towards the x-axis by factor k"}
      </div>
      <div className="p-2 sm:p-3">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${vbW} ${vbH}`}
          className="w-full h-auto block select-none touch-none"
          onPointerMove={(e) => dragging && updateAngle(e.clientX, e.clientY)}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          role="img"
          aria-label={lang === "vi" ? "Minh họa phép co đường tròn thành elip" : "Circle compression diagram"}
        >
          {/* Axes */}
          <line x1={30} y1={cy} x2={vbW - 30} y2={cy} stroke="#64748B" strokeWidth="1.25" />
          <line x1={cx} y1={vbH - 18} x2={cx} y2={18} stroke="#64748B" strokeWidth="1.25" />
          <text x={vbW - 24} y={cy + 4} fontSize="12" fontStyle="italic" fill="#334155">
            x
          </text>
          <text x={cx + 8} y={24} fontSize="12" fontStyle="italic" fill="#334155">
            y
          </text>
          <text x={cx - 14} y={cy + 15} fontSize="11" fill="#475569">
            O
          </text>

          {/* Circle x^2 + y^2 = 4 */}
          <circle cx={cx} cy={cy} r={a * scale} fill="none" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="5 4" />
          {/* Resulting Ellipse */}
          <ellipse
            cx={cx}
            cy={cy}
            rx={a * scale}
            ry={k * a * scale}
            fill="rgba(3, 105, 161, 0.08)"
            stroke="#0369A1"
            strokeWidth="2.4"
          />

          {/* Vertical line MH */}
          <line x1={toX(x0)} y1={toY(y0)} x2={toX(x0)} y2={cy} stroke="#D97706" strokeWidth="1.6" strokeDasharray="3 3" />

          {/* Point H */}
          <circle cx={toX(x0)} cy={cy} r="4" fill="#475569" />
          <text
            x={toX(x0)}
            y={y0 >= 0 ? cy + 16 : cy - 8}
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="600"
            fill="#334155"
            paintOrder="stroke"
            stroke="#FFFFFF"
            strokeWidth="3"
          >
            H
          </text>

          {/* Point N */}
          <circle cx={toX(x0)} cy={toY(ny)} r="5" fill="#0369A1" stroke="#FFFFFF" strokeWidth="1.8" />
          <text
            x={toX(x0) + (x0 >= 0 ? 10 : -10)}
            y={toY(ny) + 4}
            textAnchor={x0 >= 0 ? "start" : "end"}
            fontSize="11.5"
            fontWeight="700"
            fill="#0369A1"
            paintOrder="stroke"
            stroke="#FFFFFF"
            strokeWidth="3.5"
          >
            N
          </text>

          {/* Draggable Point M */}
          <g
            className="cursor-grab active:cursor-grabbing"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              setDragging(true);
              updateAngle(e.clientX, e.clientY);
            }}
          >
            <circle cx={toX(x0)} cy={toY(y0)} r="22" fill="transparent" />
            <circle cx={toX(x0)} cy={toY(y0)} r="5.5" fill="#D97706" stroke="#FFFFFF" strokeWidth="1.8" />
            <text
              x={toX(x0) + (x0 >= 0 ? 10 : -10)}
              y={toY(y0) + (y0 >= 0 ? -8 : 16)}
              textAnchor={x0 >= 0 ? "start" : "end"}
              fontSize="11.5"
              fontWeight="700"
              fill="#B45309"
              paintOrder="stroke"
              stroke="#FFFFFF"
              strokeWidth="3.5"
            >
              M
            </text>
          </g>
        </svg>
      </div>

      <div className="border-t border-slate-200/80 bg-[#F8FAFC] px-3 py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-2 text-xs font-mono tabular-nums">
        <div>
          <span className="text-slate-500">M: </span>
          <strong>
            ({formatDecimal(x0, 2, lang)}; {formatDecimal(y0, 2, lang)})
          </strong>
        </div>
        <div>
          <span className="text-[#0369A1]">N: </span>
          <strong>
            ({formatDecimal(x0, 2, lang)}; {formatDecimal(ny, 2, lang)})
          </strong>
        </div>
        <div>
          <span className="text-slate-500">HN/HM = </span>
          <strong className="text-[#B45309]">{formatDecimal(k, 2, lang)}</strong>
        </div>
      </div>

      <div className="border-t border-slate-200 px-3 py-3">
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="font-medium text-slate-700">
              {lang === "vi" ? "Hệ số co k (0 < k < 1)" : "Compression factor k (0 < k < 1)"}
            </span>
            <span className="font-mono tabular-nums font-semibold text-[#0369A1]">{formatDecimal(k, 2, lang)}</span>
          </div>
          <input
            type="range"
            min={0.2}
            max={0.95}
            step={0.01}
            value={k}
            onChange={(e) => setK(Number(e.target.value))}
            className="w-full ellipse-slider"
          />
        </label>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
 * 2. Auxiliary (minor) circle: x^2 + y^2 = b^2
 * ────────────────────────────────────────────────────────── */
export function AuxiliaryCircleFigure({ lang }: { lang: Lang }) {
  const [a, setA] = useState(5);
  const [b, setB] = useState(3);
  const [theta, setTheta] = useState(0.7);
  const [dragging, setDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const vbW = 500;
  const vbH = 300;
  const cx = vbW / 2;
  const cy = vbH / 2;
  const scale = 36;
  const toX = (x: number) => cx + x * scale;
  const toY = (y: number) => cy - y * scale;

  const mx = a * Math.cos(theta);
  const my = b * Math.sin(theta);
  const nx = (b / a) * mx;

  const updateAngle = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const px = ((clientX - rect.left) / rect.width) * vbW;
    const py = ((clientY - rect.top) / rect.height) * vbH;
    setTheta(Math.atan2((cy - py) / (scale * b), (px - cx) / (scale * a)));
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="bg-[#F8FAFC] border-b border-slate-200/80 px-3 py-2 text-xs font-medium text-slate-600">
        {lang === "vi"
          ? "Elip và đường tròn phụ bán kính b (kéo điểm M)"
          : "Ellipse and minor auxiliary circle of radius b (drag M)"}
      </div>
      <div className="p-2 sm:p-3">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${vbW} ${vbH}`}
          className="w-full h-auto block select-none touch-none"
          onPointerMove={(e) => dragging && updateAngle(e.clientX, e.clientY)}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          role="img"
          aria-label={lang === "vi" ? "Elip và đường tròn phụ" : "Ellipse and auxiliary circle"}
        >
          <line x1={28} y1={cy} x2={vbW - 28} y2={cy} stroke="#64748B" strokeWidth="1.25" />
          <line x1={cx} y1={vbH - 18} x2={cx} y2={18} stroke="#64748B" strokeWidth="1.25" />
          <text x={vbW - 22} y={cy + 4} fontSize="12" fontStyle="italic" fill="#334155">
            x
          </text>
          <text x={cx + 8} y={24} fontSize="12" fontStyle="italic" fill="#334155">
            y
          </text>

          <ellipse
            cx={cx}
            cy={cy}
            rx={a * scale}
            ry={b * scale}
            fill="rgba(3, 105, 161, 0.06)"
            stroke="#0369A1"
            strokeWidth="2.3"
          />
          <circle
            cx={cx}
            cy={cy}
            r={b * scale}
            fill="rgba(15, 118, 110, 0.07)"
            stroke="#0F766E"
            strokeWidth="2"
            strokeDasharray="5 3"
          />

          {/* Horizontal line connecting M and N */}
          <line x1={toX(mx)} y1={toY(my)} x2={toX(nx)} y2={toY(my)} stroke="#D97706" strokeWidth="1.7" />
          <line x1={cx} y1={cy} x2={toX(nx)} y2={toY(my)} stroke="#0F766E" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* Point N */}
          <circle cx={toX(nx)} cy={toY(my)} r="4.8" fill="#0F766E" stroke="#FFFFFF" strokeWidth="1.6" />
          <text
            x={toX(nx) + (mx >= 0 ? -10 : 10)}
            y={toY(my) - 8}
            textAnchor={mx >= 0 ? "end" : "start"}
            fontSize="11.5"
            fontWeight="700"
            fill="#0F766E"
            paintOrder="stroke"
            stroke="#FFFFFF"
            strokeWidth="3.5"
          >
            N
          </text>

          {/* Draggable M */}
          <g
            className="cursor-grab active:cursor-grabbing"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              setDragging(true);
              updateAngle(e.clientX, e.clientY);
            }}
          >
            <circle cx={toX(mx)} cy={toY(my)} r="22" fill="transparent" />
            <circle cx={toX(mx)} cy={toY(my)} r="5.5" fill="#0369A1" stroke="#FFFFFF" strokeWidth="1.8" />
            <text
              x={toX(mx) + (mx >= 0 ? 10 : -10)}
              y={toY(my) + 4}
              textAnchor={mx >= 0 ? "start" : "end"}
              fontSize="11.5"
              fontWeight="700"
              fill="#0369A1"
              paintOrder="stroke"
              stroke="#FFFFFF"
              strokeWidth="3.5"
            >
              M
            </text>
          </g>
        </svg>
      </div>

      <div className="border-t border-slate-200/80 bg-[#F8FAFC] px-3 py-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 text-xs font-mono tabular-nums">
        <div>
          <span className="text-[#0369A1]">M: </span>
          <strong>
            ({formatDecimal(mx, 2, lang)}; {formatDecimal(my, 2, lang)})
          </strong>
        </div>
        <div>
          <span className="text-[#0F766E]">N(bx₀/a; y₀): </span>
          <strong>
            ({formatDecimal(nx, 2, lang)}; {formatDecimal(my, 2, lang)})
          </strong>
        </div>
      </div>

      <div className="border-t border-slate-200 px-3 py-2.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="block space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-700 font-medium">a</span>
            <span className="font-mono font-semibold text-[#0369A1]">{formatDecimal(a, 1, lang)}</span>
          </div>
          <input
            type="range"
            min={2.5}
            max={6}
            step={0.1}
            value={a}
            onChange={(e) => {
              const v = Number(e.target.value);
              setA(v);
              if (b >= v - 0.3) setB(Number((v - 0.3).toFixed(1)));
            }}
            className="w-full ellipse-slider"
          />
        </label>
        <label className="block space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-700 font-medium">b</span>
            <span className="font-mono font-semibold text-[#0F766E]">{formatDecimal(b, 1, lang)}</span>
          </div>
          <input
            type="range"
            min={1.2}
            max={Math.max(1.3, Number((a - 0.3).toFixed(1)))}
            step={0.1}
            value={Math.min(b, Number((a - 0.3).toFixed(1)))}
            onChange={(e) => setB(Number(e.target.value))}
            className="w-full ellipse-slider"
          />
        </label>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
 * 3. Whispering Gallery: a = 10, b = 6, foci height 1.6 m
 * ────────────────────────────────────────────────────────── */
export function WhisperFigure({ lang }: { lang: Lang }) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0); // 0 -> 1
  const [bounceDeg, setBounceDeg] = useState(58);
  const rafRef = useRef<number | null>(null);

  const a = 10;
  const b = 6;
  const c = 8;
  const floorOffset = 1.6; // foci at 1.6 m above floor

  useEffect(() => {
    if (!playing) return;
    let start: number | null = null;
    const duration = 2200;
    const tick = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min(1, (ts - start) / duration);
      setProgress(p);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setPlaying(false);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [playing]);

  const emit = () => {
    setProgress(0);
    setPlaying(true);
  };

  // Reflection point on upper semi-ellipse
  const rad = (bounceDeg * Math.PI) / 180;
  const px = a * Math.cos(rad);
  const py = b * Math.sin(rad);

  const d1 = Math.hypot(px + c, py);
  const d2 = Math.hypot(px - c, py);
  const totalDist = d1 + d2; // always 2a = 20
  const split = d1 / totalDist;

  // Wave pulse position
  let wx = -c;
  let wy = 0;
  if (progress <= split) {
    const t = split > 0 ? progress / split : 0;
    wx = -c + (px + c) * t;
    wy = py * t;
  } else {
    const t = 1 - split > 0 ? (progress - split) / (1 - split) : 0;
    wx = px + (c - px) * t;
    wy = py * (1 - t);
  }

  const vbW = 540;
  const vbH = 260;
  const cx = vbW / 2;
  const floorY = 222;
  const scale = 21.5;
  const focusY = floorY - floorOffset * scale;
  const toX = (x: number) => cx + x * scale;
  const toY = (y: number) => focusY - y * scale;

  // Build semi-ellipse dome path
  const domePath = `M ${toX(-a)} ${focusY} A ${a * scale} ${b * scale} 0 0 1 ${toX(a)} ${focusY}`;

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="bg-[#F8FAFC] border-b border-slate-200/80 px-3 py-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-600">
          {lang === "vi" ? "Phòng thì thầm: a = 10 m, b = 6 m, c = 8 m" : "Whispering room: a = 10 m, b = 6 m, c = 8 m"}
        </span>
        <button
          type="button"
          onClick={emit}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0369A1] text-white text-xs font-medium hover:bg-[#075985] transition-colors"
        >
          <Volume2 className="w-3.5 h-3.5" />
          <span>{progress > 0 && !playing ? uiText.explore.replaySound[lang] : uiText.explore.emitSound[lang]}</span>
        </button>
      </div>

      <div className="p-2 sm:p-3">
        <svg
          viewBox={`0 0 ${vbW} ${vbH}`}
          className="w-full h-auto block"
          role="img"
          aria-label={lang === "vi" ? "Mô phỏng phản xạ âm thanh trong vòm elip" : "Elliptical dome sound reflection"}
        >
          {/* Walls & floor */}
          <rect x={toX(-a)} y={focusY} width={2 * a * scale} height={floorY - focusY} fill="#F8FAFC" />
          <path d={domePath} fill="#F0F9FF" stroke="#0369A1" strokeWidth="2.8" />
          <line x1={toX(-a)} y1={focusY} x2={toX(-a)} y2={floorY} stroke="#0369A1" strokeWidth="2.2" />
          <line x1={toX(a)} y1={focusY} x2={toX(a)} y2={floorY} stroke="#0369A1" strokeWidth="2.2" />
          <line x1={toX(-a) - 18} y1={floorY} x2={toX(a) + 18} y2={floorY} stroke="#334155" strokeWidth="2" />

          {/* Dashed focus baseline */}
          <line x1={toX(-a)} y1={focusY} x2={toX(a)} y2={focusY} stroke="#94A3B8" strokeWidth="1" strokeDasharray="4 4" />

          {/* Height guides */}
          <line x1={cx} y1={toY(b)} x2={cx} y2={floorY} stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />
          <text x={cx + 6} y={toY(b / 2) + 8} fontSize="10.5" fill="#475569" paintOrder="stroke" stroke="#FFFFFF" strokeWidth="3">
            {lang === "vi" ? "7,6 m" : "7.6 m"}
          </text>

          {/* People markers at foci */}
          <line x1={toX(-c)} y1={focusY} x2={toX(-c)} y2={floorY} stroke="#64748B" strokeWidth="2" />
          <line x1={toX(c)} y1={focusY} x2={toX(c)} y2={floorY} stroke="#64748B" strokeWidth="2" />
          <text x={toX(-c) - 10} y={floorY - 12} textAnchor="end" fontSize="10" fill="#475569">
            {lang === "vi" ? "1,6 m" : "1.6 m"}
          </text>
          <text x={toX(c) + 10} y={floorY - 12} textAnchor="start" fontSize="10" fill="#475569">
            {lang === "vi" ? "1,6 m" : "1.6 m"}
          </text>

          {/* Sound ray path */}
          <line x1={toX(-c)} y1={focusY} x2={toX(px)} y2={toY(py)} stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
          <line x1={toX(px)} y1={toY(py)} x2={toX(c)} y2={focusY} stroke="#047857" strokeWidth="2" strokeDasharray="5 3" />
          <circle cx={toX(px)} cy={toY(py)} r="4" fill="#D97706" />

          {/* Secondary subtle rays when playing */}
          {playing &&
            [35, 90, 130].map((deg) => {
              const r2 = (deg * Math.PI) / 180;
              const rx = a * Math.cos(r2);
              const ry = b * Math.sin(r2);
              const ld1 = Math.hypot(rx + c, ry);
              const sp = ld1 / (2 * a);
              let sx = -c;
              let sy = 0;
              if (progress <= sp) {
                const t = progress / sp;
                sx = -c + (rx + c) * t;
                sy = ry * t;
              } else {
                const t = (progress - sp) / (1 - sp);
                sx = rx + (c - rx) * t;
                sy = ry * (1 - t);
              }
              return <circle key={deg} cx={toX(sx)} cy={toY(sy)} r="4.5" fill="#0EA5E9" opacity="0.65" />;
            })}

          {/* Main animated sound wave */}
          {(playing || progress > 0) && (
            <g>
              <circle cx={toX(wx)} cy={toY(wy)} r="11" fill="rgba(220, 38, 38, 0.18)" />
              <circle cx={toX(wx)} cy={toY(wy)} r="5.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
            </g>
          )}

          {/* Foci circles & labels */}
          <circle cx={toX(-c)} cy={focusY} r="5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x={toX(-c)} y={floorY + 16} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#DC2626">
            F₁(-8; 0)
          </text>
          <circle cx={toX(c)} cy={focusY} r="5" fill="#047857" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x={toX(c)} y={floorY + 16} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#047857">
            F₂(8; 0)
          </text>
          <text x={cx} y={floorY + 16} textAnchor="middle" fontSize="10.5" fill="#475569">
            2c = 16 m
          </text>
        </svg>
      </div>

      <div className="border-t border-slate-200/80 bg-[#F8FAFC] px-3 py-2 grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-2 text-xs font-mono tabular-nums">
        <div>
          <span className="text-[#B45309]">F₁P = </span>
          <strong>{formatDecimal(d1, 2, lang)} m</strong>
        </div>
        <div>
          <span className="text-[#047857]">PF₂ = </span>
          <strong>{formatDecimal(d2, 2, lang)} m</strong>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <span className="text-slate-500">s = 2a = </span>
          <strong>20 m ({formatDecimal(20 / 343.2, 4, lang)} s)</strong>
        </div>
      </div>

      <div className="border-t border-slate-200 px-3 py-2.5">
        <label className="block space-y-1">
          <div className="flex justify-between text-xs">
            <span className="font-medium text-slate-700">
              {lang === "vi" ? "Điểm phản xạ trên trần vòm" : "Reflection point on dome"}
            </span>
            <span className="font-mono tabular-nums text-slate-600">{bounceDeg}°</span>
          </div>
          <input
            type="range"
            min={20}
            max={160}
            step={1}
            value={bounceDeg}
            onChange={(e) => setBounceDeg(Number(e.target.value))}
            className="w-full ellipse-slider"
          />
        </label>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
 * 4. Solar orbit & 5. Kepler's equal-areas law
 * ────────────────────────────────────────────────────────── */
const PLANETS = [
  { nameVi: "Thuỷ", nameEn: "Mercury", e: 0.205 },
  { nameVi: "Hoả", nameEn: "Mars", e: 0.094 },
  { nameVi: "Thổ", nameEn: "Saturn", e: 0.055 },
  { nameVi: "Mộc", nameEn: "Jupiter", e: 0.049 },
  { nameVi: "Thiên Vương", nameEn: "Uranus", e: 0.046 },
  { nameVi: "Trái Đất", nameEn: "Earth", e: 0.017 },
  { nameVi: "Hải Vương", nameEn: "Neptune", e: 0.011 },
  { nameVi: "Kim", nameEn: "Venus", e: 0.007 },
];

/** Solve Kepler's equation M = E - e sin(E) via Newton's method */
function solveKepler(meanAnomaly: number, e: number): number {
  let E = meanAnomaly;
  for (let i = 0; i < 6; i++) {
    E = E - (E - e * Math.sin(E) - meanAnomaly) / (1 - e * Math.cos(E));
  }
  return E;
}

export function OrbitFigure({ mode, lang }: { mode: "solar" | "kepler"; lang: Lang }) {
  const [playing, setPlaying] = useState(true);
  const [meanAnomaly, setMeanAnomaly] = useState(0.5);
  const [selectedPlanetIdx, setSelectedPlanetIdx] = useState(mode === "kepler" ? 0 : 5);
  const [exaggerate, setExaggerate] = useState(mode === "solar");

  useEffect(() => {
    if (!playing) return;
    let raf: number;
    let last = performance.now();
    const step = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setMeanAnomaly((m) => (m + dt * 0.72) % (Math.PI * 2));
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const planet = PLANETS[selectedPlanetIdx];
  const visualE = mode === "kepler" ? Math.max(planet.e, exaggerate ? 0.55 : planet.e) : exaggerate ? 0.48 : 0.017;

  const a = 155;
  const b = a * Math.sqrt(1 - visualE * visualE);
  const c = a * visualE;

  const vbW = 500;
  const vbH = 310;
  const cx = vbW / 2;
  const cy = vbH / 2;
  const sunX = cx + c; // Sun at right focus (perihelion on right)
  const sunY = cy;

  const E = solveKepler(meanAnomaly, visualE);
  const px = cx + a * Math.cos(E);
  const py = cy - b * Math.sin(E);

  // Two equal-time sectors (ΔM = 0.55 rad): one at perihelion (right), one at aphelion (left)
  const buildSectorPath = (mStart: number, mSpan: number) => {
    const steps = 14;
    let d = `M ${sunX} ${sunY}`;
    for (let i = 0; i <= steps; i++) {
      const mVal = mStart + (mSpan * i) / steps;
      const eVal = solveKepler(mVal, visualE);
      d += ` L ${cx + a * Math.cos(eVal)} ${cy - b * Math.sin(eVal)}`;
    }
    return d + " Z";
  };

  const periSector = buildSectorPath(-0.28, 0.56);
  const aphSector = buildSectorPath(Math.PI - 0.28, 0.56);

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="bg-[#F8FAFC] border-b border-slate-200/80 px-3 py-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-600">
          {mode === "solar"
            ? lang === "vi"
              ? "Quỹ đạo Trái Đất quanh Mặt Trời (1 tiêu điểm)"
              : "Earth's orbit with the Sun at one focus"
            : lang === "vi"
              ? "Định luật II Kepler: diện tích bằng nhau trong thời gian bằng nhau"
              : "Kepler's 2nd law: equal areas swept in equal times"}
        </span>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{playing ? uiText.explore.pause[lang] : uiText.explore.play[lang]}</span>
        </button>
      </div>

      <div className="p-2 sm:p-3">
        <svg
          viewBox={`0 0 ${vbW} ${vbH}`}
          className="w-full h-auto block"
          role="img"
          aria-label={mode === "solar" ? "Solar orbit diagram" : "Kepler's equal areas diagram"}
        >
          {/* Orbit ellipse */}
          <ellipse
            cx={cx}
            cy={cy}
            rx={a}
            ry={b}
            fill="rgba(3, 105, 161, 0.04)"
            stroke="#0369A1"
            strokeWidth="2"
            strokeDasharray="6 3"
          />

          {/* Equal-area sectors for Kepler mode */}
          {mode === "kepler" && (
            <g>
              <path d={periSector} fill="rgba(217, 119, 6, 0.24)" stroke="#D97706" strokeWidth="1.2" />
              <path d={aphSector} fill="rgba(15, 118, 110, 0.22)" stroke="#0F766E" strokeWidth="1.2" />
              <text x={cx + a - 32} y={cy - 18} fontSize="11" fontWeight="700" fill="#B45309">
                S₁
              </text>
              <text x={cx - a + 66} y={cy - 22} fontSize="11" fontWeight="700" fill="#0F766E">
                S₂
              </text>
            </g>
          )}

          {/* Major axis & centre */}
          <line x1={cx - a} y1={cy} x2={cx + a} y2={cy} stroke="#CBD5E1" strokeWidth="1.1" />
          <circle cx={cx} cy={cy} r="2.5" fill="#64748B" />

          {/* Sun at focus */}
          <circle cx={sunX} cy={sunY} r="14" fill="rgba(245, 158, 11, 0.25)" />
          <circle cx={sunX} cy={sunY} r="8.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
          <text
            x={sunX}
            y={sunY + 26}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="600"
            fill="#92400E"
            paintOrder="stroke"
            stroke="#FFFFFF"
            strokeWidth="3"
          >
            {lang === "vi" ? "Mặt Trời" : "Sun"}
          </text>

          {/* Distance markers for solar mode */}
          {mode === "solar" && (
            <g>
              <text
                x={cx - a + 4}
                y={cy - 10}
                textAnchor="start"
                fontSize="10.5"
                fontWeight="600"
                fill="#0F766E"
                paintOrder="stroke"
                stroke="#FFFFFF"
                strokeWidth="3"
              >
                {lang === "vi" ? "Xa nhất: 152·10⁶ km" : "Max: 152·10⁶ km"}
              </text>
              <text
                x={cx + a - 4}
                y={cy - 10}
                textAnchor="end"
                fontSize="10.5"
                fontWeight="600"
                fill="#B45309"
                paintOrder="stroke"
                stroke="#FFFFFF"
                strokeWidth="3"
              >
                {lang === "vi" ? "Gần nhất: 147·10⁶ km" : "Min: 147·10⁶ km"}
              </text>
            </g>
          )}

          {/* Focal radius to moving planet */}
          <line x1={sunX} y1={sunY} x2={px} y2={py} stroke="#0369A1" strokeWidth="1.6" />

          {/* Moving planet */}
          <circle cx={px} cy={py} r="7" fill="#0369A1" stroke="#FFFFFF" strokeWidth="2" />
          <text
            x={px + (px >= cx ? 11 : -11)}
            y={py - 10}
            textAnchor={px >= cx ? "start" : "end"}
            fontSize="10.5"
            fontWeight="600"
            fill="#0369A1"
            paintOrder="stroke"
            stroke="#FFFFFF"
            strokeWidth="3"
          >
            {mode === "solar"
              ? lang === "vi"
                ? "Trái Đất"
                : "Earth"
              : lang === "vi"
                ? planet.nameVi
                : planet.nameEn}
          </text>
        </svg>
      </div>

      <div className="border-t border-slate-200 px-3 py-2.5 space-y-2.5">
        {mode === "kepler" && (
          <div className="flex flex-wrap gap-1.5">
            {PLANETS.map((p, idx) => (
              <button
                key={p.nameEn}
                type="button"
                onClick={() => setSelectedPlanetIdx(idx)}
                className={`px-2.5 py-1 rounded-md text-xs border transition-colors ${
                  idx === selectedPlanetIdx
                    ? "bg-[#0369A1] border-[#0369A1] text-white font-medium"
                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                {lang === "vi" ? p.nameVi : p.nameEn} ({formatDecimal(p.e, 3, lang)})
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <label className="inline-flex items-center gap-2 text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={exaggerate}
              onChange={(e) => setExaggerate(e.target.checked)}
              className="rounded border-slate-300 text-[#0369A1]"
            />
            <span>
              {lang === "vi"
                ? "Phóng đại độ dẹt để dễ quan sát"
                : "Exaggerate flattening for clarity"}
            </span>
          </label>
          {mode === "kepler" && (
            <span className="font-mono text-slate-600">
              S₁ = S₂ · e {lang === "vi" ? "thực" : "real"} = {formatDecimal(planet.e, 3, lang)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
