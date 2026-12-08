import React, { useEffect, useRef, useState } from 'react';
import { Upload } from 'lucide-react';

const SAMPLE_IMAGES = [
  {
    id: 'pcb',
    label: 'Circuit Board',
    src: '/src/assets/images/cv_sample_pcb_1796134726722.jpg',
  },
  {
    id: 'cat',
    label: 'Tabby Cat',
    src: '/src/assets/images/cv_sample_cat_1796134725936.jpg',
  },
  {
    id: 'xray',
    label: 'Chest X-Ray',
    src: '/src/assets/images/cv_sample_xray_1796134726403.jpg',
  },
  {
    id: 'arch',
    label: 'Architecture',
    src: '/src/assets/images/cv_sample_architecture_1796134725609.jpg',
  },
];

type InputTransform = 'original' | 'contrast' | 'flip' | 'blur';

const TRANSFORMS: { id: InputTransform; label: string }[] = [
  { id: 'original', label: 'Original Input' },
  { id: 'contrast', label: 'Contrast Boost (+35%)' },
  { id: 'flip', label: 'Horizontal Flip' },
  { id: 'blur', label: 'Low-Pass Blur (5×5)' },
];

interface GapMetrics {
  achromatic: number;
  edgeDensity: number;
  blueRatio: number;
  warmChroma: number;
  meanLuma: number;
  centerFocus: number;
  meanR: number;
  meanG: number;
  meanB: number;
}

interface ClassPrediction {
  id: string;
  label: string;
  prob: number;
  barClass: string;
}

const SIZE = 256;
const HALF = 128;
const QUARTER = 64;

