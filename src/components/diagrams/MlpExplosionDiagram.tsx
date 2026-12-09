import React, { useEffect, useState } from 'react';
import { MoveDiagonal2, Pause, Play, RotateCcw, StepForward } from 'lucide-react';

type PatternPosition = 'top-left' | 'bottom-right';

// 5x5 input grid cells; L-shaped edge motif moves cleanly between top-left and bottom-right
const MOTIF_CELLS: Record<PatternPosition, Set<string>> = {
  'top-left': new Set(['0,0', '1,0', '2,0', '2,1', '2,2']),
  'bottom-right': new Set(['2,2', '3,2', '4,2', '4,3', '4,4']),
};

// Highlighted flattened 1D representative indices (0..9) illustrating spatial disruption on shift
const FLATTENED_ACTIVE_INDICES: Record<PatternPosition, number[]> = {
  'top-left': [0, 2, 4, 5],
  'bottom-right': [5, 7, 8, 9],
};

// 3x3 valid convolution output responses when the 3x3 L-edge filter scans the 5x5 grid
function computeResponseScore(row: number, col: number, pos: PatternPosition): number {
  const targetRow = pos === 'top-left' ? 0 : 2;
  const targetCol = pos === 'top-left' ? 0 : 2;
  if (row === targetRow && col === targetCol) return 0.98;
  const manhattan = Math.abs(row - targetRow) + Math.abs(col - targetCol);
  if (manhattan === 1) return 0.34;
  if (manhattan === 2) return 0.14;
  return 0.04;
}

const SHARED_KERNEL_WEIGHTS = [
  ['+1', '0', '-1'],
  ['+1', '0', '-1'],
  ['+1', '+1', '+1'],
];

