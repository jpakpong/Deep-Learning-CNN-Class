import React, { useMemo, useRef, useState } from 'react';
import { MathInline } from '../math/MathFormula';

type ActKey = 'relu' | 'leaky' | 'sigmoid' | 'tanh';

const PRE_ACTIVATIONS = [
  [-2.4, 1.8, -0.5, 3.1],
  [0.9, -1.2, 2.5, -0.1],
  [-3.0, 0.4, -0.8, 1.6],
  [2.2, -1.9, 0.0, -2.7],
];

interface ActMetaSpec {
  key: ActKey;
  label: string;
  formula: string;
  derivFormula: string;
  stroke: string;
  dotClass: string;
  activeBtnClass: string;
  yMin: number;
  yMax: number;
  yTicks: number[];
  dyMin: number;
  dyMax: number;
  dyTicks: number[];
}

const ACT_META: ActMetaSpec[] = [
  {
    key: 'relu',
    label: 'ReLU',
    formula: 'f(z) = \\max(0, z)',
    derivFormula: "f'(z) = \\mathbf{1}_{z > 0}",
    stroke: '#2563eb',
    dotClass: 'bg-blue-600',
    activeBtnClass: 'bg-blue-600 text-white border-blue-600 shadow-xs',
    yMin: -0.8,
    yMax: 4.2,
    yTicks: [0, 1, 2, 3, 4],
    dyMin: -0.15,
    dyMax: 1.25,
    dyTicks: [0, 0.5, 1],
  },
  {
    key: 'leaky',
    label: 'Leaky ReLU',
    formula: 'f(z) = \\max(\\alpha z, z)',
    derivFormula: "f'(z) = (z \\ge 0\\;?\\;1 : \\alpha)",
    stroke: '#0d9488',
    dotClass: 'bg-teal-600',
    activeBtnClass: 'bg-teal-600 text-white border-teal-600 shadow-xs',
    yMin: -1.6,
    yMax: 4.2,
    yTicks: [-1, 0, 1, 2, 3, 4],
    dyMin: -0.15,
    dyMax: 1.25,
    dyTicks: [0, 0.5, 1],
  },
  {
    key: 'sigmoid',
    label: 'Sigmoid',
    formula: '\\sigma(z) = \\frac{1}{1+e^{-z}}',
    derivFormula: "\\sigma'(z) = \\sigma(z)(1-\\sigma(z))",
    stroke: '#d97706',
    dotClass: 'bg-amber-600',
    activeBtnClass: 'bg-amber-600 text-white border-amber-600 shadow-xs',
    yMin: -0.1,
    yMax: 1.15,
    yTicks: [0, 0.25, 0.5, 0.75, 1],
    dyMin: -0.03,
    dyMax: 0.3,
    dyTicks: [0, 0.1, 0.2, 0.25],
  },
  {
    key: 'tanh',
    label: 'Tanh',
    formula: '\\tanh(z) = \\frac{e^z - e^{-z}}{e^z + e^{-z}}',
    derivFormula: "\\tanh'(z) = 1 - \\tanh^2(z)",
    stroke: '#7c3aed',
    dotClass: 'bg-violet-600',
    activeBtnClass: 'bg-violet-600 text-white border-violet-600 shadow-xs',
    yMin: -1.2,
    yMax: 1.2,
    yTicks: [-1, -0.5, 0, 0.5, 1],
    dyMin: -0.15,
    dyMax: 1.2,
    dyTicks: [0, 0.25, 0.5, 0.75, 1],
  },
];

function evalAct(fn: ActKey, z: number, alpha: number): number {
  switch (fn) {
    case 'relu':
      return Math.max(0, z);
    case 'leaky':
      return z >= 0 ? z : alpha * z;
    case 'sigmoid':
      return 1 / (1 + Math.exp(-z));
    case 'tanh':
      return Math.tanh(z);
  }
}

function evalDeriv(fn: ActKey, z: number, alpha: number): number {
  switch (fn) {
    case 'relu':
      return z > 0 ? 1 : 0;
    case 'leaky':
      return z >= 0 ? 1 : alpha;
    case 'sigmoid': {
      const s = 1 / (1 + Math.exp(-z));
      return s * (1 - s);
    }
    case 'tanh': {
      const t = Math.tanh(z);
      return 1 - t * t;
    }
  }
}

