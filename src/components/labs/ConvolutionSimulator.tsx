import React, { useEffect, useMemo, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, RotateCcw } from 'lucide-react';
import { MathInline } from '../math/MathFormula';

const INPUT_PRESETS: Record<string, { label: string; matrix: number[][] }> = {
  edge_6x6: {
    label: '6×6 Vertical Edge',
    matrix: [
      [10, 10, 10, 0, 0, 0],
      [10, 10, 10, 0, 0, 0],
      [10, 10, 10, 0, 0, 0],
      [10, 10, 10, 0, 0, 0],
      [10, 10, 10, 0, 0, 0],
      [10, 10, 10, 0, 0, 0],
    ],
  },
  square_6x6: {
    label: '6×6 Bright Box',
    matrix: [
      [0, 0, 0, 0, 0, 0],
      [0, 8, 8, 8, 8, 0],
      [0, 8, 8, 8, 8, 0],
      [0, 8, 8, 8, 8, 0],
      [0, 8, 8, 8, 8, 0],
      [0, 0, 0, 0, 0, 0],
    ],
  },
  cross_6x6: {
    label: '6×6 Cross Pattern',
    matrix: [
      [0, 0, 9, 9, 0, 0],
      [0, 0, 9, 9, 0, 0],
      [9, 9, 9, 9, 9, 9],
      [9, 9, 9, 9, 9, 9],
      [0, 0, 9, 9, 0, 0],
      [0, 0, 9, 9, 0, 0],
    ],
  },
  diagonal_6x6: {
    label: '6×6 Diagonal Step',
    matrix: [
      [9, 9, 9, 1, 1, 1],
      [9, 9, 1, 1, 1, 1],
      [9, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 9, 9],
      [1, 1, 1, 9, 9, 9],
      [1, 1, 9, 9, 9, 9],
    ],
  },
};

const KERNEL_PRESETS: Record<string, { label: string; kernel: number[][] }> = {
  sobel_x: {
    label: 'Sobel X (3×3)',
    kernel: [
      [-1, 0, 1],
      [-2, 0, 2],
      [-1, 0, 1],
    ],
  },
  sobel_y: {
    label: 'Sobel Y (3×3)',
    kernel: [
      [-1, -2, -1],
      [0, 0, 0],
      [1, 2, 1],
    ],
  },
  laplacian: {
    label: 'Laplacian Edge (3×3)',
    kernel: [
      [0, -1, 0],
      [-1, 4, -1],
      [0, -1, 0],
    ],
  },
  sharpen: {
    label: 'Sharpen (3×3)',
    kernel: [
      [0, -1, 0],
      [-1, 5, -1],
      [0, -1, 0],
    ],
  },
  box_blur: {
    label: 'Box Sum (3×3)',
    kernel: [
      [1, 1, 1],
      [1, 1, 1],
      [1, 1, 1],
    ],
  },
};

