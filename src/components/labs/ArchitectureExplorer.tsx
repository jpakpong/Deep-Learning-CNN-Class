import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, StepForward } from 'lucide-react';
import { MathInline, RichMathText } from '../math/MathFormula';

interface ArchLayer {
  id: string;
  name: string;
  shortName: string;
  stage: 'backbone' | 'head';
  type: 'input' | 'conv' | 'relu' | 'pool' | 'flatten' | 'fc' | 'softmax';
  inputShape: string;
  outputShape: string;
  spatialSize: number; // e.g., 224, 112, 56, 1
  maxSpatial: number; // 224 or 32
  params: number;
  flops: string;
  latex: string;
  notes: string;
  channelsPreview: number;
  maxChannels: number;
}

const ARCHITECTURES: Record<'vgg_compact' | 'cifar_lenet', { title: string; layers: ArchLayer[] }> = {
  vgg_compact: {
    title: 'Standard Classification CNN (224×224×3)',
    layers: [
      {
        id: 'in',
        name: 'Input Image',
        shortName: 'Input',
        stage: 'backbone',
        type: 'input',
        inputShape: '224 × 224 × 3',
        outputShape: '224 × 224 × 3',
        spatialSize: 224,
        maxSpatial: 224,
        params: 0,
        flops: '0',
        latex: 'X \\in \\mathbb{R}^{N \\times 3 \\times 224 \\times 224}',
        notes: 'Normalized RGB (Red–Green–Blue) tensor entering the feature extraction backbone.',
        channelsPreview: 3,
        maxChannels: 128,
      },
      {
        id: 'conv1',
        name: 'Conv 3×3 (32)',
        shortName: 'Conv₁ 3×3',
        stage: 'backbone',
        type: 'conv',
        inputShape: '224 × 224 × 3',
        outputShape: '224 × 224 × 32',
        spatialSize: 224,
        maxSpatial: 224,
        params: (3 * 3 * 3 + 1) * 32,
        flops: '44.9M',
        latex: 'Y_k = \\sum_{c=1}^{3} X_c * W_{k,c} + b_k',
        notes: '$32$ shared $3 \\times 3 \\times 3$ filters ($S=1, P=1$) extract oriented edges and color gradients.',
        channelsPreview: 32,
        maxChannels: 128,
      },
      {
        id: 'relu1',
        name: 'ReLU Activation',
        shortName: 'ReLU',
        stage: 'backbone',
        type: 'relu',
        inputShape: '224 × 224 × 32',
        outputShape: '224 × 224 × 32',
        spatialSize: 224,
        maxSpatial: 224,
        params: 0,
        flops: '1.6M',
        latex: 'A = \\max(0, Y)',
        notes: 'Element-wise ReLU (Rectified Linear Unit) nonlinearity preserves shape while introducing sparsity.',
        channelsPreview: 32,
        maxChannels: 128,
      },
      {
        id: 'pool1',
        name: 'MaxPool 2×2',
        shortName: 'MaxPool₁',
        stage: 'backbone',
        type: 'pool',
        inputShape: '224 × 224 × 32',
        outputShape: '112 × 112 × 32',
        spatialSize: 112,
        maxSpatial: 224,
        params: 0,
        flops: '1.6M',
        latex: 'P_{i,j} = \\max_{m,n\\in\\{0,1\\}} A_{2i+m, 2j+n}',
        notes: 'Halves spatial height and width ($224 \\to 112$) while retaining dominant local activations.',
        channelsPreview: 32,
        maxChannels: 128,
      },
      {
        id: 'conv2',
        name: 'Conv 3×3 (64)',
        shortName: 'Conv₂ 3×3',
        stage: 'backbone',
        type: 'conv',
        inputShape: '112 × 112 × 32',
        outputShape: '112 × 112 × 64',
        spatialSize: 112,
        maxSpatial: 224,
        params: (3 * 3 * 32 + 1) * 64,
        flops: '231.2M',
        latex: 'N_{\\text{params}} = (3\\cdot 3\\cdot 32 + 1)\\cdot 64 = 18,496',
        notes: '$64$ filters double channel depth to combine low-level edges into textures and corners.',
        channelsPreview: 64,
        maxChannels: 128,
      },
      {
        id: 'pool2',
        name: 'MaxPool 2×2',
        shortName: 'MaxPool₂',
        stage: 'backbone',
        type: 'pool',
        inputShape: '112 × 112 × 64',
        outputShape: '56 × 56 × 64',
        spatialSize: 56,
        maxSpatial: 224,
        params: 0,
        flops: '0.8M',
        latex: 'H_{\\text{out}} = \\lfloor(112-2)/2\\rfloor+1 = 56',
        notes: 'Compresses spatial grid ($112 \\to 56$) and expands each neuron’s effective receptive field.',
        channelsPreview: 64,
        maxChannels: 128,
      },
      {
        id: 'conv3',
        name: 'Conv 3×3 (128)',
        shortName: 'Conv₃ 3×3',
        stage: 'backbone',
        type: 'conv',
        inputShape: '56 × 56 × 64',
        outputShape: '56 × 56 × 128',
        spatialSize: 56,
        maxSpatial: 224,
        params: (3 * 3 * 64 + 1) * 128,
        flops: '231.2M',
        latex: 'N_{\\text{params}} = (3\\cdot 3\\cdot 64 + 1)\\cdot 128 = 73,856',
        notes: '$128$ deep filters encode high-level object parts at compact $56 \\times 56$ resolution.',
        channelsPreview: 128,
        maxChannels: 128,
      },
      {
        id: 'gap',
        name: 'Global Avg Pool',
        shortName: 'GAP',
        stage: 'head',
        type: 'flatten',
        inputShape: '56 × 56 × 128',
        outputShape: '1 × 1 × 128',
        spatialSize: 1,
        maxSpatial: 224,
        params: 0,
        flops: '0.4M',
        latex: 'z_k = \\frac{1}{56^2}\\sum_{i=1}^{56}\\sum_{j=1}^{56} F_{i,j,k}',
        notes: 'GAP (Global Average Pooling) collapses each $56 \\times 56$ map into a $128$-D semantic descriptor.',
        channelsPreview: 128,
        maxChannels: 128,
      },
      {
        id: 'fc',
        name: 'FC (1000)',
        shortName: 'FC (1000)',
        stage: 'head',
        type: 'fc',
        inputShape: '128',
        outputShape: '1000',
        spatialSize: 1,
        maxSpatial: 224,
        params: 128 * 1000 + 1000,
        flops: '0.13M',
        latex: '\\mathbf{z} = W_{\\text{fc}}\\mathbf{h} + \\mathbf{b}_{\\text{fc}}',
        notes: 'FC (Fully Connected) linear layer maps the $128$-D embedding into $1,000$ class logits.',
        channelsPreview: 10,
        maxChannels: 128,
      },
      {
        id: 'soft',
        name: 'Softmax Output',
        shortName: 'Softmax',
        stage: 'head',
        type: 'softmax',
        inputShape: '1000',
        outputShape: '1000 (Prob.)',
        spatialSize: 1,
        maxSpatial: 224,
        params: 0,
        flops: '0.01M',
        latex: 'P(y=i\\mid X) = \\frac{e^{z_i}}{\\sum_j e^{z_j}}',
        notes: 'Normalizes raw logits into calibrated categorical class probabilities summing to $1.0$.',
        channelsPreview: 10,
        maxChannels: 128,
      },
    ],
  },
  cifar_lenet: {
    title: 'Compact CIFAR-10 CNN (32×32×3)',
    layers: [
      {
        id: 'in',
        name: 'Input 32×32×3',
        shortName: 'Input',
        stage: 'backbone',
        type: 'input',
        inputShape: '32 × 32 × 3',
        outputShape: '32 × 32 × 3',
        spatialSize: 32,
        maxSpatial: 32,
        params: 0,
        flops: '0',
        latex: 'X \\in \\mathbb{R}^{N \\times 3 \\times 32 \\times 32}',
        notes: 'Small $32 \\times 32$ RGB tensor standard in CIFAR-10 benchmarks.',
        channelsPreview: 3,
        maxChannels: 32,
      },
      {
        id: 'conv1',
        name: 'Conv 5×5 (16)',
        shortName: 'Conv₁ 5×5',
        stage: 'backbone',
        type: 'conv',
        inputShape: '32 × 32 × 3',
        outputShape: '28 × 28 × 16',
        spatialSize: 28,
        maxSpatial: 32,
        params: (5 * 5 * 3 + 1) * 16,
        flops: '0.94M',
        latex: 'H_{\\text{out}} = (32 - 5)/1 + 1 = 28',
        notes: 'Valid convolution ($P=0$) with $16$ learned $5 \\times 5 \\times 3$ spatial kernels.',
        channelsPreview: 16,
        maxChannels: 32,
      },
      {
        id: 'pool1',
        name: 'MaxPool 2×2',
        shortName: 'MaxPool₁',
        stage: 'backbone',
        type: 'pool',
        inputShape: '28 × 28 × 16',
        outputShape: '14 × 14 × 16',
        spatialSize: 14,
        maxSpatial: 32,
        params: 0,
        flops: '0.01M',
        latex: 'H_{\\text{out}} = 28 / 2 = 14',
        notes: 'Downsamples spatial resolution by factor $2$ ($28 \\to 14$).',
        channelsPreview: 16,
        maxChannels: 32,
      },
      {
        id: 'conv2',
        name: 'Conv 5×5 (32)',
        shortName: 'Conv₂ 5×5',
        stage: 'backbone',
        type: 'conv',
        inputShape: '14 × 14 × 16',
        outputShape: '10 × 10 × 32',
        spatialSize: 10,
        maxSpatial: 32,
        params: (5 * 5 * 16 + 1) * 32,
        flops: '1.28M',
        latex: 'N_{\\text{params}} = (25\\cdot 16 + 1)\\cdot 32 = 12,832',
        notes: 'Doubles channel depth to $32$ while extracting mid-level object motifs.',
        channelsPreview: 32,
        maxChannels: 32,
      },
      {
        id: 'pool2',
        name: 'MaxPool 2×2',
        shortName: 'MaxPool₂',
        stage: 'backbone',
        type: 'pool',
        inputShape: '10 × 10 × 32',
        outputShape: '5 × 5 × 32',
        spatialSize: 5,
        maxSpatial: 32,
        params: 0,
        flops: '0.003M',
        latex: 'H_{\\text{out}} = 10 / 2 = 5',
        notes: 'Compresses spatial grid to a compact $5 \\times 5 \\times 32 = 800$ feature volume.',
        channelsPreview: 32,
        maxChannels: 32,
      },
      {
        id: 'flat',
        name: 'Flatten',
        shortName: 'Flatten',
        stage: 'head',
        type: 'flatten',
        inputShape: '5 × 5 × 32',
        outputShape: '800',
        spatialSize: 1,
        maxSpatial: 32,
        params: 0,
        flops: '0',
        latex: '\\mathbf{h} = \\text{vec}(P_2) \\in \\mathbb{R}^{800}',
        notes: 'Reshapes the $3\\text{D}$ feature tensor into an $800$-D vector entering the classification head.',
        channelsPreview: 10,
        maxChannels: 32,
      },
      {
        id: 'fc',
        name: 'FC (10) + Softmax',
        shortName: 'FC + Softmax',
        stage: 'head',
        type: 'softmax',
        inputShape: '800',
        outputShape: '10 (Prob.)',
        spatialSize: 1,
        maxSpatial: 32,
        params: 800 * 10 + 10,
        flops: '0.008M',
        latex: '\\hat{\\mathbf{y}} = \\text{softmax}(W\\mathbf{h} + \\mathbf{b})',
        notes: 'Computes class probabilities across $10$ CIFAR-10 categories.',
        channelsPreview: 10,
        maxChannels: 32,
      },
    ],
  },
};

