import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Database, Pause, Play, RotateCcw, StepForward } from 'lucide-react';
import { MathInline, RichMathText } from '../math/MathFormula';

type BatchSize = 1 | 16 | 64 | 128;

interface ForwardNode {
  id: string;
  symbolLatex: string;
  title: string;
  opLabel: string;
  c: number;
  h: number;
  w: number;
  isVector?: boolean;
  isLogits?: boolean;
  latex: string;
  summary: string;
  previewLabel: string;
  previewVals: string[];
  accent: 'slate' | 'blue' | 'teal' | 'indigo';
}

const FORWARD_NODES: ForwardNode[] = [
  {
    id: 'a0',
    symbolLatex: 'A^{(0)} = X',
    title: 'Input Tensor',
    opLabel: 'Normalized RGB',
    c: 3,
    h: 32,
    w: 32,
    latex: 'A^{(0)} = X \\in \\mathbb{R}^{N \\times 3 \\times 32 \\times 32}',
    summary: 'Raw normalized pixel batch enters the network as tensor $A^{(0)}$.',
    previewLabel: 'Sample R-slice',
    previewVals: ['0.82', '0.79', '0.14', '0.91', '0.64', '0.11'],
    accent: 'slate',
  },
  {
    id: 'a1',
    symbolLatex: 'A^{(1)}',
    title: 'Block 1 Output',
    opLabel: 'Conv₁(3→16) → ReLU → Pool',
    c: 16,
    h: 16,
    w: 16,
    latex: 'A^{(1)} = \\mathrm{Pool}\\!\\left(\\sigma(W^{(1)} * A^{(0)} + b^{(1)})\\right)',
    summary: '16 edge filters convolve $A^{(0)}$, ReLU zeros negative matches, and 2×2 Pool halves spatial size.',
    previewLabel: 'Active feature values',
    previewVals: ['1.42', '0.00', '2.18', '0.95', '0.00', '1.74'],
    accent: 'blue',
  },
  {
    id: 'a2',
    symbolLatex: 'A^{(2)}',
    title: 'Block 2 Output',
    opLabel: 'Conv₂(16→32) → ReLU → Pool',
    c: 32,
    h: 8,
    w: 8,
    latex: 'A^{(2)} = \\mathrm{Pool}\\!\\left(\\sigma(W^{(2)} * A^{(1)} + b^{(2)})\\right)',
    summary: '32 deeper filters compose Block 1 edges into object parts and motifs at 8×8 resolution.',
    previewLabel: 'Mid-level motif map',
    previewVals: ['2.65', '1.12', '0.00', '3.04', '0.48', '0.00'],
    accent: 'teal',
  },
  {
    id: 'h',
    symbolLatex: '\\mathbf{h}',
    title: 'Pooled Vector',
    opLabel: 'Flatten / GAP',
    c: 2048,
    h: 1,
    w: 1,
    isVector: true,
    latex: '\\mathbf{h} = \\mathrm{vec}(A^{(2)}) \\in \\mathbb{R}^{N \\times 2048}',
    summary: 'Collapses spatial dimensions of $A^{(2)}$ into a 2,048-D descriptor vector ready for classification.',
    previewLabel: 'Embedding components',
    previewVals: ['0.94', '1.88', '0.02', '2.15', '0.41', '1.07'],
    accent: 'blue',
  },
  {
    id: 'z',
    symbolLatex: '\\mathbf{z}',
    title: 'Class Logits',
    opLabel: 'FC (2048 → 10)',
    c: 10,
    h: 1,
    w: 1,
    isVector: true,
    isLogits: true,
    latex: '\\mathbf{z} = W_{\\text{fc}}\\mathbf{h} + \\mathbf{b}_{\\text{fc}} \\in \\mathbb{R}^{N \\times 10}',
    summary: 'Linear projection computes unnormalized class scores $\\mathbf{z}$ before Softmax & Cross-Entropy loss.',
    previewLabel: 'Top class logits',
    previewVals: ['Cat: +3.4', 'Dog: +1.1', 'Fox: +0.3', 'Car: -1.8', 'Ship: -2.4', 'Bird: -0.6'],
    accent: 'indigo',
  },
];

// Total model weight memory for this compact CNN: Conv1 (448) + Conv2 (4640) + FC (20490) = 25,578 params (~0.098 MB FP32)
const MODEL_WEIGHT_MB = (25578 * 4) / (1024 * 1024);

