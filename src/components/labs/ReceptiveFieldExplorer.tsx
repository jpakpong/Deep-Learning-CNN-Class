import React, { useMemo, useState } from 'react';
import { MathInline } from '../math/MathFormula';

interface LayerSpec {
  name: string;
  kernel: number;
  stride: number;
}

type FootprintMode = 'theoretical' | 'erf';

const PRESETS: { label: string; layers: LayerSpec[] }[] = [
  {
    label: 'Conv3 + Pool2 + Conv3',
    layers: [
      { name: 'Conv1', kernel: 3, stride: 1 },
      { name: 'Pool1', kernel: 2, stride: 2 },
      { name: 'Conv2', kernel: 3, stride: 1 },
    ],
  },
  {
    label: 'Stacked 3×3 × 3',
    layers: [
      { name: 'Conv1', kernel: 3, stride: 1 },
      { name: 'Conv2', kernel: 3, stride: 1 },
      { name: 'Conv3', kernel: 3, stride: 1 },
    ],
  },
  {
    label: '5×5 + Strided 3×3',
    layers: [
      { name: 'Conv1', kernel: 5, stride: 1 },
      { name: 'Conv2', kernel: 3, stride: 2 },
      { name: 'Conv3', kernel: 3, stride: 1 },
    ],
  },
];