const TYPE_STYLES: Record<ArchLayer['type'], string> = {
  input: 'border-slate-300 bg-white text-slate-900',
  conv: 'border-blue-300 bg-blue-50/60 text-blue-950',
  relu: 'border-blue-300 bg-blue-50/60 text-blue-950',
  pool: 'border-teal-400 bg-teal-50/70 text-teal-950',
  flatten: 'border-slate-300 bg-slate-50 text-slate-900',
  fc: 'border-indigo-300 bg-indigo-50/70 text-indigo-950',
  softmax: 'border-emerald-400 bg-emerald-50/70 text-emerald-950',
};

const TYPE_FILL: Record<ArchLayer['type'], { fill: string; side: string; stroke: string }> = {
  input: { fill: '#f1f5f9', side: '#cbd5e1', stroke: '#64748b' },
  conv: { fill: '#dbeafe', side: '#93c5fd', stroke: '#2563eb' },
  relu: { fill: '#dbeafe', side: '#93c5fd', stroke: '#2563eb' },
  pool: { fill: '#ccfbf1', side: '#5eead4', stroke: '#0d9488' },
  flatten: { fill: '#e2e8f0', side: '#cbd5e1', stroke: '#475569' },
  fc: { fill: '#eef2ff', side: '#a5b4fc', stroke: '#4f46e5' },
  softmax: { fill: '#ecfdf5', side: '#6ee7b7', stroke: '#059669' },
};