function formatMB(mb: number): string {
  if (mb >= 1) return `${mb.toFixed(2)} MB`;
  return `${(mb * 1024).toFixed(1)} KB`;
}

export const ForwardPropLab: React.FC = () => {
  const [batchSize, setBatchSize] = useState<BatchSize>(64);
  const [activeIdx, setActiveIdx] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => {
        if (prev >= FORWARD_NODES.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 950);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const nodeMemories = useMemo(() => {
    return FORWARD_NODES.map((n) => {
      const elementsPerSample = n.c * n.h * n.w;
      const mb = (batchSize * elementsPerSample * 4) / (1024 * 1024);
      return { id: n.id, symbolLatex: n.symbolLatex, elementsPerSample, mb };
    });
  }, [batchSize]);

  const active = FORWARD_NODES[activeIdx];
  const cachedNodesCount = activeIdx + 1;
  const totalCachedMB = nodeMemories
    .slice(0, cachedNodesCount)
    .reduce((sum, item) => sum + item.mb, 0);
  const maxNodeMB = Math.max(...nodeMemories.map((m) => m.mb), 0.001);

  const shapeString = (n: ForwardNode) =>
    n.isVector ? `(${batchSize}, ${n.c})` : `(${batchSize}, ${n.c}, ${n.h}, ${n.w})`;

  return (
    <div className="flex flex-col h-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 gap-2.5 overflow-y-auto thin-scroll">
      {/* Top Bar: Batch Size N + Playback */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2 shrink-0">
        <div className="flex items-center gap-2.5">
          <span className="text-[13px] font-medium text-slate-700">Batch Size N:</span>
          <div className="inline-flex rounded-md bg-slate-100 p-0.5">
            {([1, 16, 64, 128] as BatchSize[]).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setBatchSize(n)}
                className={`px-2.5 py-1 rounded text-[13px] font-mono font-semibold transition-colors cursor-pointer ${
                  batchSize === n
                    ? 'bg-white text-blue-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                N={n}
              </button>
            ))}
          </div>
          <span className="hidden md:inline-flex items-center gap-1.5 text-[12.5px] font-mono text-teal-800 ml-1 tabular-nums">
            <Database className="h-4 w-4 text-teal-700" />
            Cached Activations: <strong>{formatMB(totalCachedMB)}</strong> vs. Weights:{' '}
            <strong>{formatMB(MODEL_WEIGHT_MB)}</strong>
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (isPlaying) {
                setIsPlaying(false);
              } else {
                if (activeIdx >= FORWARD_NODES.length - 1) setActiveIdx(0);
                setIsPlaying(true);
              }
            }}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
              isPlaying
                ? 'bg-slate-200 text-slate-800 hover:bg-slate-300'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isPlaying ? 'Pause' : 'Run Forward'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setActiveIdx((prev) => (prev + 1) % FORWARD_NODES.length);
            }}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[13px] font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <StepForward className="h-3.5 w-3.5" />
            Step
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setActiveIdx(0);
            }}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[13px] font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
            aria-label="Reset forward pass"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Upper Composition Graph: A^(0) -> A^(1) -> A^(2) -> h -> z */}
      <div className="overflow-x-auto pb-0.5 thin-scroll shrink-0">
        <div className="flex items-stretch justify-between gap-1.5 min-w-[680px]">
          {FORWARD_NODES.map((node, idx) => {
            const isSel = idx === activeIdx;
            const isCached = idx <= activeIdx;
            return (
              <React.Fragment key={node.id}>
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveIdx(idx);
                  }}
                  className={`flex-1 flex flex-col justify-between rounded-lg border px-3 py-2 text-left transition-all cursor-pointer ${
                    isSel
                      ? node.isLogits
                        ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-200 shadow-2xs'
                        : 'border-blue-600 bg-blue-50/70 ring-2 ring-blue-200 shadow-2xs'
                      : isCached
                      ? 'border-teal-300 bg-teal-50/35 hover:border-teal-400'
                      : 'border-slate-200 bg-slate-50/50 opacity-75 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5 w-full">
                    <span className="text-[15px] font-bold text-slate-950">
                      <MathInline latex={node.symbolLatex} />
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                        isSel
                          ? 'bg-blue-600 text-white'
                          : isCached
                          ? 'bg-teal-100 text-teal-900'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {isSel ? 'Active' : isCached ? 'Cached' : 'Pending'}
                    </span>
                  </div>

                  <div className="mt-1 text-[13.5px] font-semibold text-slate-900 truncate">
                    {node.title}
                  </div>
                  <div className="text-[11.5px] text-slate-600 truncate">{node.opLabel}</div>
                  <div className="mt-1 font-mono text-[12px] font-semibold text-blue-800 tabular-nums">
                    {shapeString(node)}
                  </div>
                </button>
                {idx < FORWARD_NODES.length - 1 && (
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 self-center transition-colors ${
                      idx < activeIdx ? 'text-teal-600' : 'text-slate-300'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Lower 2-Column Clean Inspector: Active Step + Activation Cache Memory */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
        {/* Left: Active Layer Composition & Live Value Slice */}
        <div className="lg:col-span-6 flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/50 p-3 gap-2">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-[15px] font-bold text-slate-900">
                Step {activeIdx + 1}/{FORWARD_NODES.length}: {active.title} (
                <MathInline latex={active.symbolLatex} />)
              </h4>
              <span className="font-mono text-[13px] font-semibold text-blue-700 tabular-nums">
                {shapeString(active)}
              </span>
            </div>
            <p className="mt-1 text-[14px] text-slate-700 leading-snug">
              <RichMathText text={active.summary} />
            </p>
          </div>

          <div className="rounded-md border border-blue-200 bg-white px-3 py-2 text-center text-[17px] text-slate-900 overflow-x-auto thin-scroll">
            <MathInline latex={active.latex} />
          </div>

          <div className="rounded-md border border-slate-200 bg-white px-3 py-2">
            <div className="text-[12px] font-semibold text-slate-700 mb-1.5">
              {active.previewLabel}:
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 font-mono text-[12.5px] tabular-nums">
              {active.previewVals.map((val, i) => (
                <div
                  key={i}
                  className={`rounded border px-1.5 py-1 text-center font-semibold ${
                    active.isLogits && i === 0
                      ? 'border-indigo-300 bg-indigo-50 text-indigo-900'
                      : val === '0.00'
                      ? 'border-slate-200 bg-slate-100 text-slate-400'
                      : 'border-teal-200 bg-teal-50/60 text-teal-950'
                  }`}
                >
                  {val}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Intermediate Activation Caching Footprint */}
        <div className="lg:col-span-6 flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-3 gap-2">
          <div className="flex items-center justify-between shrink-0">
            <span className="text-[14px] font-semibold text-slate-900">
              GPU Activation Cache (FP32, Batch N={batchSize})
            </span>
            <span className="font-mono text-[13px] font-semibold text-teal-800 tabular-nums">
              Total Cached: {formatMB(totalCachedMB)}
            </span>
          </div>

          <div className="flex-1 min-h-0 flex flex-col justify-center gap-2">
            {nodeMemories.map((mem, idx) => {
              const isSel = idx === activeIdx;
              const isCached = idx <= activeIdx;
              const barPct = Math.max(3, Math.round((mem.mb / maxNodeMB) * 100));
              const fill = FORWARD_NODES[idx].isLogits
                ? '#4f46e5'
                : isSel
                ? '#2563eb'
                : isCached
                ? '#0d9488'
                : '#cbd5e1';

              return (
                <button
                  key={mem.id}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveIdx(idx);
                  }}
                  className={`flex items-center gap-3 rounded px-2.5 py-1 text-left transition-colors cursor-pointer ${
                    isSel ? 'bg-blue-50/70 ring-1 ring-blue-300' : 'hover:bg-slate-50'
                  }`}
                >
                  <span className="w-24 text-[13.5px] font-semibold text-slate-900 shrink-0">
                    <MathInline latex={mem.symbolLatex} />
                  </span>
                  <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="flex-1 h-3 rounded bg-slate-100">
                    <rect x="0" y="0" width={barPct} height="10" rx="2.5" fill={fill} />
                  </svg>
                  <span className="w-22 text-right font-mono text-[13px] font-semibold text-slate-800 tabular-nums shrink-0">
                    {formatMB(mem.mb)}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded border border-teal-200/80 bg-teal-50/40 px-3 py-1.5 text-[12.5px] text-teal-950 shrink-0">
            At N={batchSize}, cached tensors ({formatMB(totalCachedMB)}) exceed model weights (
            {formatMB(MODEL_WEIGHT_MB)}) by{' '}
            <strong>{Math.max(1, Math.round(totalCachedMB / MODEL_WEIGHT_MB))}×</strong> during training.
          </div>
        </div>
      </div>
    </div>
  );
};