export const ReceptiveFieldExplorer: React.FC = () => {
  const [layers, setLayers] = useState<LayerSpec[]>(PRESETS[0].layers);
  const [selectedLayerIdx, setSelectedLayerIdx] = useState<number>(2);
  const [footprintMode, setFootprintMode] = useState<FootprintMode>('theoretical');

  const receptiveMetrics = useMemo(() => {
    const out: {
      name: string;
      kernel: number;
      stride: number;
      prevRf: number;
      prevJump: number;
      rf: number;
      jump: number;
    }[] = [];
    let rf = 1;
    let jump = 1;
    for (const layer of layers) {
      const prevRf = rf;
      const prevJump = jump;
      rf = prevRf + (layer.kernel - 1) * prevJump;
      jump = prevJump * layer.stride;
      out.push({
        name: layer.name,
        kernel: layer.kernel,
        stride: layer.stride,
        prevRf,
        prevJump,
        rf,
        jump,
      });
    }
    return out;
  }, [layers]);

  const activeMetric = receptiveMetrics[selectedLayerIdx];
  const inputSize = 15;
  const centerIdx = Math.floor(inputSize / 2);
  const leftSpan = Math.floor((activeMetric.rf - 1) / 2);
  const rightSpan = Math.ceil((activeMetric.rf - 1) / 2);
  const effCenter = centerIdx + (rightSpan - leftSpan) / 2;

  const updateLayer = (idx: number, field: 'kernel' | 'stride', val: number) => {
    setLayers((prev) =>
      prev.map((l, i) => (i === idx ? { ...l, [field]: val } : l))
    );
  };

  const convWeightsPerChan = layers
    .slice(0, selectedLayerIdx + 1)
    .reduce((sum, l) => (l.name.startsWith('Pool') ? sum : sum + l.kernel * l.kernel), 0);
  const equivSingleWeights = activeMetric.rf * activeMetric.rf;
  const savingsPct = Math.max(
    0,
    Math.round(((equivSingleWeights - convWeightsPerChan) / equivSingleWeights) * 100)
  );

  // Geometric Pyramid SVG layout for active path: Input -> L1 -> ... -> Output Neuron
  const activeChain = receptiveMetrics.slice(0, selectedLayerIdx + 1);
  const totalNodes = activeChain.length + 1;
  const nodeCenters =
    totalNodes === 2
      ? [115, 355]
      : totalNodes === 3
      ? [76, 238, 398]
      : [56, 174, 292, 416];

  const boxSize = 86;
  const cy = 88;
  const outHalf = 22;

  // Input grid visualization dimensions (capped visually at 7x7 cells while preserving inner L1 ratio)
  const inVisDim = Math.min(7, Math.max(3, activeMetric.rf));
  const l1VisRatio = Math.min(1, layers[0].kernel / Math.max(1, activeMetric.rf));
  const l1VisDim = Math.max(1, Math.round(inVisDim * l1VisRatio));
  const l1VisStart = Math.floor((inVisDim - l1VisDim) / 2);

  // 1D Stride/Jump Cross-Section Strip
  const crossCols = Math.min(13, Math.max(activeMetric.rf, 5));
  const crossStart = Math.floor((crossCols - Math.min(crossCols, activeMetric.rf)) / 2);
  const crossEnd = crossStart + Math.min(crossCols, activeMetric.rf) - 1;
  const tapPositions = useMemo(() => {
    const span = (activeMetric.kernel - 1) * activeMetric.prevJump;
    if (span >= crossCols) return [crossStart, Math.floor((crossStart + crossEnd) / 2), crossEnd];
    const startTap = Math.floor((crossCols - (span + 1)) / 2);
    return Array.from({ length: activeMetric.kernel }, (_, k) => startTap + k * activeMetric.prevJump);
  }, [activeMetric.kernel, activeMetric.prevJump, crossCols, crossStart, crossEnd]);

  return (
    <div className="flex flex-col h-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 gap-2 overflow-y-auto thin-scroll">
      {/* Top Toolbar: Stack Presets + Theoretical vs. ERF Mode */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2 shrink-0">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[12px] font-medium text-slate-600 mr-0.5">Presets:</span>
          {PRESETS.map((preset) => {
            const isMatch = preset.layers.every(
              (pl, i) => layers[i]?.kernel === pl.kernel && layers[i]?.stride === pl.stride
            );
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setLayers(preset.layers);
                  setSelectedLayerIdx(2);
                }}
                className={`rounded-md border px-2.5 py-1 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isMatch
                    ? 'border-blue-600 bg-blue-50 text-blue-800'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div className="inline-flex rounded-md bg-slate-100 p-0.5 shrink-0">
          <button
            type="button"
            onClick={() => setFootprintMode('theoretical')}
            className={`px-2.5 py-1 rounded text-[12px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
              footprintMode === 'theoretical'
                ? 'bg-white text-blue-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Theoretical RF
          </button>
          <button
            type="button"
            onClick={() => setFootprintMode('erf')}
            className={`px-2.5 py-1 rounded text-[12px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
              footprintMode === 'erf'
                ? 'bg-white text-teal-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Effective RF (Gaussian)
          </button>
        </div>
      </div>

      {/* Main Two-Zone Combined Stage */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
        {/* Left Zone (7 cols): Layer Controls + Live Geometric Pyramid Diagram + Formula */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/40 p-2.5 gap-2">
          {/* Compact Layer Selector & K/S Bar */}
          <div className="grid grid-cols-3 gap-2 shrink-0">
            {receptiveMetrics.map((m, idx) => {
              const isSelected = idx === selectedLayerIdx;
              return (
                <div
                  key={m.name}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedLayerIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedLayerIdx(idx);
                    }
                  }}
                  className={`rounded-md border px-2 py-1.5 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-blue-600 bg-white ring-1 ring-blue-200 shadow-2xs'
                      : 'border-slate-200 bg-white/80 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-[12px] font-bold text-slate-900">
                    <span>
                      L{idx + 1}: {m.name}
                    </span>
                    <span className="font-mono text-teal-800 tabular-nums">
                      r={m.rf}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-1.5 text-[11.5px]">
                    <label className="flex items-center gap-1 text-slate-700">
                      <MathInline latex="k" />
                      <select
                        value={m.kernel}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => updateLayer(idx, 'kernel', Number(e.target.value))}
                        className="rounded border border-slate-300 bg-slate-50 px-1 py-0.5 font-mono text-[11.5px] text-slate-900 cursor-pointer"
                      >
                        <option value={2}>2</option>
                        <option value={3}>3</option>
                        <option value={5}>5</option>
                      </select>
                    </label>
                    <label className="flex items-center gap-1 text-slate-700">
                      <MathInline latex="s" />
                      <select
                        value={m.stride}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => updateLayer(idx, 'stride', Number(e.target.value))}
                        className="rounded border border-slate-300 bg-slate-50 px-1 py-0.5 font-mono text-[11.5px] text-slate-900 cursor-pointer"
                      >
                        <option value={1}>1</option>
                        <option value={2}>2</option>
                      </select>
                    </label>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live Geometric Receptive Field Pyramid Diagram */}
          <div className="flex-1 min-h-[210px] rounded-md border border-slate-200 bg-white flex items-center justify-center p-1">
            <svg
              viewBox="0 0 470 226"
              className="w-full h-full max-h-[275px]"
              role="img"
              aria-label="Receptive field spatial pyramid and stride jump diagram"
            >
              {/* Projection cone rays between adjacent nodes */}
              {activeChain.map((layer, idx) => {
                const xLeftEdge = nodeCenters[idx] + boxSize / 2;
                const isLast = idx === activeChain.length - 1;
                const nextHalf = isLast ? outHalf : boxSize / 2;
                const xRightEdge = nodeCenters[idx + 1] - nextHalf;
                const yTopLeft = cy - boxSize / 2 + 4;
                const yBotLeft = cy + boxSize / 2 - 4;
                const yTopRight = isLast ? cy - 15 : cy - boxSize / 2 + 12;
                const yBotRight = isLast ? cy + 15 : cy + boxSize / 2 - 12;
                const midX = (xLeftEdge + xRightEdge) / 2;

                return (
                  <g key={`cone-${idx}`}>
                    <polygon
                      points={`${xLeftEdge},${yTopLeft} ${xRightEdge},${yTopRight} ${xRightEdge},${yBotRight} ${xLeftEdge},${yBotLeft}`}
                      fill={layer.stride > 1 ? '#fef3c7' : '#eff6ff'}
                      fillOpacity={0.55}
                    />
                    <line
                      x1={xLeftEdge}
                      y1={yTopLeft}
                      x2={xRightEdge}
                      y2={yTopRight}
                      stroke={layer.stride > 1 ? '#d97706' : '#2563eb'}
                      strokeWidth="1.2"
                      strokeDasharray="3 2"
                    />
                    <line
                      x1={xLeftEdge}
                      y1={yBotLeft}
                      x2={xRightEdge}
                      y2={yBotRight}
                      stroke={layer.stride > 1 ? '#d97706' : '#2563eb'}
                      strokeWidth="1.2"
                      strokeDasharray="3 2"
                    />
                    <text
                      x={midX}
                      y="36"
                      textAnchor="middle"
                      className={`${layer.stride > 1 ? 'fill-amber-800' : 'fill-blue-800'} text-[9.5px] font-mono font-semibold`}
                    >
                      {layer.kernel}×{layer.kernel}, s={layer.stride}
                    </text>
                  </g>
                );
              })}

              {/* Node 0: Input Patch Grid showing inner L1 support + full RF support */}
              <g>
                <text x={nodeCenters[0]} y="16" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">
                  Input Patch
                </text>
                {Array.from({ length: inVisDim }).map((_, r) =>
                  Array.from({ length: inVisDim }).map((__, c) => {
                    const cell = boxSize / inVisDim;
                    const inL1 =
                      r >= l1VisStart &&
                      r < l1VisStart + l1VisDim &&
                      c >= l1VisStart &&
                      c < l1VisStart + l1VisDim;
                    return (
                      <rect
                        key={`in-${r}-${c}`}
                        x={nodeCenters[0] - boxSize / 2 + c * cell}
                        y={cy - boxSize / 2 + r * cell}
                        width={cell - 1.5}
                        height={cell - 1.5}
                        rx="1.5"
                        fill={inL1 ? '#99f6e4' : '#bfdbfe'}
                        stroke="#2563eb"
                        strokeWidth="0.8"
                      />
                    );
                  })
                )}
                <text
                  x={nodeCenters[0]}
                  y="146"
                  textAnchor="middle"
                  className="fill-blue-900 text-[10px] font-mono font-semibold"
                >
                  {activeMetric.rf}×{activeMetric.rf} px
                </text>
              </g>

              {/* Intermediate Layer Grids (L1 .. L_{selected}) */}
              {activeChain.slice(0, -1).map((m, idx) => {
                const cxNode = nodeCenters[idx + 1];
                const nextLayer = activeChain[idx + 1];
                const gridN = Math.min(5, Math.max(2, nextLayer.kernel));
                const cell = boxSize / gridN;
                const isPool = m.name.startsWith('Pool');
                return (
                  <g key={`mid-${m.name}`}>
                    <text x={cxNode} y="16" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">
                      {m.name}
                    </text>
                    {Array.from({ length: gridN }).map((_, r) =>
                      Array.from({ length: gridN }).map((__, c) => (
                        <rect
                          key={`mg-${idx}-${r}-${c}`}
                          x={cxNode - boxSize / 2 + c * cell}
                          y={cy - boxSize / 2 + r * cell}
                          width={cell - 1.5}
                          height={cell - 1.5}
                          rx="2"
                          fill={isPool ? '#fef3c7' : '#ccfbf1'}
                          stroke={isPool ? '#d97706' : '#0d9488'}
                          strokeWidth="1"
                        />
                      ))
                    )}
                    <text
                      x={cxNode}
                      y="146"
                      textAnchor="middle"
                      className="fill-teal-900 text-[10px] font-mono font-semibold"
                    >
                      r={m.rf}, j={m.jump}
                    </text>
                  </g>
                );
              })}

              {/* Final Selected Output Neuron */}
              {(() => {
                const cxOut = nodeCenters[totalNodes - 1];
                return (
                  <g>
                    <text x={cxOut} y="16" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">
                      {activeMetric.name}
                    </text>
                    <rect
                      x={cxOut - outHalf}
                      y={cy - outHalf}
                      width={outHalf * 2}
                      height={outHalf * 2}
                      rx="8"
                      fill="#2563eb"
                      stroke="#1d4ed8"
                      strokeWidth="1.5"
                    />
                    <text
                      x={cxOut}
                      y={cy + 5}
                      textAnchor="middle"
                      fontFamily="Georgia, 'Times New Roman', serif"
                      className="fill-white text-[15px] font-bold"
                    >
                      <tspan fontStyle="italic">y</tspan>
                      <tspan dy="3" fontSize="9.5">{selectedLayerIdx + 1}</tspan>
                    </text>
                    <text
                      x={cxOut}
                      y="146"
                      textAnchor="middle"
                      className="fill-blue-900 text-[10px] font-mono font-semibold"
                    >
                      1 neuron
                    </text>
                  </g>
                );
              })()}

              {/* Bottom 1D Cross-Section Ruler showing Stride Jump j */}
              <line x1="16" y1="156" x2="454" y2="156" stroke="#e2e8f0" strokeWidth="1" />
              <text x="18" y="171" className="fill-slate-700 text-[9.5px] font-semibold">
                1D Cross-Section (Step Jump j = {activeMetric.prevJump} px):
              </text>
              <text x="452" y="171" textAnchor="end" className="fill-slate-600 text-[9.5px] font-mono">
                r = {activeMetric.prevRf} + ({activeMetric.kernel}−1)·{activeMetric.prevJump} = {activeMetric.rf}
              </text>

              {(() => {
                const stripW = 416;
                const cellW = Math.min(28, stripW / crossCols);
                const startX = 235 - (crossCols * cellW) / 2;
                return (
                  <g>
                    {Array.from({ length: crossCols }).map((_, idx) => {
                      const inSpan = idx >= crossStart && idx <= crossEnd;
                      const isTap = tapPositions.includes(idx);
                      return (
                        <rect
                          key={`xs-${idx}`}
                          x={startX + idx * cellW}
                          y="179"
                          width={cellW - 2}
                          height="20"
                          rx="2.5"
                          fill={isTap ? '#0d9488' : inSpan ? '#bfdbfe' : '#f8fafc'}
                          stroke={isTap ? '#0f766e' : inSpan ? '#2563eb' : '#cbd5e1'}
                          strokeWidth="1"
                        />
                      );
                    })}
                    {tapPositions.slice(0, -1).map((pos, idx) => {
                      const x1 = startX + pos * cellW + (cellW - 2) / 2;
                      const x2 = startX + tapPositions[idx + 1] * cellW + (cellW - 2) / 2;
                      return (
                        <path
                          key={`arc-${idx}`}
                          d={`M ${x1} 201 Q ${(x1 + x2) / 2} 218 ${x2} 201`}
                          fill="none"
                          stroke="#d97706"
                          strokeWidth="1.4"
                        />
                      );
                    })}
                  </g>
                );
              })()}
            </svg>
          </div>

          {/* Bottom Recursive Math + Weight Comparison Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 shrink-0">
            <div className="rounded-md border border-slate-200 bg-white px-3 py-1.5 flex items-center justify-between text-[12px] text-slate-800">
              <MathInline latex="r_l = r_{l-1} + (k_l - 1)\,j_{l-1}" />
              <span className="font-mono text-[11.5px] font-semibold text-amber-800 tabular-nums">
                j = {activeMetric.jump} px
              </span>
            </div>
            <div className="rounded-md border border-teal-200 bg-teal-50/50 px-3 py-1.5 text-[12px] text-teal-950 flex items-center justify-between tabular-nums">
              <span>Conv weights/ch:</span>
              <span className="font-mono font-semibold">
                {convWeightsPerChan} vs. {equivSingleWeights} ({savingsPct}% fewer)
              </span>
            </div>
          </div>
        </div>

        {/* Right Zone (5 cols): 15×15 Input Image Footprint Grid */}
        <div className="lg:col-span-5 flex flex-col items-center justify-between rounded-lg border border-slate-200 bg-white p-3 gap-2">
          <div className="w-full flex items-center justify-between text-[12.5px] text-slate-800">
            <span className="font-semibold">
              Input Footprint at <strong className="text-blue-700">{activeMetric.name}</strong>
            </span>
            <span className="font-mono text-[12px] font-bold text-teal-800 tabular-nums">
              RF = {activeMetric.rf}×{activeMetric.rf} px
            </span>
          </div>

          <div className="flex-1 flex items-center justify-center min-h-0">
            <div
              className="grid grid-cols-15 gap-[2px] bg-slate-100 p-1.5 rounded-md border border-slate-200"
              role="grid"
              aria-label={`15 by 15 input grid showing ${activeMetric.rf} by ${activeMetric.rf} receptive field`}
            >
              {Array.from({ length: inputSize }).map((_, r) =>
                Array.from({ length: inputSize }).map((__, c) => {
                  const inRf =
                    r >= centerIdx - leftSpan &&
                    r <= centerIdx + rightSpan &&
                    c >= centerIdx - leftSpan &&
                    c <= centerIdx + rightSpan;
                  const isCenter = r === centerIdx && c === centerIdx;

                  let cellClass = 'bg-white border border-slate-200/80';
                  if (isCenter) {
                    cellClass = 'bg-teal-600 ring-1 ring-teal-800';
                  } else if (inRf) {
                    if (footprintMode === 'theoretical') {
                      cellClass = 'bg-blue-500/85';
                    } else {
                      const dr = r - effCenter;
                      const dc = c - effCenter;
                      const sigma = Math.max(0.85, activeMetric.rf / 3.4);
                      const weight = Math.exp(-(dr * dr + dc * dc) / (2 * sigma * sigma));
                      cellClass =
                        weight > 0.72
                          ? 'bg-blue-700'
                          : weight > 0.45
                          ? 'bg-blue-500'
                          : weight > 0.22
                          ? 'bg-blue-300'
                          : 'bg-blue-100';
                    }
                  }

                  return <div key={`${r}-${c}`} className={`h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-[2px] ${cellClass}`} />;
                })
              )}
            </div>
          </div>

          <div className="w-full flex items-center justify-between text-[11.5px] text-slate-600 border-t border-slate-100 pt-1.5 tabular-nums">
            <span>
              {footprintMode === 'erf'
                ? 'Center pixels carry the most gradient paths'
                : 'Blue = theoretical support · Teal = center'}
            </span>
            {activeMetric.rf > inputSize && (
              <span className="font-mono text-amber-800 font-semibold">
                Exceeds 15×15
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
