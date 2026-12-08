import React, { useEffect, useRef, useState } from 'react';
import { Upload } from 'lucide-react';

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

const FILTERS: Record<
  string,
  { label: string; kernel: number[][]; divisor: number; offset: number }
> = {
  sobel_x: {
    label: 'Vertical Edges (Sobel X)',
    kernel: [
      [-1, 0, 1],
      [-2, 0, 2],
      [-1, 0, 1],
    ],
    divisor: 1,
    offset: 0,
  },
  sobel_y: {
    label: 'Horizontal Edges (Sobel Y)',
    kernel: [
      [-1, -2, -1],
      [0, 0, 0],
      [1, 2, 1],
    ],
    divisor: 1,
    offset: 0,
  },
  laplacian: {
    label: 'All Edges (Laplacian)',
    kernel: [
      [0, -1, 0],
      [-1, 4, -1],
      [0, -1, 0],
    ],
    divisor: 1,
    offset: 0,
  },
  sharpen: {
    label: 'Sharpen Filter',
    kernel: [
      [0, -1, 0],
      [-1, 5, -1],
      [0, -1, 0],
    ],
    divisor: 1,
    offset: 0,
  },
  blur: {
    label: 'Box Blur (3×3)',
    kernel: [
      [1, 1, 1],
      [1, 1, 1],
      [1, 1, 1],
    ],
    divisor: 9,
    offset: 0,
  },
  emboss: {
    label: 'Directional Emboss',
    kernel: [
      [-2, -1, 0],
      [-1, 1, 1],
      [0, 1, 2],
    ],
    divisor: 1,
    offset: 0,
  },
};

const SIZE = 256;

interface FeatureMapExplorerProps {
  defaultSampleId?: 'arch' | 'cat' | 'pcb' | 'xray';
  hideKernelGrid?: boolean;
  layout?: 'grid' | 'row';
}

