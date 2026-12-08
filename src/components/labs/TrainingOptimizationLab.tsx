import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Pause, Play, RotateCcw, StepForward } from 'lucide-react';
import { MathInline } from '../math/MathFormula';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

type BatchSize = 16 | 32 | 64 | 128;
type ScheduleKind = 'constant' | 'step' | 'cosine';
type RegKind = 'dropout_wd' | 'none';

const TOTAL_EPOCHS = 30;
const BASE_LR = 0.01;

const BATCH_CYCLE_STEPS = [
  { id: 0, label: '1. zero_grad()', detail: 'Clear stale weight gradients from prior batch' },
  { id: 1, label: '2. forward()', detail: 'Compute logits z = f(X; θ) & cache activations' },
  { id: 2, label: '3. loss(z, y)', detail: 'Evaluate Cross-Entropy scalar loss L' },
  { id: 3, label: '4. backward()', detail: 'Backpropagate ∂L/∂W through Conv & FC layers' },
  { id: 4, label: '5. step()', detail: 'Apply θ ← θ − ηₜ · Δθ update' },
];

export const TrainingOptimizationLab: React.FC = () => {
  const [batchSize, setBatchSize] = useState<BatchSize>(32);
  const [schedule, setSchedule] = useState<ScheduleKind>('cosine');
  const [reg, setReg] = useState<RegKind>('dropout_wd');
  const [currentEpoch, setCurrentEpoch] = useState<number>(20);
  const [activeCycleStep, setActiveCycleStep] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveCycleStep((s) => (s + 1) % BATCH_CYCLE_STEPS.length);
      setCurrentEpoch((prev) => {
        if (prev >= TOTAL_EPOCHS) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 320);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const { data, bestEpoch, bestValAcc } = useMemo(() => {
    const pts: {
      epoch: number;
      lr: number;
      trainLoss: number;
      valLoss: number;
      valAcc: number;
    }[] = [];

    // Smaller batch size adds stochastic noise but slightly better implicit regularization
    const noiseAmp = batchSize === 16 ? 0.055 : batchSize === 32 ? 0.032 : batchSize === 64 ? 0.016 : 0.008;
    const updatesPerEpochFactor = batchSize === 16 ? 1.18 : batchSize === 32 ? 1.05 : batchSize === 64 ? 0.94 : 0.84;
    const overfitRate = reg === 'none' ? (batchSize >= 64 ? 0.031 : 0.024) : 0.0025;

    let minValLoss = Infinity;
    let bestEp = 1;
    let bestAcc = 0;

    for (let ep = 1; ep <= TOTAL_EPOCHS; ep++) {
      let lr = BASE_LR;
      if (schedule === 'step') {
        if (ep > 20) lr = BASE_LR * 0.1;
        else if (ep > 10) lr = BASE_LR * 0.35;
      } else if (schedule === 'cosine') {
        lr = BASE_LR * (0.05 + 0.95 * 0.5 * (1 + Math.cos((Math.PI * (ep - 1)) / TOTAL_EPOCHS)));
      }

      const scheduleGain = schedule === 'cosine' ? 1.08 : schedule === 'step' ? 1.04 : 0.95;
      const noise = Math.sin(ep * 2.1 + batchSize) * noiseAmp * (lr / BASE_LR);
      const valNoise = Math.cos(ep * 1.7 + batchSize) * noiseAmp * 0.9 * (lr / BASE_LR);

      const trainLoss = Math.max(
        0.05,
        2.05 * Math.exp(-0.15 * updatesPerEpochFactor * scheduleGain * ep) + 0.07 + noise
      );

      const lateInstability = schedule === 'constant' && ep > 18 ? 0.045 * Math.sin(ep * 1.9) : 0;
      const overfitStart = reg === 'none' ? 9 : 18;
      const valLoss = Math.max(
        0.12,
        2.08 * Math.exp(-0.138 * updatesPerEpochFactor * scheduleGain * ep) +
          0.14 +
          Math.max(0, ep - overfitStart) * overfitRate +
          valNoise +
          lateInstability
      );

      const accPenalty = reg === 'none' && ep > 11 ? (ep - 11) * 0.72 : 0;
      const scheduleAccBonus = schedule === 'cosine' ? 2.4 : schedule === 'step' ? 1.6 : 0;
      const valAcc = Math.min(
        96.4,
        Math.max(
          15,
          93.5 * (1 - Math.exp(-0.145 * updatesPerEpochFactor * ep)) +
            scheduleAccBonus -
            accPenalty -
            Math.abs(valNoise) * 18
        )
      );

      if (valLoss < minValLoss) {
        minValLoss = valLoss;
        bestEp = ep;
        bestAcc = valAcc;
      }

      pts.push({
        epoch: ep,
        lr: Number(lr.toFixed(4)),
        trainLoss: Number(trainLoss.toFixed(3)),
        valLoss: Number(valLoss.toFixed(3)),
        valAcc: Number(valAcc.toFixed(1)),
      });
    }

    return {
      data: pts,
      bestEpoch: bestEp,
      bestValAcc: Number(bestAcc.toFixed(1)),
    };
  }, [batchSize, schedule, reg]);

  const currentPoint = data[Math.max(0, Math.min(data.length - 1, currentEpoch - 1))];
  const gap = (currentPoint.valLoss - currentPoint.trainLoss).toFixed(3);

  return (
    <div className="flex flex-col h-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 gap-2 overflow-y-auto thin-scroll">
      {/* Top Toolbar: Mini-Batch B, LR Schedule, Regularization, Epoch Playback */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2 shrink-0">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Batch Size */}
          <div className="flex items-center gap-1.5">
            <span className="text-[12px] font-medium text-slate-700 whitespace-nowrap">
              Batch <MathInline latex="B" />:
            </span>
            <div className="inline-flex rounded-md bg-slate-100 p-0.5">
              {([16, 32, 64, 128] as BatchSize[]).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBatchSize(b)}
                  className={`px-2 py-0.5 rounded text-[12px] font-mono font-semibold transition-colors cursor-pointer ${
                    batchSize === b
                      ? 'bg-white text-blue-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          {/* LR Schedule */}
          <div className="flex items-center gap-1.5">
            <span className="text-[12px] font-medium text-slate-700 whitespace-nowrap">
              LR <MathInline latex="\eta_t" />:
            </span>
            <div className="inline-flex rounded-md bg-slate-100 p-0.5">
              {(
                [
                  ['constant', 'Constant'],
                  ['step', 'Step Decay'],
                  ['cosine', 'Cosine'],
                ] as [ScheduleKind, string][]
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setSchedule(k)}
                  className={`px-2 py-0.5 rounded text-[12px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    schedule === k
                      ? 'bg-white text-blue-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Regularization */}
          <button
            type="button"
            onClick={() => setReg((r) => (r === 'none' ? 'dropout_wd' : 'none'))}
            className={`px-2.5 py-1 rounded-md border text-[12px] font-medium whitespace-nowrap cursor-pointer ${
              reg === 'dropout_wd'
                ? 'border-teal-600 bg-teal-50 text-teal-800'
                : 'border-amber-400 bg-amber-50 text-amber-900'
            }`}
          >
            {reg === 'dropout_wd' ? (
              <>
                Reg: Dropout + <MathInline latex="L_2" /> On
              </>
            ) : (
              'Reg: None (Overfits)'
            )}
          </button>
        </div>

        {/* Epoch Playback */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (isPlaying) {
                setIsPlaying(false);
              } else {
                if (currentEpoch >= TOTAL_EPOCHS) setCurrentEpoch(1);
                setIsPlaying(true);
              }
            }}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-[12px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              isPlaying
                ? 'bg-slate-200 text-slate-800 hover:bg-slate-300'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isPlaying ? 'Pause' : 'Train Epochs'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setActiveCycleStep((s) => (s + 1) % BATCH_CYCLE_STEPS.length);
              setCurrentEpoch((ep) => (ep >= TOTAL_EPOCHS ? 1 : ep + 1));
            }}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[12px] font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap cursor-pointer"
          >
            <StepForward className="h-3.5 w-3.5" />
            Epoch
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setCurrentEpoch(1);
              setActiveCycleStep(0);
            }}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[12px] font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap cursor-pointer"
            aria-label="Reset training epochs"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* 5-Step PyTorch Mini-Batch Cycle Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-200 bg-slate-50/70 px-2.5 py-1.5 shrink-0">
        <div className="flex flex-wrap items-center gap-1">
          {BATCH_CYCLE_STEPS.map((st, idx) => {
            const active = activeCycleStep === st.id;
            return (
              <React.Fragment key={st.id}>
                <button
                  type="button"
                  onClick={() => setActiveCycleStep(st.id)}
                  className={`rounded px-2 py-0.5 font-mono text-[11.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {st.label}
                </button>
                {idx < BATCH_CYCLE_STEPS.length - 1 && (
                  <ArrowRight className="h-3 w-3 text-slate-400 shrink-0" />
                )}
              </React.Fragment>
            );
          })}
        </div>
        <span className="text-[12px] text-slate-600 truncate">
          {BATCH_CYCLE_STEPS[activeCycleStep].detail}
        </span>
      </div>

      {/* Charts: Loss (Train vs Val + Best Checkpoint) and Val Accuracy % */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3 min-h-[165px]">
        <div className="flex flex-col min-h-0">
          <div className="flex items-center justify-between text-[12px] font-semibold text-slate-800 mb-1">
            <span>Train vs. Validation Loss (Epochs 1–30)</span>
            <span className="font-mono text-[11px] text-teal-800 tabular-nums">
              Best Checkpoint: Ep {bestEpoch}
            </span>
          </div>
          <div className="flex-1 min-h-[140px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 6, right: 10, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="epoch" tick={{ fontSize: 11 }} stroke="#64748b" />
                <YAxis domain={[0, 2.3]} tick={{ fontSize: 11 }} stroke="#64748b" />
                <Tooltip contentStyle={{ fontSize: 11.5, borderRadius: 6 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <ReferenceLine x={bestEpoch} stroke="#0d9488" strokeDasharray="4 3" />
                <ReferenceLine x={currentEpoch} stroke="#0f172a" strokeWidth={1.5} />
                <Line
                  type="monotone"
                  dataKey="trainLoss"
                  name="Train Loss"
                  stroke="#2563eb"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="valLoss"
                  name="Val Loss"
                  stroke="#d97706"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col min-h-0">
          <div className="flex items-center justify-between text-[12px] font-semibold text-slate-800 mb-1">
            <span>Validation Accuracy (%) across Epochs</span>
            <span className="font-mono text-[11px] text-slate-600 tabular-nums">
              Gap ΔL: {gap}
            </span>
          </div>
          <div className="flex-1 min-h-[140px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 6, right: 10, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="epoch" tick={{ fontSize: 11 }} stroke="#64748b" />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} stroke="#64748b" />
                <Tooltip contentStyle={{ fontSize: 11.5, borderRadius: 6 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <ReferenceLine x={bestEpoch} stroke="#0d9488" strokeDasharray="4 3" />
                <ReferenceLine x={currentEpoch} stroke="#0f172a" strokeWidth={1.5} />
                <Line
                  type="monotone"
                  dataKey="valAcc"
                  name="Val Accuracy (%)"
                  stroke="#0d9488"
                  strokeWidth={2.2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Footer: Epoch Scrubber + Live Metrics */}
      <div className="rounded border border-slate-200 bg-slate-50 px-3 py-1.5 text-[12px] text-slate-700 flex flex-wrap items-center justify-between gap-2 tabular-nums shrink-0">
        <label className="flex items-center gap-2 font-medium text-slate-800">
          <span>
            Epoch {currentEpoch}/{TOTAL_EPOCHS}
          </span>
          <input
            type="range"
            min={1}
            max={TOTAL_EPOCHS}
            step={1}
            value={currentEpoch}
            onChange={(e) => {
              setIsPlaying(false);
              setCurrentEpoch(Number(e.target.value));
            }}
            className="w-28 accent-blue-600 cursor-pointer"
          />
        </label>
        <span className="font-mono text-[12px] text-slate-800">
          ηₜ={currentPoint.lr.toFixed(4)} · Train {currentPoint.trainLoss.toFixed(3)} · Val{' '}
          {currentPoint.valLoss.toFixed(3)} · Acc {currentPoint.valAcc.toFixed(1)}% (Best {bestValAcc}%)
        </span>
      </div>
    </div>
  );
};
