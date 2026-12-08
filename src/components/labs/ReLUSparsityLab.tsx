import React, { useMemo, useState } from 'react';
import { ArrowRight, AlertTriangle, RotateCcw, Sparkles } from 'lucide-react';
import { MathInline } from '../math/MathFormula';

const BASE_FEATURE_MAP = [
  [2.4, -1.5, 0.8, 1.9],
  [-0.4, 3.1, -2.2, 0.6],
  [1.1, -0.9, 1.7, -1.4],
  [-2.6, 0.5, 2.2, -0.7],
];

const LEAKY_ALPHA = 0.05;

export const ReLUSparsityLab: React.FC = () => {
  const [baseGrid, setBaseGrid] = useState<number[][]>(() =>
    BASE_FEATURE_MAP.map((r) => [...r])
  );
  const [bias, setBias] = useState<number>(0);
  const [useLeaky, setUseLeaky] = useState<boolean>(false);

  const cycleBaseCell = (r: number, c: number) => {
    const steps = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.1];
    setBaseGrid((prev) =>
      prev.map((row, ri) =>
        row.map((val, ci) => {
          if (ri !== r || ci !== c) return val;
          const idx = steps.findIndex((s) => Math.abs(s - val) < 0.25);
          return steps[(idx + 1) % steps.length];
        })
      )
    );
  };

  const cells = useMemo(() => {
    return baseGrid.map((row) =>
      row.map((z0) => {
        const z = Number((z0 + bias).toFixed(2));
        const a = useLeaky ? (z >= 0 ? z : LEAKY_ALPHA * z) : Math.max(0, z);
        const grad = z > 0 ? 1 : useLeaky ? LEAKY_ALPHA : 0;
        return { z, a, grad };
      })
    );
  }, [baseGrid, bias, useLeaky]);

  const flat = cells.flat();
  const activeCount = flat.filter((c) => c.z > 0).length;
  const zeroedCount = flat.filter((c) => !useLeaky && c.z <= 0).length;
  const passingGradCount = flat.filter((c) => c.grad > 0).length;
  const sparsityPct = Math.round((zeroedCount / flat.length) * 100);
  const isDeadLayer = !useLeaky && activeCount === 0;

  return (
    <div className="flex flex-col h-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 gap-2 overflow-y-auto thin-scroll">
      {/* Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-100 pb-2 shrink-0">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <label className="flex items-center gap-2 font-medium text-slate-800 tabular-nums">
            <span>
              Bias Shift <MathInline latex={`b = ${bias >= 0 ? `+${bias.toFixed(2)}` : bias.toFixed(2)}`} />
            </span>
            <input
              type="range"
              min={-3.5}
              max={2.0}
              step={0.25}
              value={bias}
              onChange={(e) => setBias(Number(e.target.value))}
              className="w-32 accent-blue-600"
            />
          </label>

          <div className="inline-flex rounded-md border border-slate-200 bg-slate-100 p-0.5">
            <button
              type="button"
              onClick={() => setUseLeaky(false)}
              className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                !useLeaky
                  ? 'bg-white text-blue-700 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Standard ReLU
            </button>
            <button
              type="button"
              onClick={() => setUseLeaky(true)}
              className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                useLeaky
                  ? 'bg-white text-teal-700 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Leaky ReLU (α=0.05)
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setUseLeaky(false);
              setBias(-3.25);
            }}
            className="inline-flex items-center gap-1.5 rounded-md border border-rose-300 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-800 hover:bg-rose-100 transition-colors cursor-pointer"
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            Trigger Dead ReLU
          </button>
          <button
            type="button"
            onClick={() => {
              setBaseGrid(BASE_FEATURE_MAP.map((r) => [...r]));
              setBias(0);
              setUseLeaky(false);
            }}
            className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            aria-label="Reset feature map"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Main 3-Stage Spatial Maps: Z+b -> Forward Sparse A -> Backward Gradient Mask */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row items-stretch justify-between gap-2.5 py-1">
        {/* Matrix 1: Pre-Activation Z + b */}
        <div className="flex-1 min-w-0 flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/40 p-2.5">
          <div className="flex items-center justify-between mb-1.5 shrink-0">
            <span className="text-xs font-semibold text-slate-900">
              1. Pre-Activation <MathInline latex="Z + b" />
            </span>
            <span className="text-[11px] text-slate-500">Click cell to edit</span>
          </div>

          <div className="flex-1 min-h-0 grid grid-cols-4 gap-1.5 content-center">
            {cells.map((row, r) =>
              row.map((cell, c) => (
                <button
                  key={`z-${r}-${c}`}
                  type="button"
                  onClick={() => cycleBaseCell(r, c)}
                  title="Click to cycle pre-activation value"
                  className={`h-13 sm:h-14 rounded-md border font-mono text-sm font-semibold tabular-nums flex items-center justify-center transition-colors cursor-pointer ${
                    cell.z > 0
                      ? 'bg-blue-50 border-blue-300 text-blue-950 hover:border-blue-500'
                      : 'bg-rose-50/80 border-rose-200 text-rose-800 hover:border-rose-400'
                  }`}
                >
                  {cell.z >= 0 ? `+${cell.z.toFixed(1)}` : cell.z.toFixed(1)}
                </button>
              ))
            )}
          </div>

          <span className="mt-1.5 text-[11px] font-mono text-slate-600 text-center tabular-nums shrink-0">
            {activeCount}/16 positive · {16 - activeCount}/16 non-positive
          </span>
        </div>

        <ArrowRight className="hidden lg:block h-4 w-4 text-slate-400 shrink-0 self-center" />

        {/* Matrix 2: Forward Output A */}
        <div className="flex-1 min-w-0 flex flex-col justify-between rounded-lg border border-teal-200 bg-teal-50/35 p-2.5">
          <div className="flex items-center justify-between mb-1.5 shrink-0">
            <span className="text-xs font-semibold text-teal-950">
              2. Forward Output <MathInline latex="A = f(Z+b)" />
            </span>
            <span className="font-mono text-[11px] font-semibold text-teal-800 tabular-nums">
              {useLeaky ? '0% clamped' : `${sparsityPct}% sparse`}
            </span>
          </div>

          <div className="flex-1 min-h-0 grid grid-cols-4 gap-1.5 content-center">
            {cells.map((row, r) =>
              row.map((cell, c) => {
                const isClamped = !useLeaky && cell.z <= 0;
                return (
                  <div
                    key={`a-${r}-${c}`}
                    className={`h-13 sm:h-14 rounded-md border font-mono text-sm tabular-nums flex items-center justify-center ${
                      isClamped
                        ? 'bg-slate-200/80 border-slate-300 text-slate-400 font-medium'
                        : cell.z > 0
                        ? 'bg-white border-teal-300 text-teal-900 font-bold shadow-2xs'
                        : 'bg-amber-50 border-amber-200 text-amber-900 font-semibold'
                    }`}
                  >
                    {cell.a.toFixed(2)}
                  </div>
                );
              })
            )}
          </div>

          <span className="mt-1.5 text-[11px] font-mono text-teal-800 text-center tabular-nums shrink-0">
            {useLeaky
              ? 'Negative units retain α(Z+b) response'
              : `${zeroedCount} negative units clamped to 0.00`}
          </span>
        </div>

        <ArrowRight className="hidden lg:block h-4 w-4 text-slate-400 shrink-0 self-center" />

        {/* Matrix 3: Backward Gradient Mask ∂A/∂Z */}
        <div className="flex-1 min-w-0 flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/40 p-2.5">
          <div className="flex items-center justify-between mb-1.5 shrink-0">
            <span className="text-xs font-semibold text-slate-900">
              3. Backprop Mask <MathInline latex="\partial A / \partial Z" />
            </span>
            <span
              className={`font-mono text-[11px] font-semibold tabular-nums ${
                isDeadLayer ? 'text-rose-700' : 'text-emerald-700'
              }`}
            >
              {passingGradCount}/16 pass grad
            </span>
          </div>

          <div className="flex-1 min-h-0 grid grid-cols-4 gap-1.5 content-center">
            {cells.map((row, r) =>
              row.map((cell, c) => (
                <div
                  key={`g-${r}-${c}`}
                  className={`h-13 sm:h-14 rounded-md border font-mono text-sm tabular-nums flex items-center justify-center ${
                    cell.grad === 1
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold'
                      : cell.grad > 0
                      ? 'bg-amber-50 border-amber-300 text-amber-900 font-semibold'
                      : 'bg-rose-50 border-rose-300 text-rose-700 font-semibold'
                  }`}
                >
                  {cell.grad.toFixed(2)}
                </div>
              ))
            )}
          </div>

          <span className="mt-1.5 text-[11px] font-mono text-slate-600 text-center tabular-nums shrink-0">
            {isDeadLayer
              ? 'All gradients = 0 → weights frozen'
              : useLeaky
              ? 'Non-zero α = 0.05 prevents dead neurons'
              : 'Gradient = 1 where A > 0; blocked where A = 0'}
          </span>
        </div>
      </div>

      {/* Diagnostic Footer Bar */}
      <div
        className={`rounded-lg border px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 shrink-0 text-xs ${
          isDeadLayer
            ? 'border-rose-300 bg-rose-50 text-rose-950'
            : useLeaky && activeCount === 0
            ? 'border-amber-300 bg-amber-50 text-amber-950'
            : 'border-slate-200 bg-slate-50 text-slate-800'
        }`}
      >
        <div className="flex items-center gap-2 font-medium">
          {isDeadLayer ? (
            <>
              <AlertTriangle className="h-4 w-4 text-rose-700 shrink-0" />
              <span>
                Dead ReLU State: <MathInline latex="Z+b \le 0" /> across all positions — gradient{' '}
                <MathInline latex="\partial L / \partial W = 0" /> blocks updates permanently.
              </span>
            </>
          ) : useLeaky ? (
            <>
              <Sparkles className="h-4 w-4 text-teal-700 shrink-0" />
              <span>
                Leaky ReLU Recovery: Negative units pass slope <MathInline latex="\alpha = 0.05" />, keeping backpropagation alive.
              </span>
            </>
          ) : (
            <span>
              Sparse Feature Map: <MathInline latex={`${sparsityPct}\\%`} /> of units silenced cleanly while active units pass unattenuated gradient{' '}
              <MathInline latex="f'(z)=1" />.
            </span>
          )}
        </div>
        <span className="font-mono text-[11px] text-slate-600 shrink-0">
          <MathInline latex="\Delta W = -\eta\,(\delta \odot f'(Z+b))\,X" />
        </span>
      </div>
    </div>
  );
};