const SVG_W = 360;
const SVG_H = 264;
const PAD_L = 42;
const PAD_R = 14;
const PAD_T = 16;
const PAD_B = 34;
const PLOT_W = SVG_W - PAD_L - PAD_R;
const PLOT_H = SVG_H - PAD_T - PAD_B;
const Z_MIN = -4;
const Z_MAX = 4;
const Z_TICKS = [-4, -2, 0, 2, 4];

function toPlotX(z: number): number {
  return PAD_L + ((z - Z_MIN) / (Z_MAX - Z_MIN)) * PLOT_W;
}

function toPlotY(val: number, min: number, max: number): number {
  return PAD_T + PLOT_H - ((val - min) / (max - min)) * PLOT_H;
}

function buildCurve(
  fn: (z: number) => number,
  yMin: number,
  yMax: number,
  discontinuityZero = false
): string {
  const parts: string[] = [];
  const steps = 160;
  for (let i = 0; i <= steps; i++) {
    const z = Z_MIN + (i / steps) * (Z_MAX - Z_MIN);
    if (discontinuityZero && Math.abs(z) < 0.03) {
      // Split across z=0 for crisp step function derivative
      const zL = -0.001;
      const zR = 0.001;
      parts.push(`L ${toPlotX(zL).toFixed(2)} ${toPlotY(fn(zL), yMin, yMax).toFixed(2)}`);
      parts.push(`M ${toPlotX(zR).toFixed(2)} ${toPlotY(fn(zR), yMin, yMax).toFixed(2)}`);
      continue;
    }
    const sx = toPlotX(z).toFixed(2);
    const sy = toPlotY(fn(z), yMin, yMax).toFixed(2);
    parts.push(`${i === 0 ? 'M' : 'L'} ${sx} ${sy}`);
  }
  return parts.join(' ');
}

