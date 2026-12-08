import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Layers, Upload } from 'lucide-react';
import { MathInline } from '../math/MathFormula';

const SAMPLE_IMAGES = [
  {
    id: 'arch',
    label: 'Architecture',
    src: '/src/assets/images/cv_sample_architecture_1796134725609.jpg',
  },
  {
    id: 'cat',
    label: 'Tabby Cat',
    src: '/src/assets/images/cv_sample_cat_1796134725936.jpg',
  },
  {
    id: 'pcb',
    label: 'Circuit Board',
    src: '/src/assets/images/cv_sample_pcb_1796134726722.jpg',
  },
  {
    id: 'xray',
    label: 'Chest X-Ray',
    src: '/src/assets/images/cv_sample_xray_1796134726403.jpg',
  },
];

interface Layer1FilterSpec {
  id: 'vert' | 'horiz' | 'diag' | 'blob';
  label: string;
  short: string;
  kernel: number[][];
}

const LAYER1_FILTERS: Layer1FilterSpec[] = [
  {
    id: 'vert',
    label: 'F₁ Vertical Edge',
    short: 'Vertical',
    kernel: [
      [-1, 0, 1],
      [-2, 0, 2],
      [-1, 0, 1],
    ],
  },
  {
    id: 'horiz',
    label: 'F₂ Horizontal Edge',
    short: 'Horizontal',
    kernel: [
      [-1, -2, -1],
      [0, 0, 0],
      [1, 2, 1],
    ],
  },
  {
    id: 'diag',
    label: 'F₃ Diagonal 45°',
    short: 'Diagonal',
    kernel: [
      [-2, -1, 0],
      [-1, 0, 1],
      [0, 1, 2],
    ],
  },
  {
    id: 'blob',
    label: 'F₄ Blob / Contrast',
    short: 'Blob',
    kernel: [
      [0, -1, 0],
      [-1, 4, -1],
      [0, -1, 0],
    ],
  },
];

type MotifMode = 'corners' | 'textures' | 'contours';

const MOTIF_SPECS: Record<
  MotifMode,
  { label: string; desc: string; latex: string }
> = {
  corners: {
    label: 'Corners & Junctions',
    desc: 'Combines orthogonal edge channels in local 3×3 neighborhoods',
    latex: 'M_{\\text{corner}} = \\text{MaxPool}_{2\\times 2}\\big(\\text{ReLU}(\\sqrt{F_1 \\cdot F_2} + 0.35 F_4)\\big)',
  },
  textures: {
    label: 'Textures & Repeating Grids',
    desc: 'Aggregates dense multi-orientation energy across all active Conv₁ maps',
    latex: 'M_{\\text{texture}} = \\text{MaxPool}_{2\\times 2}\\big(\\text{Avg}_{3\\times 3}(\\sum_k w_k F_k)\\big)',
  },
  contours: {
    label: 'Extended Contours & Parts',
    desc: 'Links aligned boundary activations over a 5×5 spatial span',
    latex: 'M_{\\text{contour}} = \\text{MaxPool}_{2\\times 2}\\big(\\text{Conv}_{5\\times 5}(\\max_k F_k)\\big)',
  },
};

const IN_SIZE = 192;
const POOL1_SIZE = 96;
const POOL2_SIZE = 48;

