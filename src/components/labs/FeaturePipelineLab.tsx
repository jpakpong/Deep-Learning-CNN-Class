import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Pause, Play, RotateCcw } from 'lucide-react';
import { MathInline } from '../math/MathFormula';

type InputRes = 224 | 128 | 64;

interface PipelineNode {
  idx: number;
  label: string;
  op: string;
  cIn: number;
  cOut: number;
  hIn: number;
  hOut: number;
  params: number;
  macs: number;
  macsLabel: string;
  desc: string;
  slices: number;
  boxScale: number; // 0.35 .. 1.0
}

function formatCount(n: number): string {
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`;
  return String(n);
}

const MiniTensorIcon: React.FC<{
  slices: number;
  boxScale: number;
  isInput?: boolean;
  isActive: boolean;
}> = ({ slices, boxScale, isInput, isActive }) => {
  const h = Math.round(14 + boxScale * 18); // 14..32
  const w = Math.round(h * 0.65);
  const dx = 3.2;
  const dy = -1.7;
  const totalW = w + (slices - 1) * dx;
  const startX = 32 - totalW / 2;
  const startY = 20 - h / 2 + ((slices - 1) * 1.7) / 2;
  const rgbFills = ['#fca5a5', '#86efac', '#93c5fd'];

  return (
    <svg viewBox="0 0 64 40" className="w-16 h-10 shrink-0">
      {Array.from({ length: slices }, (_, i) => {
        const rev = slices - 1 - i;
        const fill = isInput
          ? rgbFills[rev % 3]
          : rev === 0
          ? isActive
            ? '#dbeafe'
            : '#eff6ff'
          : '#bfdbfe';
        const stroke = isInput ? '#64748b' : isActive ? '#1d4ed8' : '#3b82f6';
        return (
          <rect
            key={i}
            x={startX + rev * dx}
            y={startY + rev * dy}
            width={w}
            height={h}
            rx="2"
            fill={fill}
            fillOpacity={rev === 0 ? 0.96 : 0.78}
            stroke={stroke}
            strokeWidth={rev === 0 ? 1.4 : 0.9}
          />
        );
      })}
    </svg>
  );
};

export const FeaturePipelineLab: React.FC = () => {
  const [inputRes, setInputRes] = useState<InputRes>(224);
  const [selectedIdx, setSelectedIdx] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const nodes: PipelineNode[] = useMemo(() => {
    const h1 = inputRes / 2;
    const h2 = inputRes / 4;
    const h3 = inputRes / 8;
    const h4 = inputRes / 16;

    const specs = [
      { cIn: 3, cOut: 3, hIn: inputRes, hOut: inputRes, label: 'Input', op: 'RGB Image', slices: 3, boxScale: 1.0, desc: 'Raw normalized RGB image entering the canonical backbone.' },
      { cIn: 3, cOut: 32, hIn: inputRes, hOut: h1, label: 'Stage 1', op: 'Conv→BN→ReLU→Pool', slices: 3, boxScale: 0.78, desc: `Extracts 32 edge maps at ${inputRes}×${inputRes}, then pools 2×2 to ${h1}×${h1}.` },
      { cIn: 32, cOut: 64, hIn: h1, hOut: h2, label: 'Stage 2', op: 'Conv→BN→ReLU→Pool', slices: 4, boxScale: 0.58, desc: `Doubles channels (32 → 64) while halving spatial grid (${h1} → ${h2}).` },
      { cIn: 64, cOut: 128, hIn: h2, hOut: h3, label: 'Stage 3', op: 'Conv→BN→ReLU→Pool', slices: 5, boxScale: 0.42, desc: `Doubles channels (64 → 128) while halving spatial grid (${h2} → ${h3}) — identical Conv MACs!` },
      { cIn: 128, cOut: 256, hIn: h3, hOut: h4, label: 'Stage 4', op: 'Conv→BN→ReLU→Pool', slices: 6, boxScale: 0.28, desc: `Doubles channels (128 → 256) at ${h4}×${h4} — 4× fewer pixels balances 4× more weights.` },
    ];

    return specs.map((s, idx) => {
      const params = idx === 0 ? 0 : (3 * 3 * s.cIn + 1) * s.cOut + 2 * s.cOut;
      const macs = idx === 0 ? 0 : s.hIn * s.hIn * 9 * s.cIn * s.cOut;
      return {
        idx,
        ...s,
        params,
        macs,
        macsLabel: idx === 0 ? '0' : formatCount(macs),
      };
    });
  }, [inputRes]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setSelectedIdx((prev) => {
        if (prev >= nodes.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, nodes.length]);

  const active = nodes[Math.min(selectedIdx, nodes.length - 1)];
  const convStages = nodes.slice(1);
  const maxMacs = Math.max(...convStages.map((s) => s.macs), 1);
  const maxSpatialArea = inputRes * inputRes;

  return (
    <div className="flex flex-col h-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 gap-2 overflow-y-auto thin-scroll">
      {/* Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2 shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-600">Input Size:</span>
          <div className="inline-flex rounded-md bg-slate-100 p-0.5">
            {([224, 128, 64] as InputRes[]).map((res) => (
              <button
                key={res}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setInputRes(res);
                }}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                  inputRes === res
                    ? 'bg-white text-blue-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {res}×{res}
              </button>
            ))}
          </div>
          <span className="hidden md:inline-block font-mono text-[11px] text-slate-500 ml-1 tabular-nums">
            Spatial ↓16× · Channels ↑to 256
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (isPlaying) {
                setIsPlaying(false);
              } else {
                if (selectedIdx >= nodes.length - 1) setSelectedIdx(0);
                setIsPlaying(true);
              }
            }}
            className={`inline-flex items-center gap-1 rounded-md px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
              isPlaying
                ? 'bg-slate-200 text-slate-800 hover:bg-slate-300'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isPlaying ? 'Pause' : 'Animate Pipeline'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setSelectedIdx(1);
            }}
            className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            aria-label="Reset pipeline"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Clean 5-Stage Backbone Pipeline Diagram */}
      <div className="overflow-x-auto pb-0.5 thin-scroll shrink-0">
        <div className="flex items-stretch justify-between gap-1.5 min-w-[640px]">
          {nodes.map((node, i) => {
            const isSel = i === active.idx;
            return (
              <React.Fragment key={node.label}>
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setSelectedIdx(i);
                  }}
                  className={`flex-1 flex flex-col items-center rounded-lg border px-2 py-2 text-center transition-all cursor-pointer ${
                    isSel
                      ? 'border-blue-600 bg-blue-50/70 ring-2 ring-blue-200 shadow-2xs'
                      : i === 0
                      ? 'border-slate-200 bg-slate-50/70 hover:border-slate-300'
                      : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/20'
                  }`}
                >
                  <MiniTensorIcon
                    slices={node.slices}
                    boxScale={node.boxScale}
                    isInput={i === 0}
                    isActive={isSel}
                  />
                  <span className="mt-1 text-xs font-bold text-slate-900">
                    {node.label}
                  </span>
                  <span className="text-[10px] text-slate-500 whitespace-nowrap">
                    {node.op}
                  </span>
                  <span className="mt-0.5 font-mono text-[11px] font-semibold text-blue-800 tabular-nums whitespace-nowrap">
                    {node.cOut}×{node.hOut}×{node.hOut}
                  </span>
                </button>
                {i < nodes.length - 1 && (
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 self-center transition-colors ${
                      i < active.idx ? 'text-blue-600' : 'text-slate-300'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Clean 2-Column Lower Inspector: Selected Stage + Balanced FLOPs Chart */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
        {/* Left: Selected Stage Breakdown */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/50 p-3 gap-2">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-bold text-slate-900">
                {active.label}: {active.op}
              </h4>
              <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                ({active.cIn}×{active.hIn}²) → ({active.cOut}×{active.hOut}²)
              </span>
            </div>
            <p className="mt-1 text-[13px] text-slate-700 leading-snug">
              {active.desc}
            </p>
          </div>

          <div className="rounded-md border border-teal-200 bg-white px-3 py-2 text-center text-[14px] text-slate-900">
            {active.idx === 0 ? (
              <MathInline latex={`X \\in \\mathbb{R}^{N \\times 3 \\times ${inputRes} \\times ${inputRes}}`} />
            ) : (
              <MathInline
                latex={`\\text{MACs} = ${active.hIn}^2 \\cdot (3^2 \\cdot ${active.cIn} \\cdot ${active.cOut}) = \\mathbf{${active.macsLabel}}`}
              />
            )}
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-[11px] font-mono tabular-nums">
            <div className="rounded bg-white border border-slate-200 px-2 py-1 text-center">
              <div className="text-slate-500 text-[10px]">Params</div>
              <div className="font-bold text-slate-900">{active.params.toLocaleString()}</div>
            </div>
            <div className="rounded bg-white border border-slate-200 px-2 py-1 text-center">
              <div className="text-slate-500 text-[10px]">Conv MACs</div>
              <div className="font-bold text-indigo-700">{active.macsLabel}</div>
            </div>
            <div className="rounded bg-white border border-slate-200 px-2 py-1 text-center">
              <div className="text-slate-500 text-[10px]">Output Cells</div>
              <div className="font-bold text-teal-800">
                {formatCount(active.cOut * active.hOut * active.hOut)}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Balanced Cost Tradeoff Across Stages 1–4 */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-3 gap-1.5">
          <div className="flex items-center justify-between shrink-0">
            <span className="text-xs font-semibold text-slate-900">
              Stage-by-Stage Scaling: Spatial Area (H×W) vs. Channels (C) vs. Conv MACs
            </span>
          </div>

          <div className="flex-1 min-h-0 flex flex-col justify-center gap-2">
            {convStages.map((st) => {
              const isSel = st.idx === active.idx;
              const areaPct = Math.max(4, Math.round(((st.hOut * st.hOut) / maxSpatialArea) * 100));
              const chanPct = Math.max(8, Math.round((st.cOut / 256) * 100));
              const macPct = Math.max(6, Math.round((st.macs / maxMacs) * 100));

              return (
                <button
                  key={st.label}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setSelectedIdx(st.idx);
                  }}
                  className={`grid grid-cols-12 items-center gap-2 rounded-md px-2 py-1 text-left transition-colors cursor-pointer ${
                    isSel ? 'bg-blue-50/70 ring-1 ring-blue-300' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="col-span-3 font-mono text-[11px] tabular-nums">
                    <div className="font-bold text-slate-900">{st.label}</div>
                    <div className="text-[10px] text-slate-500">
                      {st.cOut}×{st.hOut}×{st.hOut}
                    </div>
                  </div>

                  <div className="col-span-9 space-y-1 text-[10.5px] font-mono tabular-nums">
                    <div className="flex items-center gap-2">
                      <span className="w-12 text-teal-800 shrink-0">H×W</span>
                      <svg viewBox="0 0 100 8" preserveAspectRatio="none" className="flex-1 h-2 rounded bg-slate-100">
                        <rect x="0" y="0" width={areaPct} height="8" rx="2" fill="#0d9488" />
                      </svg>
                      <span className="w-12 text-right text-slate-700 shrink-0">{st.hOut}²</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-12 text-blue-800 shrink-0">Depth</span>
                      <svg viewBox="0 0 100 8" preserveAspectRatio="none" className="flex-1 h-2 rounded bg-slate-100">
                        <rect x="0" y="0" width={chanPct} height="8" rx="2" fill="#2563eb" />
                      </svg>
                      <span className="w-12 text-right text-slate-700 shrink-0">{st.cOut} ch</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-12 text-indigo-800 shrink-0">MACs</span>
                      <svg viewBox="0 0 100 8" preserveAspectRatio="none" className="flex-1 h-2 rounded bg-slate-100">
                        <rect x="0" y="0" width={macPct} height="8" rx="2" fill="#4f46e5" />
                      </svg>
                      <span className="w-12 text-right font-semibold text-indigo-800 shrink-0">
                        {st.macsLabel}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