export const ActivationExplorer: React.FC = () => {
  const [selected, setSelected] = useState<ActKey>('relu');
  const [zVal, setZVal] = useState<number>(PRE_ACTIVATIONS[0][1]); // 1.8 initially
  const [selectedCell, setSelectedCell] = useState<{ r: number; c: number } | null>({ r: 0, c: 1 });
  const [alpha, setAlpha] = useState<number>(0.15);

  const actSvgRef = useRef<SVGSVGElement | null>(null);
  const derivSvgRef = useRef<SVGSVGElement | null>(null);
  const draggingTargetRef = useRef<'act' | 'deriv' | null>(null);

  const meta = ACT_META.find((m) => m.key === selected) ?? ACT_META[0];

  const actPath = useMemo(
    () => buildCurve((z) => evalAct(selected, z, alpha), meta.yMin, meta.yMax),
    [selected, alpha, meta.yMin, meta.yMax]
  );

  const derivPath = useMemo(
    () =>
      buildCurve(
        (z) => evalDeriv(selected, z, alpha),
        meta.dyMin,
        meta.dyMax,
        selected === 'relu' || selected === 'leaky'
      ),
    [selected, alpha, meta.dyMin, meta.dyMax]
  );

  const fz = evalAct(selected, zVal, alpha);
  const dfz = evalDeriv(selected, zVal, alpha);

  const updateZFromPointer = (clientX: number, svgEl: SVGSVGElement | null) => {
    if (!svgEl) return;
    const rect = svgEl.getBoundingClientRect();
    if (rect.width <= 0) return;
    const vbX = ((clientX - rect.left) / rect.width) * SVG_W;
    const mathZ = Z_MIN + ((vbX - PAD_L) / PLOT_W) * (Z_MAX - Z_MIN);
    const clamped = Math.max(Z_MIN, Math.min(Z_MAX, Math.round(mathZ * 10) / 10));
    setZVal(clamped);
    // Match cell if exact z exists
    let matched: { r: number; c: number } | null = null;
    for (let r = 0; r < PRE_ACTIVATIONS.length; r++) {
      for (let c = 0; c < PRE_ACTIVATIONS[r].length; c++) {
        if (Math.abs(PRE_ACTIVATIONS[r][c] - clamped) < 0.01) {
          matched = { r, c };
          break;
        }
      }
    }
    setSelectedCell(matched);
  };

  const zeroedCount = PRE_ACTIVATIONS.flat().filter(
    (v) => selected === 'relu' && v <= 0
  ).length;

  const gridDots = useMemo(
    () =>
      PRE_ACTIVATIONS.flatMap((row, r) =>
        row.map((z, c) => ({
          r,
          c,
          z,
          fz: evalAct(selected, z, alpha),
          dfz: evalDeriv(selected, z, alpha),
        }))
      ),
    [selected, alpha]
  );

  const getCellStyleClass = (val: number, out: number, isChosen: boolean) => {
    const ring = isChosen ? 'ring-2 ring-slate-900 ring-offset-1 shadow-xs' : '';
    if (selected === 'relu' && val <= 0) {
      return `bg-slate-200/80 border-slate-300 text-slate-500 ${ring}`;
    }
    if (selected === 'relu') {
      return `bg-blue-50/90 border-blue-200 text-blue-950 hover:border-blue-400 ${ring}`;
    }
    if (selected === 'leaky') {
      return val < 0
        ? `bg-slate-100 border-teal-200 text-slate-800 hover:border-teal-400 ${ring}`
        : `bg-teal-50 border-teal-300 text-teal-950 hover:border-teal-500 ${ring}`;
    }
    if (selected === 'sigmoid') {
      return out >= 0.5
        ? `bg-amber-50 border-amber-300 text-amber-950 hover:border-amber-500 ${ring}`
        : `bg-slate-50 border-amber-200/80 text-slate-800 hover:border-amber-400 ${ring}`;
    }
    return out >= 0
      ? `bg-violet-50 border-violet-300 text-violet-950 hover:border-violet-500 ${ring}`
      : `bg-slate-100 border-violet-200 text-slate-800 hover:border-violet-400 ${ring}`;
  };

  return (
    <div className="flex flex-col h-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 gap-2 overflow-y-auto thin-scroll">
      {/* Top Bar: Separate Activation Selector + Interactive Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2 shrink-0">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Select activation function">
          {ACT_META.map((item) => {
            const isSel = selected === item.key;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={isSel}
                onClick={() => setSelected(item.key)}
                className={`px-3 py-1 rounded-md text-xs font-semibold border transition-colors flex items-center gap-1.5 cursor-pointer ${
                  isSel
                    ? item.activeBtnClass
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span
                  className={`inline-block h-2 w-2 rounded-full shrink-0 ${
                    isSel ? 'bg-white' : item.dotClass
                  }`}
                />
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs tabular-nums">
          <label className="flex items-center gap-2 font-medium text-slate-700">
            <span>
              <MathInline latex={`z = ${zVal.toFixed(1)}`} />
            </span>
            <input
              type="range"
              min={Z_MIN}
              max={Z_MAX}
              step={0.1}
              value={zVal}
              onChange={(e) => {
                const next = Number(e.target.value);
                setZVal(next);
                setSelectedCell(null);
              }}
              className="w-28 accent-blue-600"
            />
          </label>
          {selected === 'leaky' && (
            <label className="flex items-center gap-2 font-medium text-slate-700">
              <span>
                <MathInline latex={`\\alpha = ${alpha.toFixed(2)}`} />
              </span>
              <input
                type="range"
                min={0.05}
                max={0.4}
                step={0.01}
                value={alpha}
                onChange={(e) => setAlpha(Number(e.target.value))}
                className="w-24 accent-teal-600"
              />
            </label>
          )}
        </div>
      </div>

      {/* Main 3-Panel Body: Enlarged Activation Plot | Enlarged Gradient Plot | Corresponding 4x4 Grid */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
        {/* Panel 1: Enlarged Activation Curve f(z) */}
        <div className="lg:col-span-4 flex flex-col rounded-lg border border-slate-200 bg-slate-50/40 p-2 min-h-0">
          <div className="flex items-center justify-between px-1 mb-1 shrink-0">
            <span className="text-xs font-semibold text-slate-900">
              Activation: {meta.label}
            </span>
            <span className="text-xs font-mono font-semibold text-blue-700 tabular-nums">
              f({zVal.toFixed(1)}) = {fz.toFixed(3)}
            </span>
          </div>

          <div className="flex-1 min-h-0 flex items-center justify-center">
            <svg
              ref={actSvgRef}
              viewBox={`0 0 ${SVG_W} ${SVG_H}`}
              className="w-full h-full max-h-[280px] select-none cursor-crosshair touch-none"
              onPointerDown={(e) => {
                draggingTargetRef.current = 'act';
                e.currentTarget.setPointerCapture(e.pointerId);
                updateZFromPointer(e.clientX, actSvgRef.current);
              }}
              onPointerMove={(e) => {
                if (draggingTargetRef.current === 'act') {
                  updateZFromPointer(e.clientX, actSvgRef.current);
                }
              }}
              onPointerUp={(e) => {
                draggingTargetRef.current = null;
                if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                }
              }}
            >
              <defs>
                <clipPath id="act-plot-clip">
                  <rect x={PAD_L} y={PAD_T} width={PLOT_W} height={PLOT_H} />
                </clipPath>
              </defs>

              <rect x={PAD_L} y={PAD_T} width={PLOT_W} height={PLOT_H} fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />

              {Z_TICKS.map((zt) => (
                <g key={`az-${zt}`}>
                  <line
                    x1={toPlotX(zt)}
                    y1={PAD_T}
                    x2={toPlotX(zt)}
                    y2={PAD_T + PLOT_H}
                    stroke={zt === 0 ? '#64748b' : '#e2e8f0'}
                    strokeWidth={zt === 0 ? 1.2 : 0.9}
                  />
                  <text
                    x={toPlotX(zt)}
                    y={PAD_T + PLOT_H + 13}
                    textAnchor="middle"
                    className="fill-slate-600 text-[10px] font-mono"
                  >
                    {zt}
                  </text>
                </g>
              ))}

              {meta.yTicks.map((yt) => (
                <g key={`ay-${yt}`}>
                  <line
                    x1={PAD_L}
                    y1={toPlotY(yt, meta.yMin, meta.yMax)}
                    x2={PAD_L + PLOT_W}
                    y2={toPlotY(yt, meta.yMin, meta.yMax)}
                    stroke={yt === 0 ? '#64748b' : '#e2e8f0'}
                    strokeWidth={yt === 0 ? 1.2 : 0.9}
                  />
                  <text
                    x={PAD_L - 6}
                    y={toPlotY(yt, meta.yMin, meta.yMax) + 3.5}
                    textAnchor="end"
                    className="fill-slate-600 text-[10px] font-mono"
                  >
                    {yt}
                  </text>
                </g>
              ))}

              <g clipPath="url(#act-plot-clip)">
                <path
                  d={actPath}
                  fill="none"
                  stroke={meta.stroke}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Grid cell correspondence dots on f(z) */}
                {gridDots.map((pt) => {
                  const isMatch =
                    selectedCell?.r === pt.r && selectedCell?.c === pt.c;
                  return (
                    <circle
                      key={`gd-a-${pt.r}-${pt.c}`}
                      cx={toPlotX(pt.z)}
                      cy={toPlotY(pt.fz, meta.yMin, meta.yMax)}
                      r={isMatch ? 5.5 : 3.2}
                      fill={isMatch ? meta.stroke : '#ffffff'}
                      stroke={meta.stroke}
                      strokeWidth={isMatch ? 2 : 1.5}
                      opacity={isMatch ? 1 : 0.78}
                    />
                  );
                })}

                <line
                  x1={toPlotX(zVal)}
                  y1={PAD_T}
                  x2={toPlotX(zVal)}
                  y2={PAD_T + PLOT_H}
                  stroke={meta.stroke}
                  strokeWidth="1.2"
                  strokeDasharray="4 3"
                  opacity="0.7"
                />
                <line
                  x1={PAD_L}
                  y1={toPlotY(fz, meta.yMin, meta.yMax)}
                  x2={PAD_L + PLOT_W}
                  y2={toPlotY(fz, meta.yMin, meta.yMax)}
                  stroke={meta.stroke}
                  strokeWidth="1.2"
                  strokeDasharray="4 3"
                  opacity="0.7"
                />
                <circle
                  cx={toPlotX(zVal)}
                  cy={toPlotY(fz, meta.yMin, meta.yMax)}
                  r="6"
                  fill={meta.stroke}
                  stroke="#ffffff"
                  strokeWidth="2"
                />
              </g>

              <text
                x={PAD_L + PLOT_W / 2}
                y={SVG_H - 5}
                textAnchor="middle"
                className="fill-slate-700 text-[10.5px] font-semibold"
              >
                Pre-activation z ∈ [-4, 4]
              </text>
              <text
                x="12"
                y={PAD_T + PLOT_H / 2}
                textAnchor="middle"
                transform={`rotate(-90 12 ${PAD_T + PLOT_H / 2})`}
                className="fill-slate-700 text-[10.5px] font-semibold"
              >
                Output f(z)
              </text>
            </svg>
          </div>
        </div>

        {/* Panel 2: Enlarged Derivative / Gradient Curve f'(z) */}
        <div className="lg:col-span-4 flex flex-col rounded-lg border border-slate-200 bg-slate-50/40 p-2 min-h-0">
          <div className="flex items-center justify-between px-1 mb-1 shrink-0">
            <span className="text-xs font-semibold text-slate-900">
              Gradient: {meta.label} f′(z)
            </span>
            <span className="text-xs font-mono font-semibold text-teal-700 tabular-nums">
              f′({zVal.toFixed(1)}) = {dfz.toFixed(3)}
            </span>
          </div>

          <div className="flex-1 min-h-0 flex items-center justify-center">
            <svg
              ref={derivSvgRef}
              viewBox={`0 0 ${SVG_W} ${SVG_H}`}
              className="w-full h-full max-h-[280px] select-none cursor-crosshair touch-none"
              onPointerDown={(e) => {
                draggingTargetRef.current = 'deriv';
                e.currentTarget.setPointerCapture(e.pointerId);
                updateZFromPointer(e.clientX, derivSvgRef.current);
              }}
              onPointerMove={(e) => {
                if (draggingTargetRef.current === 'deriv') {
                  updateZFromPointer(e.clientX, derivSvgRef.current);
                }
              }}
              onPointerUp={(e) => {
                draggingTargetRef.current = null;
                if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                }
              }}
            >
              <defs>
                <clipPath id="deriv-plot-clip">
                  <rect x={PAD_L} y={PAD_T} width={PLOT_W} height={PLOT_H} />
                </clipPath>
              </defs>

              <rect x={PAD_L} y={PAD_T} width={PLOT_W} height={PLOT_H} fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />

              {Z_TICKS.map((zt) => (
                <g key={`dz-${zt}`}>
                  <line
                    x1={toPlotX(zt)}
                    y1={PAD_T}
                    x2={toPlotX(zt)}
                    y2={PAD_T + PLOT_H}
                    stroke={zt === 0 ? '#64748b' : '#e2e8f0'}
                    strokeWidth={zt === 0 ? 1.2 : 0.9}
                  />
                  <text
                    x={toPlotX(zt)}
                    y={PAD_T + PLOT_H + 13}
                    textAnchor="middle"
                    className="fill-slate-600 text-[10px] font-mono"
                  >
                    {zt}
                  </text>
                </g>
              ))}

              {meta.dyTicks.map((yt) => (
                <g key={`dy-${yt}`}>
                  <line
                    x1={PAD_L}
                    y1={toPlotY(yt, meta.dyMin, meta.dyMax)}
                    x2={PAD_L + PLOT_W}
                    y2={toPlotY(yt, meta.dyMin, meta.dyMax)}
                    stroke={yt === 0 ? '#64748b' : '#e2e8f0'}
                    strokeWidth={yt === 0 ? 1.2 : 0.9}
                  />
                  <text
                    x={PAD_L - 6}
                    y={toPlotY(yt, meta.dyMin, meta.dyMax) + 3.5}
                    textAnchor="end"
                    className="fill-slate-600 text-[10px] font-mono"
                  >
                    {yt}
                  </text>
                </g>
              ))}

              <g clipPath="url(#deriv-plot-clip)">
                <path
                  d={derivPath}
                  fill="none"
                  stroke="#0f766e"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Grid cell correspondence dots on f'(z) */}
                {gridDots.map((pt) => {
                  const isMatch =
                    selectedCell?.r === pt.r && selectedCell?.c === pt.c;
                  return (
                    <circle
                      key={`gd-d-${pt.r}-${pt.c}`}
                      cx={toPlotX(pt.z)}
                      cy={toPlotY(pt.dfz, meta.dyMin, meta.dyMax)}
                      r={isMatch ? 5.5 : 3.2}
                      fill={isMatch ? '#0f766e' : '#ffffff'}
                      stroke="#0f766e"
                      strokeWidth={isMatch ? 2 : 1.5}
                      opacity={isMatch ? 1 : 0.78}
                    />
                  );
                })}

                <line
                  x1={toPlotX(zVal)}
                  y1={PAD_T}
                  x2={toPlotX(zVal)}
                  y2={PAD_T + PLOT_H}
                  stroke="#0f766e"
                  strokeWidth="1.2"
                  strokeDasharray="4 3"
                  opacity="0.7"
                />
                <circle
                  cx={toPlotX(zVal)}
                  cy={toPlotY(dfz, meta.dyMin, meta.dyMax)}
                  r="6"
                  fill="#0f766e"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
              </g>

              <text
                x={PAD_L + PLOT_W / 2}
                y={SVG_H - 5}
                textAnchor="middle"
                className="fill-slate-700 text-[10.5px] font-semibold"
              >
                Pre-activation z ∈ [-4, 4]
              </text>
              <text
                x="12"
                y={PAD_T + PLOT_H / 2}
                textAnchor="middle"
                transform={`rotate(-90 12 ${PAD_T + PLOT_H / 2})`}
                className="fill-slate-700 text-[10.5px] font-semibold"
              >
                Local Gradient f′(z)
              </text>
            </svg>
          </div>
        </div>

        {/* Panel 3: Enlarged 4x4 Grid Cells Linked 1-to-1 with Both Plots */}
        <div className="lg:col-span-4 flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/40 p-2.5 min-h-0">
          <div className="flex items-center justify-between mb-1.5 shrink-0">
            <span className="text-xs font-semibold text-slate-900">
              <MathInline latex="4 \times 4" /> Feature Map Cells
            </span>
            <span className="text-[11px] font-mono text-slate-600">
              Click cell to plot
            </span>
          </div>

          <div className="flex-1 min-h-0 grid grid-cols-4 gap-1.5 content-center">
            {PRE_ACTIVATIONS.map((row, r) =>
              row.map((val, c) => {
                const out = evalAct(selected, val, alpha);
                const isChosen =
                  selectedCell?.r === r && selectedCell?.c === c;
                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    onClick={() => {
                      setZVal(val);
                      setSelectedCell({ r, c });
                    }}
                    title={`Cell (${r},${c}): z = ${val.toFixed(1)} → f(z) = ${out.toFixed(2)}`}
                    className={`h-13 sm:h-14 rounded-md border flex flex-col items-center justify-center font-mono tabular-nums transition-all cursor-pointer ${getCellStyleClass(
                      val,
                      out,
                      isChosen
                    )}`}
                  >
                    <span className="text-[10px] text-slate-500 leading-none">
                      z={val.toFixed(1)}
                    </span>
                    <span className="mt-1 text-[13px] font-bold leading-none">
                      {out.toFixed(2)}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          <div className="mt-1.5 rounded border border-slate-200 bg-white px-2.5 py-1.5 flex items-center justify-between gap-2 text-[11.5px] text-slate-700 shrink-0">
            <span className="truncate">
              <MathInline latex={meta.formula} />
            </span>
            <span className="font-medium text-slate-600 shrink-0">
              {selected === 'relu' ? (
                <>
                  <MathInline latex={`${zeroedCount}/16`} /> clamped to 0
                </>
              ) : (
                <>
                  <MathInline latex={meta.derivFormula} />
                </>
              )}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
