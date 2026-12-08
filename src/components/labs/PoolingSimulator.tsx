import React, { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { MathInline } from '../math/MathFormula';

const DEFAULT_FEATURE_MAP = [
  [1, 3, 2, 0],
  [4, 8, 5, 1],
  [2, 1, 7, 3],
  [0, 6, 4, 2],
];

const GRID_COLS_MAP: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
};

export const PoolingSimulator: React.FC = () => {
  const [matrix, setMatrix] = useState<number[][]>(() =>
    DEFAULT_FEATURE_MAP.map((r) => [...r])
  );
  const [poolSize, setPoolSize] = useState<2 | 3>(2);
  const [stride, setStride] = useState<1 | 2>(2);
  const [selectedOut, setSelectedOut] = useState<[number, number]>([0, 0]);

  const H = matrix.length;
  const outDim = Math.floor((H - poolSize) / stride) + 1;

  const { maxOutput, avgOutput } = useMemo(() => {
    const maxRes: number[][] = [];
    const avgRes: number[][] = [];
    for (let i = 0; i < outDim; i++) {
      const maxRow: number[] = [];
      const avgRow: number[] = [];
      for (let j = 0; j < outDim; j++) {
        const vals: number[] = [];
        for (let m = 0; m < poolSize; m++) {
          for (let n = 0; n < poolSize; n++) {
            vals.push(matrix[i * stride + m][j * stride + n]);
          }
        }
        maxRow.push(Math.max(...vals));
        const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
        avgRow.push(Number(avg.toFixed(2)));
      }
      maxRes.push(maxRow);
      avgRes.push(avgRow);
    }
    return { maxOutput: maxRes, avgOutput: avgRes };
  }, [matrix, poolSize, stride, outDim]);

  const activeRow = Math.min(selectedOut[0], outDim - 1);
  const activeCol = Math.min(selectedOut[1], outDim - 1);
  const winTop = activeRow * stride;
  const winLeft = activeCol * stride;

  const windowValues: number[] = [];
  for (let m = 0; m < poolSize; m++) {
    for (let n = 0; n < poolSize; n++) {
      windowValues.push(matrix[winTop + m][winLeft + n]);
    }
  }
  const activeMaxVal = maxOutput[activeRow]?.[activeCol] ?? 0;
  const activeAvgVal = avgOutput[activeRow]?.[activeCol] ?? 0;
  const reductionPct = Math.round((1 - (outDim * outDim) / (H * H)) * 100);

  const cycleCell = (r: number, c: number) => {
    setMatrix((prev) =>
      prev.map((row, ri) =>
        row.map((v, ci) => (ri === r && ci === c ? (v + 1) % 10 : v))
      )
    );
  };

  const getQuadrantBg = (r: number, c: number) => {
    if (poolSize !== 2 || stride !== 2) return 'bg-white border-slate-200 text-slate-800';
    if (r < 2 && c < 2) return 'bg-blue-50/90 border-blue-200 text-slate-900';
    if (r < 2 && c >= 2) return 'bg-teal-50/90 border-teal-200 text-slate-900';
    if (r >= 2 && c < 2) return 'bg-amber-50/90 border-amber-200 text-slate-900';
    return 'bg-indigo-50/90 border-indigo-200 text-slate-900';
  };

  return (
    <div className="flex flex-col h-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 gap-2 overflow-y-auto thin-scroll">
      {/* Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2 shrink-0">
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-700">
          <label className="flex items-center gap-1.5">
            Window
            <select
              value={poolSize}
              onChange={(e) => {
                const sz = Number(e.target.value) as 2 | 3;
                setPoolSize(sz);
                if (sz === 3) setStride(1);
                setSelectedOut([0, 0]);
              }}
              className="rounded border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-900"
            >
              <option value={2}>2×2</option>
              <option value={3}>3×3</option>
            </select>
          </label>
          <label className="flex items-center gap-1.5">
            Stride
            <select
              value={stride}
              onChange={(e) => {
                setStride(Number(e.target.value) as 1 | 2);
                setSelectedOut([0, 0]);
              }}
              className="rounded border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-900"
            >
              <option value={1}>S = 1</option>
              {poolSize === 2 && <option value={2}>S = 2</option>}
            </select>
          </label>
          <span className="hidden sm:inline-block font-mono text-[11px] text-slate-600 tabular-nums">
            4×4 → {outDim}×{outDim} (−{reductionPct}% spatial cells · 0 params)
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setMatrix(DEFAULT_FEATURE_MAP.map((r) => [...r]));
            setPoolSize(2);
            setStride(2);
            setSelectedOut([0, 0]);
          }}
          className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          aria-label="Reset pooling map"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {/* Unified Simulation + Side-by-Side Max vs Avg Diagram */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row items-stretch justify-between gap-3 py-1">
        {/* Input Feature Map (4x4) */}
        <div className="flex-[1.05] min-w-0 flex flex-col items-center justify-between rounded-lg border border-slate-200 bg-slate-50/40 p-2.5">
          <div className="flex items-center justify-between w-full px-1 mb-1 shrink-0">
            <span className="text-xs font-semibold text-slate-900">
              Input Map (<MathInline latex="4 \times 4" />)
            </span>
            <span className="text-[11px] text-slate-500">Click cell to edit</span>
          </div>

          <div className="flex-1 min-h-0 flex items-center justify-center">
            <div className="grid grid-cols-4 gap-1.5 bg-slate-100 p-2 rounded-lg border border-slate-200 shadow-2xs">
              {matrix.map((row, r) =>
                row.map((val, c) => {
                  const inWin =
                    r >= winTop && r < winTop + poolSize && c >= winLeft && c < winLeft + poolSize;
                  const isMaxWinner = inWin && val === activeMaxVal;
                  return (
                    <button
                      key={`${r}-${c}`}
                      type="button"
                      onClick={() => cycleCell(r, c)}
                      title="Click to increment activation (0–9)"
                      className={`h-12 w-12 sm:h-13 sm:w-13 rounded-md font-mono text-base tabular-nums flex items-center justify-center transition-colors cursor-pointer border ${
                        isMaxWinner
                          ? 'bg-blue-600 border-blue-700 text-white font-bold ring-2 ring-blue-300 shadow-xs'
                          : inWin
                          ? 'bg-blue-100 border-blue-400 text-blue-950 font-bold ring-1 ring-blue-300'
                          : `${getQuadrantBg(r, c)} font-semibold hover:border-blue-400`
                      }`}
                    >
                      {val}
                    </button>
                  );
                })
              )}
            </div>
          </div>

          <span className="mt-1 text-[11px] font-mono text-slate-600 tabular-nums shrink-0">
            Active {poolSize}×{poolSize} window at rows {winTop}–{winTop + poolSize - 1}, cols{' '}
            {winLeft}–{winLeft + poolSize - 1}
          </span>
        </div>

        <ArrowRight className="hidden lg:block h-4 w-4 text-slate-400 shrink-0 self-center" />

        {/* Max Pooling Side-by-Side Panel */}
        <div className="flex-1 min-w-0 flex flex-col items-center justify-between rounded-lg border border-blue-200 bg-blue-50/40 p-2.5">
          <div className="flex items-center justify-between w-full px-1 mb-1 shrink-0">
            <span className="text-xs font-semibold text-blue-950">
              Max Pool ({poolSize}×{poolSize}, S={stride})
            </span>
            <span className="font-mono text-[11px] text-blue-700 tabular-nums">
              {outDim}×{outDim}
            </span>
          </div>

          <div className="flex-1 min-h-0 flex items-center justify-center">
            <div
              className={`grid ${GRID_COLS_MAP[outDim] ?? 'grid-cols-2'} gap-1.5 bg-white p-2 rounded-lg border border-blue-200 shadow-2xs`}
            >
              {maxOutput.map((row, i) =>
                row.map((val, j) => {
                  const active = i === activeRow && j === activeCol;
                  return (
                    <button
                      key={`max-${i}-${j}`}
                      type="button"
                      onClick={() => setSelectedOut([i, j])}
                      title={`Inspect Max Pool window (${i}, ${j})`}
                      className={`h-13 min-w-[3.25rem] sm:h-14 sm:min-w-[3.5rem] px-2 rounded-md font-mono text-base tabular-nums flex items-center justify-center transition-colors cursor-pointer border ${
                        active
                          ? 'bg-blue-600 border-blue-700 text-white font-bold ring-2 ring-blue-300 shadow-xs'
                          : 'bg-blue-50/60 border-blue-200 text-blue-950 font-semibold hover:bg-blue-100'
                      }`}
                    >
                      {val}
                    </button>
                  );
                })
              )}
            </div>
          </div>

          <div className="mt-1 text-[11px] text-blue-900 font-mono text-center tabular-nums shrink-0">
            <MathInline latex={`\\max(${windowValues.join(',\\,')}) = ${activeMaxVal}`} /> · Retains peak
          </div>
        </div>

        {/* Average Pooling Side-by-Side Panel */}
        <div className="flex-1 min-w-0 flex flex-col items-center justify-between rounded-lg border border-teal-200 bg-teal-50/40 p-2.5">
          <div className="flex items-center justify-between w-full px-1 mb-1 shrink-0">
            <span className="text-xs font-semibold text-teal-950">
              Avg Pool ({poolSize}×{poolSize}, S={stride})
            </span>
            <span className="font-mono text-[11px] text-teal-700 tabular-nums">
              {outDim}×{outDim}
            </span>
          </div>

          <div className="flex-1 min-h-0 flex items-center justify-center">
            <div
              className={`grid ${GRID_COLS_MAP[outDim] ?? 'grid-cols-2'} gap-1.5 bg-white p-2 rounded-lg border border-teal-200 shadow-2xs`}
            >
              {avgOutput.map((row, i) =>
                row.map((val, j) => {
                  const active = i === activeRow && j === activeCol;
                  return (
                    <button
                      key={`avg-${i}-${j}`}
                      type="button"
                      onClick={() => setSelectedOut([i, j])}
                      title={`Inspect Avg Pool window (${i}, ${j})`}
                      className={`h-13 min-w-[3.25rem] sm:h-14 sm:min-w-[3.5rem] px-2 rounded-md font-mono text-base tabular-nums flex items-center justify-center transition-colors cursor-pointer border ${
                        active
                          ? 'bg-teal-600 border-teal-700 text-white font-bold ring-2 ring-teal-300 shadow-xs'
                          : 'bg-teal-50/60 border-teal-200 text-teal-950 font-semibold hover:bg-teal-100'
                      }`}
                    >
                      {val}
                    </button>
                  );
                })
              )}
            </div>
          </div>

          <div className="mt-1 text-[11px] text-teal-900 font-mono text-center tabular-nums shrink-0">
            <MathInline
              latex={`\\frac{${windowValues.join('+')}}{${windowValues.length}} = ${activeAvgVal}`}
            />{' '}
            · Smooths energy
          </div>
        </div>
      </div>

      {/* Bottom Spatial Formula Strip */}
      <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700 shrink-0 tabular-nums">
        <span>
          Click any output cell on <strong>Max Pool</strong> or <strong>Avg Pool</strong> to inspect its receptive window on the Input Map
        </span>
        <span className="font-mono text-slate-800">
          <MathInline latex={`H_{\\text{out}} = \\lfloor(4-${poolSize})/${stride}\\rfloor+1 = ${outDim}`} />
        </span>
      </div>
    </div>
  );
};