export const FeatureMapExplorer: React.FC<FeatureMapExplorerProps> = ({
  defaultSampleId = 'arch',
  hideKernelGrid = false,
  layout = 'grid',
}) => {
  const orderedSamples =
    defaultSampleId === 'xray' || defaultSampleId === 'pcb'
      ? [
          SAMPLE_IMAGES[3],
          SAMPLE_IMAGES[2],
          SAMPLE_IMAGES[0],
          SAMPLE_IMAGES[1],
        ]
      : SAMPLE_IMAGES;

  const initialSample =
    SAMPLE_IMAGES.find((s) => s.id === defaultSampleId) ?? SAMPLE_IMAGES[0];

  const [imageSrc, setImageSrc] = useState<string>(initialSample.src);
  const [filterKey, setFilterKey] = useState<string>('sobel_x');
  const [loadError, setLoadError] = useState<boolean>(false);

  const origCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const convCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const reluCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const poolCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setImageSrc(initialSample.src);
  }, [initialSample.src]);

  useEffect(() => {
    setLoadError(false);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const origCanvas = origCanvasRef.current;
      const convCanvas = convCanvasRef.current;
      const reluCanvas = reluCanvasRef.current;
      const poolCanvas = poolCanvasRef.current;
      if (!origCanvas || !convCanvas || !reluCanvas || !poolCanvas) return;

      const origCtx = origCanvas.getContext('2d');
      const convCtx = convCanvas.getContext('2d');
      const reluCtx = reluCanvas.getContext('2d');
      const poolCtx = poolCanvas.getContext('2d');
      if (!origCtx || !convCtx || !reluCtx || !poolCtx) return;

      origCtx.drawImage(img, 0, 0, SIZE, SIZE);
      const imgData = origCtx.getImageData(0, 0, SIZE, SIZE);
      const px = imgData.data;

      const gray = new Float32Array(SIZE * SIZE);
      for (let i = 0; i < SIZE * SIZE; i++) {
        gray[i] = 0.299 * px[i * 4] + 0.587 * px[i * 4 + 1] + 0.114 * px[i * 4 + 2];
      }

      const spec = FILTERS[filterKey];
      const k = spec.kernel;
      const rawConv = new Float32Array(SIZE * SIZE);
      const reluArr = new Float32Array(SIZE * SIZE);

      for (let y = 0; y < SIZE; y++) {
        for (let x = 0; x < SIZE; x++) {
          let sum = 0;
          for (let ky = -1; ky <= 1; ky++) {
            for (let kx = -1; kx <= 1; kx++) {
              const sy = Math.min(SIZE - 1, Math.max(0, y + ky));
              const sx = Math.min(SIZE - 1, Math.max(0, x + kx));
              sum += gray[sy * SIZE + sx] * k[ky + 1][kx + 1];
            }
          }
          const val = sum / spec.divisor + spec.offset;
          rawConv[y * SIZE + x] = val;
          reluArr[y * SIZE + x] = Math.max(0, val);
        }
      }

      const convOut = convCtx.createImageData(SIZE, SIZE);
      const reluOut = reluCtx.createImageData(SIZE, SIZE);
      for (let i = 0; i < SIZE * SIZE; i++) {
        const v = rawConv[i];
        const mag = Math.min(255, Math.abs(v));
        if (v >= 0) {
          convOut.data[i * 4] = Math.round(mag * 0.15);
          convOut.data[i * 4 + 1] = Math.round(mag * 0.78);
          convOut.data[i * 4 + 2] = Math.round(mag * 0.85);
        } else {
          convOut.data[i * 4] = Math.round(mag * 0.85);
          convOut.data[i * 4 + 1] = Math.round(mag * 0.35);
          convOut.data[i * 4 + 2] = Math.round(mag * 0.15);
        }
        convOut.data[i * 4 + 3] = 255;

        const rv = Math.min(255, reluArr[i]);
        reluOut.data[i * 4] = rv;
        reluOut.data[i * 4 + 1] = rv;
        reluOut.data[i * 4 + 2] = rv;
        reluOut.data[i * 4 + 3] = 255;
      }
      convCtx.putImageData(convOut, 0, 0);
      reluCtx.putImageData(reluOut, 0, 0);

      const pSize = SIZE / 2;
      const poolOut = poolCtx.createImageData(pSize, pSize);
      for (let py = 0; py < pSize; py++) {
        for (let pxIdx = 0; pxIdx < pSize; pxIdx++) {
          const y0 = py * 2;
          const x0 = pxIdx * 2;
          const m = Math.max(
            reluArr[y0 * SIZE + x0],
            reluArr[y0 * SIZE + x0 + 1],
            reluArr[(y0 + 1) * SIZE + x0],
            reluArr[(y0 + 1) * SIZE + x0 + 1]
          );
          const idx = (py * pSize + pxIdx) * 4;
          const clamped = Math.min(255, m);
          poolOut.data[idx] = clamped;
          poolOut.data[idx + 1] = clamped;
          poolOut.data[idx + 2] = clamped;
          poolOut.data[idx + 3] = 255;
        }
      }
      poolCtx.putImageData(poolOut, 0, 0);
    };
    img.onerror = () => setLoadError(true);
    img.src = imageSrc;
  }, [imageSrc, filterKey]);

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

  const activeKernel = FILTERS[filterKey].kernel;

  return (
    <div className="flex flex-col h-full rounded-lg border border-slate-200 bg-white p-3.5 gap-2.5">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2 shrink-0">
        <div className="flex flex-wrap items-center gap-1.5">
          {orderedSamples.map((sample) => (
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
          <span className="text-xs font-medium text-slate-500">Method:</span>
          <select
            value={filterKey}
            onChange={(e) => setFilterKey(e.target.value)}
            aria-label="Select CNN filter method"
            className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-900 cursor-pointer"
          >
            {Object.entries(FILTERS).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Visual Output Canvases */}
      {loadError ? (
        <div className="flex-1 flex items-center justify-center rounded border border-slate-200 bg-slate-50 text-xs text-slate-600">
          Could not render image in canvas. Please choose another sample or upload a local image.
        </div>
      ) : layout === 'row' ? (
        <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch min-h-0">
          <div className="flex flex-col items-center justify-between rounded-lg border border-slate-200 bg-slate-50/40 p-2 min-h-0 overflow-hidden">
            <div className="flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden">
              <canvas
                ref={origCanvasRef}
                width={SIZE}
                height={SIZE}
                className="h-full w-auto max-h-full max-w-full aspect-square rounded border border-slate-300 bg-slate-100"
              />
            </div>
            <span className="mt-1.5 text-xs font-semibold text-slate-800 shrink-0 text-center">
              1. Input Image ({SIZE}×{SIZE})
            </span>
          </div>

          <div className="flex flex-col items-center justify-between rounded-lg border border-slate-200 bg-slate-50/40 p-2 min-h-0 overflow-hidden">
            <div className="flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden">
              <canvas
                ref={convCanvasRef}
                width={SIZE}
                height={SIZE}
                className="h-full w-auto max-h-full max-w-full aspect-square rounded border border-slate-300 bg-slate-900"
              />
            </div>
            <span className="mt-1.5 text-xs font-semibold text-slate-800 shrink-0 text-center">
              2. Conv Map (Cyan:+ / Org:−)
            </span>
          </div>

          <div className="flex flex-col items-center justify-between rounded-lg border border-slate-200 bg-slate-50/40 p-2 min-h-0 overflow-hidden">
            <div className="flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden">
              <canvas
                ref={reluCanvasRef}
                width={SIZE}
                height={SIZE}
                className="h-full w-auto max-h-full max-w-full aspect-square rounded border border-slate-300 bg-slate-900"
              />
            </div>
            <span className="mt-1.5 text-xs font-semibold text-slate-800 shrink-0 text-center">
              3. ReLU Output max(0, x)
            </span>
          </div>

          <div className="flex flex-col items-center justify-between rounded-lg border border-blue-200 bg-blue-50/30 p-2 min-h-0 overflow-hidden">
            <div className="flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden">
              <canvas
                ref={poolCanvasRef}
                width={SIZE / 2}
                height={SIZE / 2}
                className="h-full w-auto max-h-full max-w-full aspect-square rounded border border-slate-300 bg-slate-900 [image-rendering:pixelated]"
              />
            </div>
            <span className="mt-1.5 text-xs font-semibold text-blue-800 shrink-0 text-center">
              4. MaxPool 2×2 ({SIZE / 2}×{SIZE / 2})
            </span>
          </div>
        </div>
      ) : (
        <div className="flex-1 grid grid-cols-12 gap-3 items-stretch min-h-0">
          {/* 2x2 grid of Input, Conv, ReLU, Pool */}
          <div
            className={`${
              hideKernelGrid ? 'col-span-12' : 'col-span-9'
            } grid grid-cols-2 grid-rows-2 gap-2.5 h-full min-h-0`}
          >
            <div className="flex flex-col items-center justify-center min-h-0">
              <canvas
                ref={origCanvasRef}
                width={SIZE}
                height={SIZE}
                className="h-full max-h-[210px] w-auto max-w-full aspect-square rounded border border-slate-300 bg-slate-100"
              />
              <span className="mt-1 text-xs font-semibold text-slate-800 shrink-0">
                1. Input Image ({SIZE}×{SIZE})
              </span>
            </div>

            <div className="flex flex-col items-center justify-center min-h-0">
              <canvas
                ref={convCanvasRef}
                width={SIZE}
                height={SIZE}
                className="h-full max-h-[210px] w-auto max-w-full aspect-square rounded border border-slate-300 bg-slate-900"
              />
              <span className="mt-1 text-xs font-semibold text-slate-800 shrink-0">
                2. Conv Map (Cyan:+ / Org:−)
              </span>
            </div>

            <div className="flex flex-col items-center justify-center min-h-0">
              <canvas
                ref={reluCanvasRef}
                width={SIZE}
                height={SIZE}
                className="h-full max-h-[210px] w-auto max-w-full aspect-square rounded border border-slate-300 bg-slate-900"
              />
              <span className="mt-1 text-xs font-semibold text-slate-800 shrink-0">
                3. ReLU Output max(0, x)
              </span>
            </div>

            <div className="flex flex-col items-center justify-center min-h-0">
              <canvas
                ref={poolCanvasRef}
                width={SIZE / 2}
                height={SIZE / 2}
                className="h-full max-h-[210px] w-auto max-w-full aspect-square rounded border border-slate-300 bg-slate-900 [image-rendering:pixelated]"
              />
              <span className="mt-1 text-xs font-semibold text-blue-800 shrink-0">
                4. MaxPool 2×2 ({SIZE / 2}×{SIZE / 2})
              </span>
            </div>
          </div>

          {/* 3x3 Kernel Matrix Sidebar */}
          {!hideKernelGrid && (
            <div className="col-span-3 flex flex-col items-center justify-center rounded-lg border border-teal-200 bg-teal-50/50 p-3 h-full">
              <span className="text-xs font-semibold text-teal-900 mb-2">Active 3×3 Kernel</span>
              <div className="grid grid-cols-3 gap-1">
                {activeKernel.flatMap((row, r) =>
                  row.map((w, c) => (
                    <div
                      key={`${r}-${c}`}
                      className="h-9 w-9 rounded bg-white border border-teal-300 flex items-center justify-center font-mono text-sm font-semibold text-teal-950 tabular-nums"
                    >
                      {w}
                    </div>
                  ))
                )}
              </div>
              <span className="mt-2.5 text-[11px] text-slate-600 text-center leading-snug">
                Live HTML5 Canvas 2D convolution · S=1, P=1
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