export const FeatureHierarchyLab: React.FC = () => {
  const [imageSrc, setImageSrc] = useState<string>(SAMPLE_IMAGES[0].src);
  const [motifMode, setMotifMode] = useState<MotifMode>('corners');
  const [enabledMaps, setEnabledMaps] = useState<Record<Layer1FilterSpec['id'], boolean>>({
    vert: true,
    horiz: true,
    diag: true,
    blob: true,
  });
  const [loadError, setLoadError] = useState<boolean>(false);
  const [activeStats, setActiveStats] = useState<{ l2ActivePct: number; l3PeakRegion: string }>({
    l2ActivePct: 0,
    l3PeakRegion: 'Center',
  });

  const inputCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const f1CanvasRef = useRef<HTMLCanvasElement | null>(null);
  const f2CanvasRef = useRef<HTMLCanvasElement | null>(null);
  const f3CanvasRef = useRef<HTMLCanvasElement | null>(null);
  const f4CanvasRef = useRef<HTMLCanvasElement | null>(null);
  const layer2CanvasRef = useRef<HTMLCanvasElement | null>(null);
  const layer3CanvasRef = useRef<HTMLCanvasElement | null>(null);

  const l1CanvasRefs = useMemo(
    () => [f1CanvasRef, f2CanvasRef, f3CanvasRef, f4CanvasRef],
    []
  );

  useEffect(() => {
    setLoadError(false);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const inCanvas = inputCanvasRef.current;
      const l2Canvas = layer2CanvasRef.current;
      const l3Canvas = layer3CanvasRef.current;
      if (!inCanvas || !l2Canvas || !l3Canvas) return;

      const inCtx = inCanvas.getContext('2d');
      const l2Ctx = l2Canvas.getContext('2d');
      const l3Ctx = l3Canvas.getContext('2d');
      if (!inCtx || !l2Ctx || !l3Ctx) return;

      // Draw input 128x128
      inCtx.drawImage(img, 0, 0, IN_SIZE, IN_SIZE);
      const px = inCtx.getImageData(0, 0, IN_SIZE, IN_SIZE).data;

      const gray = new Float32Array(IN_SIZE * IN_SIZE);
      for (let i = 0; i < IN_SIZE * IN_SIZE; i++) {
        gray[i] = 0.299 * px[i * 4] + 0.587 * px[i * 4 + 1] + 0.114 * px[i * 4 + 2];
      }

      // Layer 1: 4 parallel Conv2d + abs/ReLU magnitude maps (128x128x4)
      const fMaps: Float32Array[] = LAYER1_FILTERS.map((spec, idx) => {
        const out = new Float32Array(IN_SIZE * IN_SIZE);
        const k = spec.kernel;
        for (let y = 0; y < IN_SIZE; y++) {
          for (let x = 0; x < IN_SIZE; x++) {
            let sum = 0;
            for (let ky = -1; ky <= 1; ky++) {
              for (let kx = -1; kx <= 1; kx++) {
                const sy = Math.min(IN_SIZE - 1, Math.max(0, y + ky));
                const sx = Math.min(IN_SIZE - 1, Math.max(0, x + kx));
                sum += gray[sy * IN_SIZE + sx] * k[ky + 1][kx + 1];
              }
            }
            out[y * IN_SIZE + x] = Math.abs(sum);
          }
        }

        // Render Layer 1 canvas
        const cEl = l1CanvasRefs[idx].current;
        const cCtx = cEl?.getContext('2d');
        if (cCtx) {
          const imgOut = cCtx.createImageData(IN_SIZE, IN_SIZE);
          const isEnabled = enabledMaps[spec.id];
          for (let i = 0; i < IN_SIZE * IN_SIZE; i++) {
            const v = Math.min(255, out[i] * 0.9);
            if (isEnabled) {
              imgOut.data[i * 4] = Math.round(v * 0.14);
              imgOut.data[i * 4 + 1] = Math.round(v * 0.72);
              imgOut.data[i * 4 + 2] = Math.round(v * 0.95);
            } else {
              const muted = Math.round(v * 0.3);
              imgOut.data[i * 4] = muted;
              imgOut.data[i * 4 + 1] = muted;
              imgOut.data[i * 4 + 2] = muted;
            }
            imgOut.data[i * 4 + 3] = 255;
          }
          cCtx.putImageData(imgOut, 0, 0);
        }
        return out;
      });

      const fVert = fMaps[0];
      const fHoriz = fMaps[1];
      const fDiag = fMaps[2];
      const fBlob = fMaps[3];

      // Layer 2: Multi-channel Conv2 composition (128x128) -> MaxPool 2x2 (64x64)
      const l2Full = new Float32Array(IN_SIZE * IN_SIZE);
      for (let y = 0; y < IN_SIZE; y++) {
        for (let x = 0; x < IN_SIZE; x++) {
          const i = y * IN_SIZE + x;
          const v = enabledMaps.vert ? fVert[i] : 0;
          const h = enabledMaps.horiz ? fHoriz[i] : 0;
          const d = enabledMaps.diag ? fDiag[i] : 0;
          const b = enabledMaps.blob ? fBlob[i] : 0;

          if (motifMode === 'corners') {
            // Local 3x3 max of vertical & horizontal intersecting within a small neighborhood
            let maxV = v;
            let maxH = h;
            for (let ky = -1; ky <= 1; ky++) {
              for (let kx = -1; kx <= 1; kx++) {
                const sy = Math.min(IN_SIZE - 1, Math.max(0, y + ky));
                const sx = Math.min(IN_SIZE - 1, Math.max(0, x + kx));
                const ni = sy * IN_SIZE + sx;
                if (enabledMaps.vert && fVert[ni] > maxV) maxV = fVert[ni];
                if (enabledMaps.horiz && fHoriz[ni] > maxH) maxH = fHoriz[ni];
              }
            }
            l2Full[i] = Math.sqrt(maxV * maxH) + 0.3 * d + 0.35 * b;
          } else if (motifMode === 'textures') {
            l2Full[i] = 0.3 * v + 0.3 * h + 0.3 * d + 0.35 * b;
          } else {
            l2Full[i] = Math.max(v, h, d) * 0.85 + 0.25 * b;
          }
        }
      }

      // Smooth spatial aggregation for textures/contours, then MaxPool 2x2 to 64x64
      const l2Pooled = new Float32Array(POOL1_SIZE * POOL1_SIZE);
      let l2ActiveCount = 0;
      for (let py = 0; py < POOL1_SIZE; py++) {
        for (let pxIdx = 0; pxIdx < POOL1_SIZE; pxIdx++) {
          let val = 0;
          if (motifMode === 'textures') {
            let sum = 0;
            for (let dy = 0; dy < 2; dy++) {
              for (let dx = 0; dx < 2; dx++) {
                sum += l2Full[(py * 2 + dy) * IN_SIZE + (pxIdx * 2 + dx)];
              }
            }
            val = sum / 4;
          } else {
            for (let dy = 0; dy < 2; dy++) {
              for (let dx = 0; dx < 2; dx++) {
                const candidate = l2Full[(py * 2 + dy) * IN_SIZE + (pxIdx * 2 + dx)];
                if (candidate > val) val = candidate;
              }
            }
          }
          l2Pooled[py * POOL1_SIZE + pxIdx] = val;
          if (val > 85) l2ActiveCount++;
        }
      }

      const l2Img = l2Ctx.createImageData(POOL1_SIZE, POOL1_SIZE);
      for (let i = 0; i < POOL1_SIZE * POOL1_SIZE; i++) {
        const mag = Math.min(255, l2Pooled[i] * 1.15);
        // Teal/Emerald activation palette
        l2Img.data[i * 4] = Math.round(mag * 0.12);
        l2Img.data[i * 4 + 1] = Math.round(mag * 0.86);
        l2Img.data[i * 4 + 2] = Math.round(mag * 0.68);
        l2Img.data[i * 4 + 3] = 255;
      }
      l2Ctx.putImageData(l2Img, 0, 0);

      // Layer 3: Broad 9x9 aggregation on Layer 2 + MaxPool 2x2 -> 48x48 semantic heatmap
      const l3Map = new Float32Array(POOL2_SIZE * POOL2_SIZE);
      let maxL3 = 1;
      let peakY = 0;
      let peakX = 0;
      for (let gy = 0; gy < POOL2_SIZE; gy++) {
        for (let gx = 0; gx < POOL2_SIZE; gx++) {
          const cy = gy * 2 + 1;
          const cx = gx * 2 + 1;
          let sum = 0;
          let cnt = 0;
          for (let ky = -4; ky <= 4; ky++) {
            for (let kx = -4; kx <= 4; kx++) {
              const sy = Math.min(POOL1_SIZE - 1, Math.max(0, cy + ky));
              const sx = Math.min(POOL1_SIZE - 1, Math.max(0, cx + kx));
              sum += l2Pooled[sy * POOL1_SIZE + sx];
              cnt++;
            }
          }
          const avgVal = sum / cnt;
          l3Map[gy * POOL2_SIZE + gx] = avgVal;
          if (avgVal > maxL3) {
            maxL3 = avgVal;
            peakY = gy;
            peakX = gx;
          }
        }
      }

      // Render Layer 3 semantic heatmap blended onto the 192x192 canvas
      const l3Img = l3Ctx.createImageData(IN_SIZE, IN_SIZE);
      for (let y = 0; y < IN_SIZE; y++) {
        for (let x = 0; x < IN_SIZE; x++) {
          const gy = Math.min(POOL2_SIZE - 1, Math.floor(y / 4));
          const gx = Math.min(POOL2_SIZE - 1, Math.floor(x / 4));
          const norm = Math.min(1, l3Map[gy * POOL2_SIZE + gx] / Math.max(40, maxL3));
          const base = gray[y * IN_SIZE + x] * 0.48;
          // Amber-indigo hot activation overlay
          const r = Math.min(255, Math.round(base + norm * 220));
          const g = Math.min(255, Math.round(base + (norm > 0.5 ? (1 - norm) * 190 : norm * 160)));
          const b = Math.min(255, Math.round(base + (1 - norm) * 85));
          const idx = (y * IN_SIZE + x) * 4;
          l3Img.data[idx] = r;
          l3Img.data[idx + 1] = g;
          l3Img.data[idx + 2] = b;
          l3Img.data[idx + 3] = 255;
        }
      }
      l3Ctx.putImageData(l3Img, 0, 0);

      const vPos = peakY < POOL2_SIZE / 3 ? 'Upper' : peakY > (2 * POOL2_SIZE) / 3 ? 'Lower' : 'Mid';
      const hPos = peakX < POOL2_SIZE / 3 ? 'Left' : peakX > (2 * POOL2_SIZE) / 3 ? 'Right' : 'Center';
      setActiveStats({
        l2ActivePct: Math.round((l2ActiveCount / (POOL1_SIZE * POOL1_SIZE)) * 100),
        l3PeakRegion: `${vPos}-${hPos}`,
      });
    };
    img.onerror = () => setLoadError(true);
    img.src = imageSrc;
  }, [imageSrc, motifMode, enabledMaps, l1CanvasRefs]);

  const toggleL1Map = (id: Layer1FilterSpec['id']) => {
    setEnabledMaps((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (!Object.values(next).some(Boolean)) return prev;
      return next;
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setImageSrc(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const activeFilterCount = Object.values(enabledMaps).filter(Boolean).length;

  return (
    <div className="flex flex-col h-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 gap-2 overflow-y-auto thin-scroll">
      {/* Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2 shrink-0">
        <div className="flex flex-wrap items-center gap-1.5">
          {SAMPLE_IMAGES.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => setImageSrc(sample.src)}
              className={`px-2.5 py-1 rounded text-xs font-medium border transition-colors cursor-pointer ${
                imageSrc === sample.src
                  ? 'border-blue-600 bg-blue-50 text-blue-800'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {sample.label}
            </button>
          ))}
          <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-300 bg-slate-50 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer">
            <Upload className="h-3.5 w-3.5" />
            Upload
            <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
          </label>
        </div>

        <label className="flex items-center gap-1.5 text-xs font-medium text-slate-700">
          <Layers className="h-3.5 w-3.5 text-teal-700" />
          <span>Layer 2 Motif</span>
          <select
            value={motifMode}
            onChange={(e) => setMotifMode(e.target.value as MotifMode)}
            className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-900"
          >
            {Object.entries(MOTIF_SPECS).map(([k, spec]) => (
              <option key={k} value={k}>
                {spec.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {loadError ? (
        <div className="flex-1 flex items-center justify-center rounded border border-slate-200 bg-slate-50 text-xs text-slate-600">
          Could not render image in canvas. Please choose another sample or upload a local image.
        </div>
      ) : (
        <div className="flex-1 flex flex-col lg:flex-row items-stretch justify-between gap-2 min-h-0">
          {/* Tier 0: Input Tensor */}
          <div className="flex-1 min-w-0 flex flex-col items-center justify-between rounded-lg border border-slate-200 bg-slate-50/40 p-2 min-h-0">
            <div className="text-xs font-semibold text-slate-800 shrink-0">
              Input Image
            </div>
            <div className="flex-1 min-h-0 w-full flex items-center justify-center py-1">
              <canvas
                ref={inputCanvasRef}
                width={IN_SIZE}
                height={IN_SIZE}
                className="h-full min-h-[140px] max-h-[240px] w-auto max-w-full aspect-square rounded-lg border border-slate-300 bg-slate-100 shadow-2xs"
              />
            </div>
            <span className="font-mono text-[11px] font-medium text-slate-600 tabular-nums shrink-0">
              192×192×1
            </span>
          </div>

          <ArrowRight className="hidden lg:block h-4 w-4 text-slate-400 shrink-0 self-center" />

          {/* Tier 1: Parallel Filter Bank (2x2 enlarged grid of 4 maps) */}
          <div className="flex-[1.35] min-w-0 flex flex-col items-center justify-between rounded-lg border border-blue-200/90 bg-blue-50/40 p-2 min-h-0">
            <div className="flex items-center justify-between w-full px-1 mb-1 shrink-0">
              <span className="text-xs font-semibold text-blue-950">
                Layer 1: 4 Parallel Conv₁ Maps
              </span>
              <span className="font-mono text-[10.5px] text-blue-700 tabular-nums">
                {activeFilterCount}/4 active · 192×192×4
              </span>
            </div>

            <div className="flex-1 min-h-0 w-full grid grid-cols-2 grid-rows-2 gap-1.5">
              {LAYER1_FILTERS.map((f, idx) => {
                const active = enabledMaps[f.id];
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => toggleL1Map(f.id)}
                    title={`Toggle ${f.label} contribution to Layer 2`}
                    className={`flex flex-col items-center justify-center min-h-0 rounded-md border p-1 transition-colors cursor-pointer ${
                      active
                        ? 'border-blue-500 bg-white shadow-2xs'
                        : 'border-slate-200 bg-slate-100/70 opacity-60'
                    }`}
                  >
                    <div className="flex-1 min-h-0 w-full flex items-center justify-center">
                      <canvas
                        ref={l1CanvasRefs[idx]}
                        width={IN_SIZE}
                        height={IN_SIZE}
                        className="h-full min-h-[76px] max-h-[126px] w-auto max-w-full aspect-square rounded border border-slate-200 bg-slate-950"
                      />
                    </div>
                    <span className="mt-0.5 text-[11px] font-medium text-slate-800 shrink-0 leading-tight">
                      {f.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <ArrowRight className="hidden lg:block h-4 w-4 text-slate-400 shrink-0 self-center" />

          {/* Tier 2: Layer 2 Composed Textures/Corners */}
          <div className="flex-1 min-w-0 flex flex-col items-center justify-between rounded-lg border border-teal-200 bg-teal-50/50 p-2 min-h-0">
            <div className="text-xs font-semibold text-teal-950 shrink-0">
              Layer 2: {MOTIF_SPECS[motifMode].label.split(' ')[0]} Map
            </div>
            <div className="flex-1 min-h-0 w-full flex items-center justify-center py-1">
              <canvas
                ref={layer2CanvasRef}
                width={POOL1_SIZE}
                height={POOL1_SIZE}
                className="h-full min-h-[140px] max-h-[240px] w-auto max-w-full aspect-square rounded-lg border border-teal-300 bg-slate-950 [image-rendering:pixelated] shadow-2xs"
              />
            </div>
            <span className="font-mono text-[11px] text-teal-800 tabular-nums shrink-0">
              96×96 · {activeStats.l2ActivePct}% active
            </span>
          </div>

          <ArrowRight className="hidden lg:block h-4 w-4 text-slate-400 shrink-0 self-center" />

          {/* Tier 3: Semantic Part Attention Map */}
          <div className="flex-1 min-w-0 flex flex-col items-center justify-between rounded-lg border border-indigo-200 bg-indigo-50/50 p-2 min-h-0">
            <div className="text-xs font-semibold text-indigo-950 shrink-0">
              Layer 3: Part Regions
            </div>
            <div className="flex-1 min-h-0 w-full flex items-center justify-center py-1">
              <canvas
                ref={layer3CanvasRef}
                width={IN_SIZE}
                height={IN_SIZE}
                className="h-full min-h-[140px] max-h-[240px] w-auto max-w-full aspect-square rounded-lg border border-indigo-300 bg-slate-950 shadow-2xs"
              />
            </div>
            <span className="font-mono text-[11px] text-indigo-800 tabular-nums shrink-0">
              48×48 · Peak: {activeStats.l3PeakRegion}
            </span>
          </div>
        </div>
      )}

      {/* Bottom Compositional Formula Strip */}
      <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 shrink-0 text-xs text-slate-700">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-semibold text-slate-900 shrink-0">
            Hierarchy Rule:
          </span>
          <MathInline latex={MOTIF_SPECS[motifMode].latex} />
        </div>
        <span className="text-[11px] text-slate-500">
          Click any Layer 1 map (F₁–F₄) to toggle its contribution to Layers 2 &amp; 3
        </span>
      </div>
    </div>
  );
};