export const ConvolutionSimulator: React.FC = () => {
  const [inputKey, setInputKey] = useState<string>('edge_6x6');
  const [inputMatrix, setInputMatrix] = useState<number[][]>(INPUT_PRESETS.edge_6x6.matrix);
  const [kernelKey, setKernelKey] = useState<string>('sobel_x');
  const [kernel, setKernel] = useState<number[][]>(KERNEL_PRESETS.sobel_x.kernel);
  const [stride, setStride] = useState<number>(1);
  const [padding, setPadding] = useState<number>(0);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const H = inputMatrix.length;
  const W = inputMatrix[0].length;
  const K = kernel.length;

  const paddedInput = useMemo(() => {
    const pH = H + 2 * padding;
    const pW = W + 2 * padding;
    const mat: number[][] = Array.from({ length: pH }, () => Array(pW).fill(0));
    for (let r = 0; r < H; r++) {
      for (let c = 0; c < W; c++) {
        mat[r + padding][c + padding] = inputMatrix[r][c];
      }
    }
    return mat;
  }, [inputMatrix, H, W, padding]);

  const outH = Math.max(1, Math.floor((H + 2 * padding - K) / stride) + 1);
  const outW = Math.max(1, Math.floor((W + 2 * padding - K) / stride) + 1);
  const isValidConfig = H + 2 * padding >= K && W + 2 * padding >= K;
  const totalSteps = isValidConfig ? outH * outW : 0;

  const clampedStep = totalSteps > 0 ? Math.min(stepIdx, totalSteps - 1) : 0;
  const activeOutRow = totalSteps > 0 ? Math.floor(clampedStep / outW) : 0;
  const activeOutCol = totalSteps > 0 ? clampedStep % outW : 0;
  const winTop = activeOutRow * stride;
  const winLeft = activeOutCol * stride;

  const outputMatrix = useMemo(() => {
    if (!isValidConfig) return [];
    const out: number[][] = [];
    for (let i = 0; i < outH; i++) {
      const row: number[] = [];
      for (let j = 0; j < outW; j++) {
        let sum = 0;
        for (let m = 0; m < K; m++) {
          for (let n = 0; n < K; n++) {
            sum += paddedInput[i * stride + m][j * stride + n] * kernel[m][n];
          }
        }
        row.push(sum);
      }
      out.push(row);
    }
    return out;
  }, [paddedInput, kernel, K, outH, outW, stride, isValidConfig]);

  useEffect(() => {
    if (!isPlaying || totalSteps === 0) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % totalSteps);
    }, 900);
    return () => window.clearInterval(timer);
  }, [isPlaying, totalSteps]);

  const handleSelectInput = (key: string) => {
    setInputKey(key);
    setInputMatrix(INPUT_PRESETS[key].matrix.map((r) => [...r]));
    setStepIdx(0);
    setIsPlaying(false);
  };

  const handleSelectKernel = (key: string) => {
    setKernelKey(key);
    setKernel(KERNEL_PRESETS[key].kernel.map((r) => [...r]));
    setStepIdx(0);
    setIsPlaying(false);
  };

  const cycleInputCell = (r: number, c: number) => {
    setInputMatrix((prev) =>
      prev.map((row, ri) =>
        row.map((val, ci) => (ri === r && ci === c ? (val >= 10 ? 0 : val + 2) : val))
      )
    );
  };

  const cycleKernelCell = (m: number, n: number) => {
    const cycle = [-2, -1, 0, 1, 2, 4, 5];
    setKernel((prev) =>
      prev.map((row, mi) =>
        row.map((val, ni) => {
          if (mi !== m || ni !== n) return val;
          const idx = cycle.indexOf(val);
          return cycle[(idx + 1) % cycle.length];
        })
      )
    );
  };

  const activeProducts = useMemo(() => {
    if (!isValidConfig) return [];
    const list: { x: number; w: number; prod: number }[] = [];
    for (let m = 0; m < K; m++) {
      for (let n = 0; n < K; n++) {
        const x = paddedInput[winTop + m][winLeft + n];
        const w = kernel[m][n];
        list.push({ x, w, prod: x * w });
      }
    }
    return list;
  }, [isValidConfig, K, paddedInput, winTop, winLeft, kernel]);

  const currentSum = activeProducts.reduce((acc, item) => acc + item.prod, 0);

  const gridColsClass = (cols: number): string => {
    const map: Record<number, string> = {
      1: 'grid-cols-1',
      2: 'grid-cols-2',
      3: 'grid-cols-3',
      4: 'grid-cols-4',
      5: 'grid-cols-5',
      6: 'grid-cols-6',
      7: 'grid-cols-7',
      8: 'grid-cols-8',
      9: 'grid-cols-9',
      10: 'grid-cols-10',
      11: 'grid-cols-11',
      12: 'grid-cols-12',
    };
    return map[cols] ?? 'grid-cols-6';
  };

  const getInputCellSizeClass = () => {
    if (padding === 0) return 'h-9 w-9 sm:h-10 sm:w-10 text-sm';
    if (padding === 1) return 'h-8 w-8 sm:h-[34px] sm:w-[34px] text-[13px]';
    return 'h-7 w-7 text-xs';
  };

  const getOutputCellSizeClass = () => {
    if (outW <= 4) return 'h-11 min-w-[2.75rem] sm:h-12 sm:min-w-[3rem] text-sm';
    if (outW === 5) return 'h-10 min-w-[2.5rem] text-sm';
    return 'h-8 min-w-[2.15rem] sm:h-9 sm:min-w-[2.35rem] text-xs';
  };

  const getPixelBgClass = (val: number) => {
    if (val >= 9) return 'bg-slate-300/80';
    if (val >= 6) return 'bg-slate-200/85';
    if (val >= 2) return 'bg-slate-100';
    return 'bg-white';
  };

  return (
    <div className="flex flex-col h-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 gap-2 overflow-y-auto thin-scroll">
      {/* Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2 shrink-0">
        <div className="flex flex-wrap items-center gap-2.5">
          <label className="text-xs font-medium text-slate-700 flex items-center gap-1.5">
            Input
            <select
              value={inputKey}
              onChange={(e) => handleSelectInput(e.target.value)}
              className="rounded border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-900"
            >
              {Object.entries(INPUT_PRESETS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-medium text-slate-700 flex items-center gap-1.5">
            Kernel
            <select
              value={kernelKey}
              onChange={(e) => handleSelectKernel(e.target.value)}
              className="rounded border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-900"
            >
              {Object.entries(KERNEL_PRESETS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <label className="flex items-center gap-1.5 text-slate-700 font-medium tabular-nums">
            <span>Stride S={stride}</span>
            <input
              type="range"
              min={1}
              max={3}
              value={stride}
              onChange={(e) => {
                setStride(Number(e.target.value));
                setStepIdx(0);
              }}
              className="w-16 accent-blue-600"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-700 font-medium tabular-nums">
            <span>Pad P={padding}</span>
            <input
              type="range"
              min={0}
              max={2}
              value={padding}
              onChange={(e) => {
                setPadding(Number(e.target.value));
                setStepIdx(0);
              }}
              className="w-16 accent-teal-600"
            />
          </label>
        </div>
      </div>

      {/* Enlarged Main Matrix Grids */}
      <div className="flex-1 flex flex-wrap lg:flex-nowrap items-center justify-evenly gap-3 lg:gap-4 min-h-0 py-1">
        {/* Input Pixel Grid */}
        <div className="flex flex-col items-center">
          <div className="text-xs sm:text-[13px] font-semibold text-slate-800 mb-1.5 tabular-nums">
            Input Pixels (<MathInline latex={`${paddedInput.length} \\times ${paddedInput[0].length}`} />)
          </div>
          <div
            className={`grid ${gridColsClass(paddedInput[0].length)} gap-1 bg-slate-100 p-2 rounded-lg border border-slate-200 shadow-2xs`}
          >
            {paddedInput.map((row, r) =>
              row.map((val, c) => {
                const isPad =
                  r < padding || r >= H + padding || c < padding || c >= W + padding;
                const inWin =
                  isValidConfig &&
                  r >= winTop &&
                  r < winTop + K &&
                  c >= winLeft &&
                  c < winLeft + K;
                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    disabled={isPad}
                    onClick={() => !isPad && cycleInputCell(r - padding, c - padding)}
                    title={isPad ? 'Zero padding' : 'Click to edit pixel intensity'}
                    className={`${getInputCellSizeClass()} flex items-center justify-center rounded font-mono tabular-nums transition-colors cursor-pointer disabled:cursor-default ${
                      inWin
                        ? 'bg-blue-600 text-white font-bold ring-2 ring-blue-300 shadow-2xs'
                        : isPad
                        ? 'bg-slate-200/70 text-slate-400 border border-dashed border-slate-300'
                        : `${getPixelBgClass(val)} text-slate-900 font-semibold border border-slate-300/90 hover:border-blue-500`
                    }`}
                  >
                    {val}
                  </button>
                );
              })
            )}
          </div>
          <span className="mt-1 text-[11px] text-slate-500">Click pixel to edit intensity</span>
        </div>

        <span className="hidden lg:inline-flex items-center justify-center text-xl font-bold text-slate-400 select-none">
          ★
        </span>

        {/* 3x3 Kernel Matrix */}
        <div className="flex flex-col items-center">
          <div className="text-xs sm:text-[13px] font-semibold text-teal-800 mb-1.5 tabular-nums">
            Kernel <MathInline latex={`W\\;(${K} \\times ${K})`} />
          </div>
          <div
            className={`grid ${gridColsClass(K)} gap-1.5 bg-teal-50/90 p-2.5 rounded-lg border border-teal-200 shadow-2xs`}
          >
            {kernel.map((row, m) =>
              row.map((w, n) => (
                <button
                  key={`${m}-${n}`}
                  type="button"
                  onClick={() => cycleKernelCell(m, n)}
                  title="Click to cycle weight"
                  className="h-12 w-12 sm:h-14 sm:w-14 flex items-center justify-center rounded-md bg-white border border-teal-300 text-base font-mono font-bold text-teal-900 hover:bg-teal-100 hover:border-teal-400 tabular-nums transition-colors cursor-pointer shadow-2xs"
                >
                  {w}
                </button>
              ))
            )}
          </div>
          <span className="mt-1 text-[11px] text-slate-500">Click weight to edit</span>
        </div>

        <span className="hidden lg:inline-flex items-center justify-center text-xl font-bold text-slate-400 select-none">
          =
        </span>

        {/* Output Feature Map Result */}
        <div className="flex flex-col items-center">
          <div className="text-xs sm:text-[13px] font-semibold text-slate-900 mb-1.5 tabular-nums">
            Result Map <MathInline latex="Y" /> ({isValidConfig ? <MathInline latex={`${outH} \\times ${outW}`} /> : 'Invalid'})
          </div>
          {isValidConfig ? (
            <div
              className={`grid ${gridColsClass(outW)} gap-1.5 bg-slate-100 p-2 rounded-lg border border-slate-200 shadow-2xs`}
            >
              {outputMatrix.map((row, i) =>
                row.map((val, j) => {
                  const isActive = i === activeOutRow && j === activeOutCol;
                  return (
                    <button
                      key={`${i}-${j}`}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setStepIdx(i * outW + j);
                      }}
                      title={`Jump to Y(${i}, ${j})`}
                      className={`${getOutputCellSizeClass()} px-1.5 flex items-center justify-center rounded-md font-mono tabular-nums transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-teal-600 text-white font-bold ring-2 ring-teal-300 shadow-xs'
                          : val > 0
                          ? 'bg-teal-50 text-teal-950 font-semibold border border-teal-200 hover:bg-teal-100'
                          : val < 0
                          ? 'bg-amber-50 text-amber-950 font-semibold border border-amber-200 hover:bg-amber-100'
                          : 'bg-white text-slate-700 font-medium border border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {val}
                    </button>
                  );
                })
              )}
            </div>
          ) : (
            <div className="rounded border border-amber-300 bg-amber-50 p-2.5 text-xs text-amber-900">
              Increase padding or reduce kernel size so <MathInline latex="H + 2P \ge K" />.
            </div>
          )}
          <div className="mt-1.5 text-xs font-mono text-slate-600 tabular-nums">
            <MathInline
              latex={`\\lfloor(${H}+2(${padding})-${K})/${stride}\\rfloor+1=${outH}`}
            />
          </div>
        </div>
      </div>

      {/* Step-by-Step Multiplication Breakdown + Playback */}
      <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 flex flex-col gap-1.5 shrink-0">
        <div className="w-full text-[13px] text-slate-800 leading-relaxed break-words tabular-nums">
          <MathInline
            latex={`Y(${activeOutRow},${activeOutCol}) = ${activeProducts
              .map((p) => `(${p.x} \\times ${p.w})`)
              .join(' + ')} = ${currentSum}`}
          />
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-slate-200/80 pt-1.5">
          <span className="text-[11px] font-mono text-slate-600 tabular-nums">
            {totalSteps > 0
              ? `Position ${clampedStep + 1} / ${totalSteps} (row ${activeOutRow}, col ${activeOutCol})`
              : 'No valid positions'}
          </span>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              disabled={totalSteps === 0}
              onClick={() => {
                setIsPlaying(false);
                setStepIdx((prev) => (prev - 1 + totalSteps) % Math.max(1, totalSteps));
              }}
              className="p-1.5 rounded border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
              aria-label="Previous step"
            >
              <SkipBack className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              disabled={totalSteps === 0}
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1 px-3 py-1 rounded bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 disabled:opacity-40 cursor-pointer"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isPlaying ? 'Pause' : 'Animate'}
            </button>
            <button
              type="button"
              disabled={totalSteps === 0}
              onClick={() => {
                setIsPlaying(false);
                setStepIdx((prev) => (prev + 1) % Math.max(1, totalSteps));
              }}
              className="p-1.5 rounded border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
              aria-label="Next step"
            >
              <SkipForward className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setStepIdx(0);
              }}
              className="p-1.5 rounded border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label="Reset simulation"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