const MiniLayerVolume: React.FC<{ item: ArchLayer }> = ({ item }) => {
  const c = TYPE_FILL[item.type];

  if (item.type === 'softmax') {
    return (
      <svg viewBox="0 0 56 36" className="w-14 h-9 shrink-0">
        <rect x="8" y="4" width="40" height="28" rx="3.5" fill={c.fill} stroke={c.stroke} strokeWidth="1.4" />
        <rect x="13" y="9" width="28" height="4" rx="1.2" fill="#059669" />
        <rect x="13" y="16" width="15" height="4" rx="1.2" fill="#34d399" />
        <rect x="13" y="23" width="8" height="4" rx="1.2" fill="#6ee7b7" />
      </svg>
    );
  }

  if (item.type === 'fc') {
    return (
      <svg viewBox="0 0 56 36" className="w-14 h-9 shrink-0">
        <rect x="17" y="3" width="22" height="30" rx="3.5" fill={c.fill} stroke={c.stroke} strokeWidth="1.4" />
        {[10, 18, 26].map((cy) => (
          <circle key={cy} cx="28" cy={cy} r="2.6" fill="#4f46e5" />
        ))}
      </svg>
    );
  }

  if (item.type === 'flatten') {
    return (
      <svg viewBox="0 0 56 36" className="w-14 h-9 shrink-0">
        <rect x="21" y="3" width="14" height="30" rx="2.5" fill={c.fill} stroke={c.stroke} strokeWidth="1.4" />
        {[8.5, 14.8, 21.1, 27.4].map((cy) => (
          <circle key={cy} cx="28" cy={cy} r="1.8" fill="#475569" />
        ))}
      </svg>
    );
  }

  const h = Math.round(14 + (item.spatialSize / item.maxSpatial) * 18); // 14..32
  const w = Math.round(h * 0.6);
  const slices =
    item.type === 'input'
      ? 3
      : Math.min(5, Math.max(2, Math.round((item.channelsPreview / item.maxChannels) * 5)));
  const dx = 3.2;
  const dy = -1.8;
  const totalW = w + (slices - 1) * dx;
  const startX = 28 - totalW / 2;
  const startY = 19 - h / 2 + ((slices - 1) * 1.8) / 2;
  const rgbSlices = ['#fca5a5', '#86efac', '#93c5fd'];

  return (
    <svg viewBox="0 0 56 36" className="w-14 h-9 shrink-0">
      {Array.from({ length: slices }, (_, i) => {
        const rev = slices - 1 - i;
        const fill = item.type === 'input' ? rgbSlices[rev % 3] : rev === 0 ? c.fill : c.side;
        return (
          <rect
            key={i}
            x={startX + rev * dx}
            y={startY + rev * dy}
            width={w}
            height={h}
            rx="1.8"
            fill={fill}
            fillOpacity={rev === 0 ? 0.96 : 0.78}
            stroke={c.stroke}
            strokeWidth={rev === 0 ? 1.4 : 0.9}
          />
        );
      })}
    </svg>
  );
};