function clampByte(v: number): number {
  return v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function jetColor(t: number): [number, number, number] {
  const x = clamp01(t);
  const r = clampByte(255 * Math.min(Math.max(1.5 - Math.abs(4 * x - 3), 0), 1));
  const g = clampByte(255 * Math.min(Math.max(1.5 - Math.abs(4 * x - 2), 0), 1));
  const b = clampByte(255 * Math.min(Math.max(1.5 - Math.abs(4 * x - 1), 0), 1));
  return [r, g, b];
}

function computePredictions(g: GapMetrics): ClassPrediction[] {
  // Linear head z = W g + b evaluated on the live 6D GAP feature vector
  const zPcb =
    -2.2 +
    4.8 * g.edgeDensity +
    2.4 * g.blueRatio +
    2.1 * g.warmChroma -
    2.8 * g.achromatic -
    1.6 * g.meanLuma;

  const zXray =
    -2.0 +
    5.6 * g.achromatic -
    3.5 * g.warmChroma -
    1.2 * g.blueRatio +
    1.8 * g.centerFocus +
    0.8 * (1 - g.edgeDensity);

  const zCat =
    -1.6 +
    3.4 * g.centerFocus +
    2.6 * g.warmChroma -
    2.2 * g.blueRatio -
    1.5 * g.achromatic -
    0.8 * g.meanLuma;

  const zArch =
    -1.8 +
    3.6 * g.meanLuma +
    2.8 * g.blueRatio -
    1.8 * g.warmChroma -
    1.4 * g.centerFocus -
    1.2 * g.achromatic;

  const logits = [zPcb, zCat, zXray, zArch];
  const maxL = Math.max(...logits);
  const exps = logits.map((z) => Math.exp((z - maxL) * 1.35));
  const sumExp = exps.reduce((a, b) => a + b, 0) || 1;

  const meta = [
    { id: 'pcb', label: 'Circuit Board', barClass: 'bg-amber-500' },
    { id: 'cat', label: 'Tabby Cat', barClass: 'bg-teal-600' },
    { id: 'xray', label: 'Chest X-Ray', barClass: 'bg-indigo-600' },
    { id: 'arch', label: 'Architecture', barClass: 'bg-blue-600' },
  ];

  return meta
    .map((m, i) => ({
      ...m,
      prob: exps[i] / sumExp,
    }))
    .sort((a, b) => b.prob - a.prob);
}

export const CnnInferenceDemoLab: React.FC = () => {
  const [imageSrc, setImageSrc] = useState<string>(SAMPLE_IMAGES[0].src);
  const [transform, setTransform] = useState<InputTransform>('original');
  const [loadError, setLoadError] = useState<boolean>(false);
  const [metrics, setMetrics] = useState<GapMetrics>({
    achromatic: 0.12,
    edgeDensity: 0.58,
    blueRatio: 0.68,
    warmChroma: 0.44,
    meanLuma: 0.34,
    centerFocus: 0.48,
    meanR: 0.34,
    meanG: 0.37,
    meanB: 0.45,
  });

  const inputCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const stage1CanvasRef = useRef<HTMLCanvasElement | null>(null);
  const stage2CanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoadError(false);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      const inCanvas = inputCanvasRef.current;
      const s1Canvas = stage1CanvasRef.current;
      const s2Canvas = stage2CanvasRef.current;
      if (!inCanvas || !s1Canvas || !s2Canvas) return;

      const inCtx = inCanvas.getContext('2d');
      const s1Ctx = s1Canvas.getContext('2d');
      const s2Ctx = s2Canvas.getContext('2d');
      if (!inCtx || !s1Ctx || !s2Ctx) return;

      // Draw transformed image to hidden temp canvas first
      const tmp = document.createElement('canvas');
      tmp.width = SIZE;
      tmp.height = SIZE;
      const tCtx = tmp.getContext('2d');
      if (!tCtx) return;

      tCtx.save();
      if (transform === 'flip') {
        tCtx.translate(SIZE, 0);
        tCtx.scale(-1, 1);
      }
      tCtx.drawImage(img, 0, 0, SIZE, SIZE);
      tCtx.restore();

      const raw = tCtx.getImageData(0, 0, SIZE, SIZE);
      const px = raw.data;

      // Apply optional contrast boost or 5x5 low-pass blur directly to RGB buffer
      const rgb = new Uint8ClampedArray(px.length);
      if (transform === 'blur') {
        for (let y = 0; y < SIZE; y++) {
          for (let x = 0; x < SIZE; x++) {
            let sr = 0;
            let sg = 0;
            let sb = 0;
            let cnt = 0;
            for (let ky = -2; ky <= 2; ky++) {
              const yy = Math.min(SIZE - 1, Math.max(0, y + ky));
              for (let kx = -2; kx <= 2; kx++) {
                const xx = Math.min(SIZE - 1, Math.max(0, x + kx));
                const idx = (yy * SIZE + xx) * 4;
                sr += px[idx];
                sg += px[idx + 1];
                sb += px[idx + 2];
                cnt++;
              }
            }
            const o = (y * SIZE + x) * 4;
            rgb[o] = Math.round(sr / cnt);
            rgb[o + 1] = Math.round(sg / cnt);
            rgb[o + 2] = Math.round(sb / cnt);
            rgb[o + 3] = 255;
          }
        }
      } else if (transform === 'contrast') {
        for (let i = 0; i < px.length; i += 4) {
          rgb[i] = clampByte((px[i] - 128) * 1.35 + 128);
          rgb[i + 1] = clampByte((px[i + 1] - 128) * 1.35 + 128);
          rgb[i + 2] = clampByte((px[i + 2] - 128) * 1.35 + 128);
          rgb[i + 3] = 255;
        }
      } else {
        rgb.set(px);
      }

      const inImg = inCtx.createImageData(SIZE, SIZE);
      inImg.data.set(rgb);
      inCtx.putImageData(inImg, 0, 0);

      // Grayscale + live color statistics
      const gray = new Float32Array(SIZE * SIZE);
      let sumR = 0;
      let sumG = 0;
      let sumB = 0;
      let sumSat = 0;
      let sumWarm = 0;
      let sumLuma = 0;

      for (let i = 0; i < SIZE * SIZE; i++) {
        const r = rgb[i * 4] / 255;
        const g = rgb[i * 4 + 1] / 255;
        const b = rgb[i * 4 + 2] / 255;
        const luma = 0.299 * r + 0.587 * g + 0.114 * b;
        gray[i] = luma * 255;
        sumR += r;
        sumG += g;
        sumB += b;
        sumLuma += luma;
        sumSat += Math.max(r, g, b) - Math.min(r, g, b);
        sumWarm += Math.max(0, r - b) + 0.35 * Math.max(0, g - b);
      }

      const nPx = SIZE * SIZE;
      const meanR = sumR / nPx;
      const meanG = sumG / nPx;
      const meanB = sumB / nPx;
      const meanSat = sumSat / nPx;
      const meanLuma = sumLuma / nPx;

      // Block 1: Multi-filter composite gradient magnitude (Sobel X + Sobel Y -> ReLU)
      const edgeFull = new Float32Array(nPx);
      let sumEdge = 0;
      let centerEdge = 0;
      let borderEdge = 0;
      let centerCount = 0;
      let borderCount = 0;

      for (let y = 1; y < SIZE - 1; y++) {
        for (let x = 1; x < SIZE - 1; x++) {
          const tl = gray[(y - 1) * SIZE + (x - 1)];
          const tc = gray[(y - 1) * SIZE + x];
          const tr = gray[(y - 1) * SIZE + (x + 1)];
          const ml = gray[y * SIZE + (x - 1)];
          const mr = gray[y * SIZE + (x + 1)];
          const bl = gray[(y + 1) * SIZE + (x - 1)];
          const bc = gray[(y + 1) * SIZE + x];
          const br = gray[(y + 1) * SIZE + (x + 1)];

          const gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
          const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
          const mag = Math.sqrt(gx * gx + gy * gy) * 0.45;
          edgeFull[y * SIZE + x] = mag;
          sumEdge += mag;

          const inCenter = x >= 64 && x < 192 && y >= 56 && y < 200;
          if (inCenter) {
            centerEdge += mag;
            centerCount++;
          } else {
            borderEdge += mag;
            borderCount++;
          }
        }
      }

      // 2x2 MaxPool -> Stage 1 (128x128) multi-filter energy visualization
      const stage1Map = new Float32Array(HALF * HALF);
      const s1Img = s1Ctx.createImageData(HALF, HALF);
      for (let py = 0; py < HALF; py++) {
        for (let pxIdx = 0; pxIdx < HALF; pxIdx++) {
          const y0 = py * 2;
          const x0 = pxIdx * 2;
          const m = Math.max(
            edgeFull[y0 * SIZE + x0],
            edgeFull[y0 * SIZE + (x0 + 1)],
            edgeFull[(y0 + 1) * SIZE + x0],
            edgeFull[(y0 + 1) * SIZE + (x0 + 1)]
          );
          stage1Map[py * HALF + pxIdx] = m;
          const norm = clamp01(m / 180);
          const idx = (py * HALF + pxIdx) * 4;
          s1Img.data[idx] = clampByte(12 + norm * 48);
          s1Img.data[idx + 1] = clampByte(24 + norm * 198);
          s1Img.data[idx + 2] = clampByte(48 + norm * 207);
          s1Img.data[idx + 3] = 255;
        }
      }
      s1Ctx.putImageData(s1Img, 0, 0);

      // Block 2: Localized corner/structure density + 2x2 pool -> Stage 2 Spatial Saliency (64x64)
      const stage2Raw = new Float32Array(QUARTER * QUARTER);
      let maxS2 = 1e-3;
      for (let qy = 0; qy < QUARTER; qy++) {
        for (let qx = 0; qx < QUARTER; qx++) {
          let acc = 0;
          for (let dy = -1; dy <= 2; dy++) {
            const sy = Math.min(HALF - 1, Math.max(0, qy * 2 + dy));
            for (let dx = -1; dx <= 2; dx++) {
              const sx = Math.min(HALF - 1, Math.max(0, qx * 2 + dx));
              acc += stage1Map[sy * HALF + sx];
            }
          }
          const val = acc / 16;
          stage2Raw[qy * QUARTER + qx] = val;
          if (val > maxS2) maxS2 = val;
        }
      }

      const s2Img = s2Ctx.createImageData(QUARTER, QUARTER);
      for (let qy = 0; qy < QUARTER; qy++) {
        for (let qx = 0; qx < QUARTER; qx++) {
          const heat = clamp01(stage2Raw[qy * QUARTER + qx] / Math.max(maxS2, 40));
          const [jr, jg, jb] = jetColor(heat);
          const gx = qx * 4 + 2;
          const gy = qy * 4 + 2;
          const base = gray[gy * SIZE + gx];
          const alpha = 0.28 + 0.62 * heat;
          const idx = (qy * QUARTER + qx) * 4;
          s2Img.data[idx] = clampByte(base * (1 - alpha) + jr * alpha);
          s2Img.data[idx + 1] = clampByte(base * (1 - alpha) + jg * alpha);
          s2Img.data[idx + 2] = clampByte(base * (1 - alpha) + jb * alpha);
          s2Img.data[idx + 3] = 255;
        }
      }
      s2Ctx.putImageData(s2Img, 0, 0);

      const avgEdge = sumEdge / nPx;
      const cAvg = centerEdge / Math.max(1, centerCount);
      const bAvg = borderEdge / Math.max(1, borderCount);

      setMetrics({
        achromatic: clamp01(1 - meanSat * 5.2),
        edgeDensity: clamp01(avgEdge / 68),
        blueRatio: clamp01(0.5 + (meanB - meanR) * 2.4),
        warmChroma: clamp01((sumWarm / nPx) * 4.2),
        meanLuma: clamp01(meanLuma),
        centerFocus: clamp01((cAvg - bAvg * 0.65) / Math.max(12, cAvg + bAvg)),
        meanR,
        meanG,
        meanB,
      });
    };

    img.onerror = () => {
      if (!cancelled) setLoadError(true);
    };
    img.src = imageSrc;

    return () => {
      cancelled = true;
    };
  }, [imageSrc, transform]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageSrc(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const predictions = computePredictions(metrics);
  const topPred = predictions[0];
  const gapBars = [
    { label: 'Edge Energy', val: metrics.edgeDensity },
    { label: 'Center Focus', val: metrics.centerFocus },
    { label: 'Warm Chroma', val: metrics.warmChroma },
    { label: 'Blue Bias', val: metrics.blueRatio },
    { label: 'Achromatic', val: metrics.achromatic },
    { label: 'Mean Luma', val: metrics.meanLuma },
  ];

  return (
    <div className="flex flex-col h-full rounded-lg border border-slate-200 bg-white p-3.5 gap-2.5">
      {/* Top Controls Bar */}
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

        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-500">Perturbation:</span>
          <select
            value={transform}
            onChange={(e) => setTransform(e.target.value as InputTransform)}
            aria-label="Select input image perturbation"
            className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-900 cursor-pointer"
          >
            {TRANSFORMS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loadError ? (
        <div className="flex-1 flex items-center justify-center rounded border border-slate-200 bg-slate-50 text-xs text-slate-600">
          Could not render image in canvas. Please choose another sample or upload a local image.
        </div>
      ) : (
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-stretch min-h-0">
          {/* Panel 1: Input Tensor */}
          <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/40 p-2.5 min-h-0 overflow-hidden">
            <div className="text-[11px] font-semibold text-slate-800 text-center shrink-0">
              1. Input Tensor (1, 3, 256, 256)
            </div>
            <div className="flex-1 min-h-0 flex items-center justify-center py-1.5 overflow-hidden">
              <canvas
                ref={inputCanvasRef}
                width={SIZE}
                height={SIZE}
                className="h-full w-auto max-h-full max-w-full aspect-square rounded border border-slate-300 bg-slate-100"
              />
            </div>
            <div className="text-[10.5px] font-mono text-slate-600 text-center shrink-0 tabular-nums">
              μRGB = ({metrics.meanR.toFixed(2)}, {metrics.meanG.toFixed(2)}, {metrics.meanB.toFixed(2)})
            </div>
          </div>

          {/* Panel 2: Block 1 Edge Energy */}
          <div className="flex flex-col justify-between rounded-lg border border-cyan-200 bg-cyan-50/30 p-2.5 min-h-0 overflow-hidden">
            <div className="text-[11px] font-semibold text-cyan-950 text-center shrink-0">
              2. Block 1 Energy (1, 4, 128, 128)
            </div>
            <div className="flex-1 min-h-0 flex items-center justify-center py-1.5 overflow-hidden">
              <canvas
                ref={stage1CanvasRef}
                width={HALF}
                height={HALF}
                className="h-full w-auto max-h-full max-w-full aspect-square rounded border border-cyan-300 bg-slate-950"
              />
            </div>
            <div className="text-[10.5px] font-mono text-cyan-900 text-center shrink-0 tabular-nums">
              √(Gₓ² + Gᵧ²) · ReLU → Pool₂×₂
            </div>
          </div>

          {/* Panel 3: Block 2 Spatial Saliency */}
          <div className="flex flex-col justify-between rounded-lg border border-indigo-200 bg-indigo-50/30 p-2.5 min-h-0 overflow-hidden">
            <div className="text-[11px] font-semibold text-indigo-950 text-center shrink-0">
              3. Block 2 Saliency (1, 8, 64, 64)
            </div>
            <div className="flex-1 min-h-0 flex items-center justify-center py-1.5 overflow-hidden">
              <canvas
                ref={stage2CanvasRef}
                width={QUARTER}
                height={QUARTER}
                className="h-full w-auto max-h-full max-w-full aspect-square rounded border border-indigo-300 bg-slate-950"
              />
            </div>
            <div className="text-[10.5px] font-mono text-indigo-900 text-center shrink-0">
              High-level spatial attention map
            </div>
          </div>

          {/* Panel 4: Live GAP Vector + Softmax Head */}
          <div className="flex flex-col justify-between rounded-lg border border-emerald-200 bg-emerald-50/30 p-2.5 min-h-0 overflow-y-auto thin-scroll gap-2">
            <div>
              <div className="text-[11px] font-semibold text-emerald-950 text-center">
                4. GAP ∈ ℝ⁶ → Softmax Head
              </div>
              <div className="mt-1.5 rounded border border-emerald-200 bg-white px-2.5 py-1.5 flex items-center justify-between">
                <span className="text-[10.5px] font-medium text-slate-500">Top Prediction</span>
                <span className="text-xs font-bold text-emerald-800 tabular-nums">
                  {topPred.label} ({(topPred.prob * 100).toFixed(1)}%)
                </span>
              </div>
            </div>

            {/* Softmax Class Probabilities */}
            <div className="space-y-1.5">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                Class Probabilities ŷ = Softmax(z)
              </div>
              {predictions.map((p) => (
                <div key={p.id} className="space-y-0.5">
                  <div className="flex items-center justify-between text-[10.5px] font-medium text-slate-700 tabular-nums">
                    <span>{p.label}</span>
                    <span className="font-mono">{(p.prob * 100).toFixed(1)}%</span>
                  </div>
                  <svg viewBox="0 0 100 6" preserveAspectRatio="none" className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                    <rect
                      x="0"
                      y="0"
                      width={Math.max(3, p.prob * 100)}
                      height="6"
                      rx="3"
                      fill={
                        p.id === 'pcb'
                          ? '#f59e0b'
                          : p.id === 'cat'
                          ? '#0d9488'
                          : p.id === 'xray'
                          ? '#4f46e5'
                          : '#2563eb'
                      }
                    />
                  </svg>
                </div>
              ))}
            </div>

            {/* Compact GAP Descriptor Vector */}
            <div className="border-t border-emerald-200/70 pt-1.5 space-y-1">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                Pooled GAP Features g₁…g₆
              </div>
              <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                {gapBars.map((f) => (
                  <div key={f.label} className="flex items-center justify-between text-[9.5px] text-slate-600 tabular-nums">
                    <span className="truncate">{f.label}</span>
                    <span className="font-mono font-semibold text-slate-800">{f.val.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