export const MlpExplosionDiagram: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [scanStep, setScanStep] = useState<number>(0);
  const [patternPos, setPatternPos] = useState<PatternPosition>('top-left');

  const handleToggleSimulation = () => {
    setIsPlaying((prev) => {
      const next = !prev;
      if (next) {
        setScanStep((step) => (step + 1) % 9);
      }
      return next;
    });
  };

  const handleReset = () => {
    setIsPlaying(false);
    setScanStep(0);
    setPatternPos('top-left');
  };

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setScanStep((prev) => (prev + 1) % 9);
    }, 850);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const activeRow = Math.floor(scanStep / 3);
  const activeCol = scanStep % 3;
  const activeMotif = MOTIF_CELLS[patternPos];
  const activeFlatIndices = FLATTENED_ACTIVE_INDICES[patternPos];
  const currentScore = computeResponseScore(activeRow, activeCol, patternPos);
  const isStrongMatch = currentScore >= 0.9;

  // Coordinates for the animated 3x3 sliding window over the 5x5 grid (x=472, y=50, cell=18, gap=2)
  const windowOffsetX = activeCol * 20;
  const windowOffsetY = activeRow * 20;
  const activeWindowRightX = 472 + windowOffsetX + 58;
  const activeWindowCenterY = 50 + windowOffsetY + 29;

  // Active output cell center in the 3x3 Feature Map (x=726, y=56, cell=26, gap=3)
  const activeOutX = 726 + activeCol * 29;
  const activeOutY = 56 + activeRow * 29;

  const hiddenYs = [58, 84, 110, 136, 162];
  const flatYs = Array.from({ length: 10 }, (_, idx) => 48 + idx * 14);

  return (
    <div className="flex flex-col h-full w-full min-h-0">
      {/* Compact Interactive Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 shrink-0 print:hidden">
        <div className="flex items-center gap-2 text-[11.5px] text-slate-600 tabular-nums">
          <span className="font-semibold text-slate-800">
            Scan Pos ({activeRow}, {activeCol})
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span>
            Kernel Response:{' '}
            <strong className={isStrongMatch ? 'text-blue-700 font-semibold' : 'text-slate-700'}>
              {currentScore.toFixed(2)}
            </strong>
          </span>
          <span aria-hidden="true" className="hidden md:inline text-slate-300">
            ·
          </span>
          <span className="hidden md:inline text-slate-500">
            Edge motif: {patternPos === 'top-left' ? 'Top-Left' : 'Bottom-Right'}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleToggleSimulation}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isPlaying
                ? 'border-slate-200 bg-slate-100 text-slate-800 hover:bg-slate-200'
                : 'border-blue-600 bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            {isPlaying ? 'Pause' : 'Start Simulation'}
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setScanStep((prev) => (prev + 1) % 9);
            }}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <StepForward className="h-3 w-3" />
            Step
          </button>

          <button
            type="button"
            onClick={() =>
              setPatternPos((prev) => (prev === 'top-left' ? 'bottom-right' : 'top-left'))
            }
            className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-medium text-blue-800 hover:bg-blue-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MoveDiagonal2 className="h-3 w-3" />
            Shift Motif
          </button>

          <button
            type="button"
            onClick={handleReset}
            title="Reset animation to initial state"
            aria-label="Reset animation to initial state"
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        </div>
      </div>

      {/* Animated Dual-Panel SVG Visualization */}
      <div className="flex-1 min-h-0 flex items-center justify-center">
        <svg viewBox="0 0 880 246" className="w-full h-full">
          <defs>
            <marker
              id="arrow-mlp-amber"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto"
            >
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#d97706" />
            </marker>
            <marker
              id="arrow-cnn-teal"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto"
            >
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0d9488" />
            </marker>
          </defs>

          {/* ==================== LEFT PANEL: DENSE MLP ==================== */}
          <rect
            x="4"
            y="4"
            width="426"
            height="238"
            rx="8"
            fill="#fffaf5"
            stroke="#fdba74"
            strokeWidth="1.2"
          />
          <text
            x="217"
            y="22"
            textAnchor="middle"
            className="fill-amber-950 text-[11.5px] font-semibold"
          >
            Dense MLP: Flattens 2D Grid · 150,528,000 Weights
          </text>

          {/* 5x5 Input Grid (MLP side) */}
          <text x="58" y="40" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-medium">
            2D Input Grid
          </text>
          {Array.from({ length: 5 }, (_, r) =>
            Array.from({ length: 5 }, (_, c) => {
              const isMotif = activeMotif.has(`${r},${c}`);
              return (
                <rect
                  key={`mlp-in-${r}-${c}`}
                  x={19 + c * 16}
                  y={48 + r * 16}
                  width="14"
                  height="14"
                  rx="2"
                  fill={isMotif ? '#f59e0b' : '#fff'}
                  stroke={isMotif ? '#b45309' : '#cbd5e1'}
                  strokeWidth={isMotif ? '1.3' : '0.9'}
                  className="transition-colors duration-200"
                />
              );
            })
          )}
          <text x="58" y="144" textAnchor="middle" className="fill-amber-900 text-[9px] font-mono">
            224×224×3
          </text>
          <text x="58" y="157" textAnchor="middle" className="fill-slate-600 text-[9px]">
            2D adjacency lost
          </text>
          <text x="58" y="169" textAnchor="middle" className="fill-slate-600 text-[9px]">
            upon flattening
          </text>

          {/* Flatten Arrow */}
          <line
            x1="103"
            y1="88"
            x2="132"
            y2="88"
            stroke="#d97706"
            strokeWidth="1.8"
            markerEnd="url(#arrow-mlp-amber)"
          />
          <text x="117" y="79" textAnchor="middle" className="fill-amber-800 text-[9px] font-mono">
            Flatten
          </text>

          {/* 1D Flattened Strip (10 representative slots) */}
          <text x="148" y="40" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-medium">
            1D Vector
          </text>
          {flatYs.map((fy, idx) => {
            const isActive = activeFlatIndices.includes(idx);
            const isPulsed = isActive && scanStep % activeFlatIndices.length === activeFlatIndices.indexOf(idx);
            return (
              <rect
                key={`flat-${idx}`}
                x="141"
                y={fy}
                width="14"
                height="11"
                rx="2"
                fill={isActive ? (isPulsed ? '#d97706' : '#fbbf24') : '#ffffff'}
                stroke={isActive ? '#b45309' : '#cbd5e1'}
                strokeWidth={isActive ? '1.3' : '0.9'}
              />
            );
          })}

          {/* All-to-All Dense Wires (50 lines + active pulses) */}
          {flatYs.map((fy, i) =>
            hiddenYs.map((hy, j) => {
              const isActiveSource = activeFlatIndices.includes(i);
              const pulseActive = isActiveSource && (i + j + scanStep) % 2 === 0;
              return (
                <line
                  key={`wire-${i}-${j}`}
                  x1="157"
                  y1={fy + 5.5}
                  x2="288"
                  y2={hy}
                  stroke={isActiveSource ? (pulseActive ? '#d97706' : '#f59e0b') : '#fed7aa'}
                  strokeWidth={isActiveSource ? (pulseActive ? '1.45' : '1.0') : '0.75'}
                  strokeOpacity={isActiveSource ? (pulseActive ? '0.95' : '0.55') : '0.7'}
                />
              );
            })
          )}

          {/* Hidden Layer Neurons */}
          <text x="297" y="40" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-medium">
            1,000 Neurons
          </text>
          {hiddenYs.map((hy, j) => (
            <circle
              key={`hid-${j}`}
              cx="297"
              cy={hy}
              r="8.5"
              fill={scanStep % 5 === j ? '#fef3c7' : '#fff'}
              stroke="#d97706"
              strokeWidth="1.5"
            />
          ))}
          <text x="297" y="183" textAnchor="middle" className="fill-slate-500 text-[9px] font-mono">
            ⋮
          </text>

          {/* MLP Metric Callout */}
          <rect x="318" y="54" width="102" height="122" rx="6" fill="#fff" stroke="#f59e0b" />
          <text x="369" y="75" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-mono">
            150,528 × 1,000
          </text>
          <text x="369" y="96" textAnchor="middle" className="fill-red-700 text-[12px] font-mono font-bold">
            150.5M
          </text>
          <text x="369" y="110" textAnchor="middle" className="fill-red-700 text-[9.5px] font-medium">
            dense weights
          </text>
          <line x1="328" y1="121" x2="410" y2="121" stroke="#fde68a" />
          <text x="369" y="137" textAnchor="middle" className="fill-amber-900 text-[9px] font-semibold">
            {patternPos === 'top-left' ? 'Upper wires fire' : 'Lower wires fire'}
          </text>
          <text x="369" y="151" textAnchor="middle" className="fill-slate-600 text-[8.5px]">
            Must re-learn edge
          </text>
          <text x="369" y="163" textAnchor="middle" className="fill-slate-600 text-[8.5px]">
            at every coordinate
          </text>

          {/* Bottom Parameter Scale Bar (MLP) */}
          <text x="20" y="205" className="fill-amber-950 text-[9.5px] font-medium">
            First-Layer Weight Memory (float32)
          </text>
          <text x="414" y="205" textAnchor="end" className="fill-red-700 text-[10px] font-mono font-bold">
            602.1 MB (100% scale)
          </text>
          <rect x="20" y="213" width="394" height="11" rx="3" fill="#ffedd5" stroke="#fdba74" />
          <rect x="20" y="213" width="394" height="11" rx="3" fill="#d97706" />
          <text x="20" y="235" className="fill-slate-600 text-[8.5px]">
            Severe memory bloat &amp; overfitting risk
          </text>

          {/* ==================== RIGHT PANEL: CONV2D LAYER ==================== */}
          <rect
            x="450"
            y="4"
            width="426"
            height="238"
            rx="8"
            fill="#f5f9ff"
            stroke="#93c5fd"
            strokeWidth="1.2"
          />
          <text
            x="663"
            y="22"
            textAnchor="middle"
            className="fill-blue-950 text-[11.5px] font-semibold"
          >
            CNN Conv2d: Sliding Shared Kernel · 1,792 Weights
          </text>

          {/* 5x5 Input Grid (CNN side - 2D topology intact) */}
          <text x="521" y="40" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-medium">
            2D Grid Preserved (5×5)
          </text>
          {Array.from({ length: 5 }, (_, r) =>
            Array.from({ length: 5 }, (_, c) => {
              const isMotif = activeMotif.has(`${r},${c}`);
              const inWindow =
                r >= activeRow && r < activeRow + 3 && c >= activeCol && c < activeCol + 3;
              return (
                <rect
                  key={`cnn-in-${r}-${c}`}
                  x={472 + c * 20}
                  y={50 + r * 20}
                  width="18"
                  height="18"
                  rx="2.5"
                  fill={isMotif ? '#2563eb' : inWindow ? '#ccfbf1' : '#ffffff'}
                  stroke={isMotif ? '#1d4ed8' : inWindow ? '#0d9488' : '#cbd5e1'}
                  strokeWidth={isMotif || inWindow ? '1.2' : '0.9'}
                  className="transition-colors duration-200"
                />
              );
            })
          )}

          {/* Animated Sliding 3x3 Receptive Field Frame */}
          <rect
            x="471"
            y="49"
            width="60"
            height="60"
            rx="4"
            fill="#0d9488"
            fillOpacity="0.12"
            stroke="#0d9488"
            strokeWidth="2.4"
            style={{
              transform: `translate(${windowOffsetX}px, ${windowOffsetY}px)`,
              transition: 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
          <text x="521" y="164" textAnchor="middle" className="fill-teal-800 text-[9px] font-mono">
            Active 3×3 Patch ({activeRow},{activeCol})
          </text>
          <text x="521" y="177" textAnchor="middle" className="fill-slate-600 text-[8.5px]">
            Local receptive field scans smoothly
          </text>

          {/* Dynamic Connection Rays: Sliding Window -> Shared 3x3 Kernel */}
          <line
            x1={activeWindowRightX}
            y1={50 + windowOffsetY + 8}
            x2="612"
            y2="72"
            stroke="#0d9488"
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
          <line
            x1={activeWindowRightX}
            y1={50 + windowOffsetY + 50}
            x2="612"
            y2="132"
            stroke="#0d9488"
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
          <line
            x1={activeWindowRightX}
            y1={activeWindowCenterY}
            x2="610"
            y2="102"
            stroke="#0d9488"
            strokeWidth="1.8"
            markerEnd="url(#arrow-cnn-teal)"
          />

          {/* Shared 3x3 Kernel Box */}
          <text x="644" y="59" textAnchor="middle" className="fill-teal-900 text-[9.5px] font-semibold">
            Shared Kernel W
          </text>
          <rect
            x="612"
            y="68"
            width="64"
            height="64"
            rx="6"
            fill="#f0fdfa"
            stroke="#0d9488"
            strokeWidth="1.8"
          />
          {SHARED_KERNEL_WEIGHTS.map((rowVals, kr) =>
            rowVals.map((val, kc) => (
              <g key={`k-${kr}-${kc}`}>
                <rect
                  x={617 + kc * 18}
                  y={73 + kr * 18}
                  width="16"
                  height="16"
                  rx="2"
                  fill={val === '+1' ? '#ccfbf1' : val === '-1' ? '#f1f5f9' : '#ffffff'}
                  stroke="#5eead4"
                  strokeWidth="0.9"
                />
                <text
                  x={625 + kc * 18}
                  y={84 + kr * 18}
                  textAnchor="middle"
                  className="fill-teal-950 text-[8.5px] font-mono font-semibold"
                >
                  {val}
                </text>
              </g>
            ))
          )}
          <text x="644" y="148" textAnchor="middle" className="fill-teal-800 text-[9px] font-mono font-semibold">
            28 weights × 64
          </text>
          <text x="644" y="161" textAnchor="middle" className="fill-blue-800 text-[9.5px] font-mono font-bold">
            = 1,792 total
          </text>

          {/* Beam: Shared Kernel -> Active Cell in Output Feature Map */}
          <line
            x1="676"
            y1="100"
            x2={activeOutX - 2}
            y2={activeOutY + 13}
            stroke="#0d9488"
            strokeWidth="1.8"
            markerEnd="url(#arrow-cnn-teal)"
          />

          {/* 3x3 Output Feature Map */}
          <text x="770" y="40" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-medium">
            Feature Map (3×3)
          </text>
          {Array.from({ length: 3 }, (_, r) =>
            Array.from({ length: 3 }, (_, c) => {
              const score = computeResponseScore(r, c, patternPos);
              const isCursor = r === activeRow && c === activeCol;
              const isPeak = score >= 0.9;
              return (
                <g key={`out-${r}-${c}`}>
                  <rect
                    x={726 + c * 29}
                    y={56 + r * 29}
                    width="26"
                    height="26"
                    rx="3"
                    fill={isPeak ? '#2563eb' : score > 0.25 ? '#dbeafe' : '#ffffff'}
                    stroke={isCursor ? '#0d9488' : isPeak ? '#1d4ed8' : '#cbd5e1'}
                    strokeWidth={isCursor ? '2.4' : '1.1'}
                    className="transition-colors duration-200"
                  />
                  <text
                    x={739 + c * 29}
                    y={72 + r * 29}
                    textAnchor="middle"
                    className={`text-[8.5px] font-mono font-semibold ${
                      isPeak ? 'fill-white' : 'fill-slate-700'
                    }`}
                  >
                    {score.toFixed(2)}
                  </text>
                </g>
              );
            })
          )}
          <text x="770" y="159" textAnchor="middle" className="fill-blue-800 text-[9px] font-semibold">
            {patternPos === 'top-left' ? 'Peak at (0, 0)' : 'Peak shifts to (2, 2)'}
          </text>
          <text x="770" y="172" textAnchor="middle" className="fill-teal-800 text-[8.5px]">
            Translation equivariant!
          </text>

          {/* Bottom Parameter Scale Bar (CNN) */}
          <text x="472" y="205" className="fill-blue-950 text-[9.5px] font-medium">
            First-Layer Weight Memory (84,000× smaller)
          </text>
          <text x="858" y="205" textAnchor="end" className="fill-blue-700 text-[10px] font-mono font-bold">
            0.007 MB (0.0012%)
          </text>
          <rect x="472" y="213" width="386" height="11" rx="3" fill="#e2e8f0" stroke="#cbd5e1" />
          {/* Proportional tiny blue marker bar */}
          <rect x="472" y="213" width="4" height="11" rx="1.5" fill="#2563eb" />
          <text x="472" y="235" className="fill-slate-600 text-[8.5px]">
            Same 1,792 weights reused across every image coordinate
          </text>
        </svg>
      </div>
    </div>
  );
};