export const ArchitectureExplorer: React.FC = () => {
  const [archKey, setArchKey] = useState<'vgg_compact' | 'cifar_lenet'>('vgg_compact');
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  const arch = ARCHITECTURES[archKey];
  const safeIdx = Math.min(selectedIdx, arch.layers.length - 1);
  const layer = arch.layers[safeIdx];
  const totalParams = arch.layers.reduce((sum, l) => sum + l.params, 0);

  const backboneLayers = arch.layers
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => item.stage === 'backbone');
  const headLayers = arch.layers
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => item.stage === 'head');

  useEffect(() => {
    if (!isSimulating) return;
    const timer = window.setInterval(() => {
      setSelectedIdx((prev) => {
        if (prev >= arch.layers.length - 1) {
          setIsSimulating(false);
          return prev;
        }
        return prev + 1;
      });
    }, 950);
    return () => window.clearInterval(timer);
  }, [isSimulating, arch.layers.length]);

  const handlePresetSwitch = (key: 'vgg_compact' | 'cifar_lenet') => {
    setIsSimulating(false);
    setArchKey(key);
    setSelectedIdx(0);
  };

  const handleToggleSimulation = () => {
    if (isSimulating) {
      setIsSimulating(false);
      return;
    }
    if (safeIdx >= arch.layers.length - 1) {
      setSelectedIdx(0);
    } else {
      setSelectedIdx((prev) => Math.min(prev + 1, arch.layers.length - 1));
    }
    setIsSimulating(true);
  };

  const handleStep = () => {
    setIsSimulating(false);
    setSelectedIdx((prev) => (prev + 1) % arch.layers.length);
  };

  const handleReset = () => {
    setIsSimulating(false);
    setSelectedIdx(0);
  };

  // Proportional spatial & channel ratios for the enlarged 3D visualizer
  const spatialPct = Math.max(8, Math.round((layer.spatialSize / layer.maxSpatial) * 100));
  const channelPct = Math.max(8, Math.round((layer.channelsPreview / layer.maxChannels) * 100));
  const boxDim = Math.round(32 + (layer.spatialSize / layer.maxSpatial) * 54); // 32..86 px square
  const depthSlices =
    layer.type === 'input'
      ? 3
      : layer.stage === 'head'
      ? 1
      : Math.min(8, Math.max(3, Math.round((layer.channelsPreview / layer.maxChannels) * 8)));
  const colors = TYPE_FILL[layer.type];

  return (
    <div className="flex flex-col h-full rounded-lg border border-slate-200 bg-white p-2 gap-1.5 overflow-hidden">
      {/* Zone 1: Top Simulator Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-1.5 shrink-0">
        <div className="flex items-center gap-1 rounded-md bg-slate-100 p-0.5">
          <button
            type="button"
            onClick={() => handlePresetSwitch('vgg_compact')}
            className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              archKey === 'vgg_compact' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ImageNet CNN (224×224)
          </button>
          <button
            type="button"
            onClick={() => handlePresetSwitch('cifar_lenet')}
            className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              archKey === 'cifar_lenet' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            CIFAR-10 CNN (32×32)
          </button>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <span className="hidden sm:inline text-[11px] font-mono text-slate-600 tabular-nums">
            Total Params: <strong className="text-slate-900">{totalParams.toLocaleString()}</strong>
          </span>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleToggleSimulation}
              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSimulating
                  ? 'border-slate-200 bg-slate-100 text-slate-800 hover:bg-slate-200'
                  : 'border-blue-600 bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isSimulating ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              {isSimulating ? 'Pause' : 'Start Simulation'}
            </button>

            <button
              type="button"
              onClick={handleStep}
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <StepForward className="h-3 w-3" />
              Step
            </button>

            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset forward simulation"
              title="Reset to Input layer"
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Zone 2: Enlarged Unified Interactive 3D Volumetric Architecture Diagram */}
      <div className="overflow-x-auto pb-0.5 thin-scroll shrink-0">
        <div className="flex items-stretch gap-2 w-full min-w-max">
          {/* Sub-Network 1: Feature Extraction Backbone */}
          <div className="flex flex-1 flex-col rounded-lg border border-blue-200/80 bg-blue-50/25 px-2.5 py-1.5">
            <div className="flex items-center justify-between gap-2 text-[11.5px] font-semibold text-blue-900 mb-1.5 px-0.5">
              <span>1. Feature Extraction Backbone</span>
              <span className="text-[10.5px] font-normal text-slate-600">Spatial (H,W) ↓ · Depth (C) ↑</span>
            </div>
            <div className="flex items-center gap-1.5">
              {backboneLayers.map(({ item, idx }, pos) => {
                const isSelected = idx === safeIdx;
                const isPassed = idx < safeIdx;
                return (
                  <React.Fragment key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setIsSimulating(false);
                        setSelectedIdx(idx);
                      }}
                      className={`flex flex-1 min-w-[74px] flex-col items-center rounded-md border px-2 py-1.5 text-center transition-all cursor-pointer ${
                        TYPE_STYLES[item.type]
                      } ${
                        isSelected
                          ? 'ring-2 ring-blue-600 shadow-xs -translate-y-0.5 opacity-100'
                          : isPassed
                          ? 'opacity-95'
                          : 'opacity-80 hover:opacity-100'
                      }`}
                    >
                      <MiniLayerVolume item={item} />
                      <span className="mt-1 text-[11px] font-semibold whitespace-nowrap">{item.shortName}</span>
                      <span className="font-mono text-[9.5px] opacity-85 whitespace-nowrap tabular-nums">
                        {item.outputShape}
                      </span>
                    </button>
                    {pos < backboneLayers.length - 1 && (
                      <span
                        className={`text-xs select-none transition-colors ${
                          idx < safeIdx ? 'text-blue-600 font-bold' : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      >
                        →
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          <div
            className={`flex items-center font-bold text-sm select-none transition-colors ${
              safeIdx >= backboneLayers.length ? 'text-indigo-600' : 'text-slate-400'
            }`}
            aria-hidden="true"
          >
            →
          </div>

          {/* Sub-Network 2: Classification Head */}
          <div className="flex flex-col rounded-lg border border-indigo-200/80 bg-indigo-50/25 px-2.5 py-1.5">
            <div className="text-[11.5px] font-semibold text-indigo-900 mb-1.5 px-0.5">
              2. Classification Head
            </div>
            <div className="flex items-center gap-1.5">
              {headLayers.map(({ item, idx }, pos) => {
                const isSelected = idx === safeIdx;
                const isPassed = idx < safeIdx;
                return (
                  <React.Fragment key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setIsSimulating(false);
                        setSelectedIdx(idx);
                      }}
                      className={`flex min-w-[78px] flex-col items-center rounded-md border px-2 py-1.5 text-center transition-all cursor-pointer ${
                        TYPE_STYLES[item.type]
                      } ${
                        isSelected
                          ? 'ring-2 ring-indigo-600 shadow-xs -translate-y-0.5 opacity-100'
                          : isPassed
                          ? 'opacity-95'
                          : 'opacity-80 hover:opacity-100'
                      }`}
                    >
                      <MiniLayerVolume item={item} />
                      <span className="mt-1 text-[11px] font-semibold whitespace-nowrap">{item.shortName}</span>
                      <span className="font-mono text-[9.5px] opacity-85 whitespace-nowrap tabular-nums">
                        {item.outputShape}
                      </span>
                    </button>
                    {pos < headLayers.length - 1 && (
                      <span
                        className={`text-xs select-none transition-colors ${
                          idx < safeIdx ? 'text-indigo-600 font-bold' : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      >
                        →
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Zone 3: Compact Layer Details (Left 5 Cols) & Enlarged Output Tensor Volume (Right 7 Cols) */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-2 min-h-0">
        {/* Left: Compact Active Layer Simulation Breakdown (minimal spacing) */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/60 p-2 gap-1 min-h-0">
          <div>
            <div className="flex items-center justify-between gap-1.5">
              <div className="flex items-baseline gap-1.5 min-w-0">
                <h4 className="text-[14px] font-semibold text-slate-900 truncate">{layer.name}</h4>
                <span className="text-[11px] font-medium text-slate-500 whitespace-nowrap">
                  · {layer.stage === 'backbone' ? 'Backbone' : 'Head'}
                </span>
              </div>
              <span className="text-[11px] font-mono text-teal-800 font-semibold tabular-nums shrink-0">
                {safeIdx + 1}/{arch.layers.length}
              </span>
            </div>
            <p className="mt-0.5 text-[12.5px] text-slate-700 leading-snug">
              <RichMathText text={layer.notes} />
            </p>
          </div>

          <div className="rounded-md border border-teal-200 bg-white px-2.5 py-1.5 text-[15px] lg:text-[16.5px] text-slate-900 text-center overflow-x-auto thin-scroll">
            <MathInline latex={layer.latex} />
          </div>

          <div className="grid grid-cols-2 gap-1 text-[10.5px] font-mono tabular-nums">
            <div className="rounded bg-white border border-slate-200 px-2 py-0.5 flex items-center justify-between gap-1">
              <span className="text-slate-500">In</span>
              <span className="font-semibold text-slate-900 truncate">{layer.inputShape}</span>
            </div>
            <div className="rounded bg-white border border-slate-200 px-2 py-0.5 flex items-center justify-between gap-1">
              <span className="text-slate-500">Out</span>
              <span className="font-semibold text-blue-700 truncate">{layer.outputShape}</span>
            </div>
            <div className="rounded bg-white border border-slate-200 px-2 py-0.5 flex items-center justify-between gap-1">
              <span className="text-slate-500">Params</span>
              <span className="font-semibold text-teal-800">{layer.params.toLocaleString()}</span>
            </div>
            <div className="rounded bg-white border border-slate-200 px-2 py-0.5 flex items-center justify-between gap-1">
              <span className="text-slate-500">FLOPs</span>
              <span className="font-semibold text-slate-900">{layer.flops}</span>
            </div>
          </div>
        </div>

        {/* Right: Enlarged Output Tensor Volume & Spatial-vs-Channel Tradeoff */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 gap-1.5 min-h-0">
          <div className="flex items-center justify-between shrink-0">
            <span className="text-[13px] font-semibold text-slate-900">Output Tensor Volume</span>
            <span className="text-[13px] font-mono font-bold text-blue-700 tabular-nums">
              {layer.outputShape}
            </span>
          </div>

          {/* Dynamic 3D Volume / Vector / Softmax SVG */}
          <div className="flex-1 min-h-0 flex items-center justify-center">
            {layer.type === 'softmax' ? (
              <svg viewBox="0 0 280 124" className="w-full h-full">
                {[
                  { label: 'Class 1 (Cat)', p: 0.78, c: '#059669' },
                  { label: 'Class 2 (Dog)', p: 0.14, c: '#34d399' },
                  { label: 'Class 3 (Fox)', p: 0.05, c: '#6ee7b7' },
                  { label: 'Other Classes', p: 0.03, c: '#cbd5e1' },
                ].map((row, rIdx) => (
                  <g key={row.label}>
                    <text x="8" y={22 + rIdx * 26} className="fill-slate-800 text-[11px] font-medium">
                      {row.label}
                    </text>
                    <rect x="108" y={12 + rIdx * 26} width="124" height="13" rx="2.5" fill="#f1f5f9" />
                    <rect x="108" y={12 + rIdx * 26} width={Math.max(5, row.p * 124)} height="13" rx="2.5" fill={row.c} />
                    <text x="240" y={22 + rIdx * 26} className="fill-slate-900 text-[11px] font-mono font-semibold tabular-nums">
                      {(row.p * 100).toFixed(0)}%
                    </text>
                  </g>
                ))}
              </svg>
            ) : layer.stage === 'head' ? (
              <svg viewBox="0 0 280 124" className="w-full h-full">
                <rect x="30" y="34" width="220" height="34" rx="5" fill={colors.fill} stroke={colors.stroke} strokeWidth="1.8" />
                {Array.from({ length: 12 }, (_, k) => (
                  <circle
                    key={k}
                    cx={46 + k * 17}
                    cy="51"
                    r="4.2"
                    fill={colors.stroke}
                    fillOpacity={0.35 + ((k * 3) % 7) * 0.09}
                  />
                ))}
                <text x="140" y="94" textAnchor="middle" className="fill-slate-700 text-[11.5px] font-mono font-semibold">
                  1D Feature Vector ({layer.outputShape})
                </text>
              </svg>
            ) : (
              <svg viewBox="0 0 280 138" className="w-full h-full">
                {Array.from({ length: depthSlices }, (_, i) => {
                  const rev = depthSlices - 1 - i;
                  const dx = 8.5;
                  const dy = -4.2;
                  const totalW = boxDim + (depthSlices - 1) * dx;
                  const startX = 140 - totalW / 2;
                  const startY = 54 - boxDim / 2 + ((depthSlices - 1) * 4.2) / 2;
                  const rgbSlices = ['#fee2e2', '#dcfce7', '#dbeafe'];
                  const sliceFill =
                    layer.type === 'input'
                      ? rgbSlices[rev % 3]
                      : rev === 0
                      ? colors.fill
                      : colors.side;

                  return (
                    <rect
                      key={i}
                      x={startX + rev * dx}
                      y={startY + rev * dy}
                      width={boxDim}
                      height={boxDim}
                      rx="3.5"
                      fill={sliceFill}
                      fillOpacity={rev === 0 ? 0.96 : 0.78}
                      stroke={colors.stroke}
                      strokeWidth={rev === 0 ? 1.8 : 1.0}
                    />
                  );
                })}
                <text x="140" y="128" textAnchor="middle" className="fill-slate-700 text-[12px] font-mono font-semibold">
                  H × W = {layer.spatialSize} × {layer.spatialSize} · C = {layer.channelsPreview}
                </text>
              </svg>
            )}
          </div>

          {/* Enlarged Spatial-to-Channel Tradeoff Bars */}
          <div className="space-y-1.5 border-t border-slate-100 pt-2 text-[12px] tabular-nums shrink-0">
            <div className="flex items-center gap-2.5">
              <span className="w-28 font-medium text-slate-700 shrink-0">Spatial (H×W):</span>
              <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="flex-1 h-3 rounded bg-slate-100">
                <rect x="0" y="0" width={spatialPct} height="10" rx="2.5" fill="#0d9488" />
              </svg>
              <span className="w-16 text-right font-mono font-semibold text-slate-800 shrink-0">
                {layer.spatialSize === 1 ? '1×1' : `${layer.spatialSize}²`}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="w-28 font-medium text-slate-700 shrink-0">Channels (C):</span>
              <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="flex-1 h-3 rounded bg-slate-100">
                <rect x="0" y="0" width={channelPct} height="10" rx="2.5" fill="#2563eb" />
              </svg>
              <span className="w-16 text-right font-mono font-semibold text-slate-800 shrink-0">
                {layer.channelsPreview}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
