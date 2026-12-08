import React from 'react';
import { DiagramId } from '../../data/curriculum/types';

export const renderDiagramPart1 = (id: DiagramId): React.ReactNode | null => {
  switch (id) {
    case 'cnn-vs-ann':
      return (
        <svg viewBox="0 0 940 340" className="w-full h-full">
          <defs>
            <marker id="arrSlate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#64748b" />
            </marker>
            <marker id="arrAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#d97706" />
            </marker>
            <marker id="arrTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0d9488" />
            </marker>
            <marker id="arrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#2563eb" />
            </marker>
            <marker id="arrEmerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#059669" />
            </marker>
          </defs>

          {/* ================= TOP TRACK: CONVENTIONAL MLP (TRADITIONAL ANN) ================= */}
          <rect x="8" y="8" width="924" height="148" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" />
          <text x="24" y="27" className="fill-slate-900 text-[12.5px] font-bold">
            Conventional MLP (Traditional ANN)
          </text>
          <text x="916" y="27" textAnchor="end" className="fill-slate-500 text-[10.5px] font-medium">
            Early Flatten → All-to-All Dense Layers (Spatial Structure Destroyed)
          </text>

          {/* MLP 1. Input Image (2D Grid) */}
          <rect x="24" y="50" width="66" height="66" rx="5" fill="#ffffff" stroke="#64748b" strokeWidth="1.4" />
          {[66, 83, 100].map((v, idx) => (
            <React.Fragment key={`mlp-grid-${idx}`}>
              <line x1="24" y1={v} x2="90" y2={v} stroke="#e2e8f0" strokeWidth="0.9" />
              <line x1={40 + idx * 17} y1="50" x2={40 + idx * 17} y2="116" stroke="#e2e8f0" strokeWidth="0.9" />
            </React.Fragment>
          ))}
          <text x="57" y="79" textAnchor="middle" className="fill-slate-900 text-[10px] font-mono font-semibold">
            28×28×1
          </text>
          <text x="57" y="95" textAnchor="middle" className="fill-slate-600 text-[9px]">
            Input Image
          </text>
          <text x="57" y="136" textAnchor="middle" className="fill-slate-500 text-[9.5px]">
            2D Grid
          </text>

          {/* Arrow Input -> Flatten */}
          <line x1="93" y1="83" x2="124" y2="83" stroke="#64748b" strokeWidth="1.6" markerEnd="url(#arrSlate)" />

          {/* MLP 2. Flatten Block */}
          <rect x="128" y="45" width="72" height="76" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.4" />
          <rect x="136" y="53" width="11" height="60" rx="2" fill="#fde68a" stroke="#b45309" strokeWidth="1.1" />
          {[65, 77, 89, 101].map((yy) => (
            <line key={`vec-${yy}`} x1="136" y1={yy} x2="147" y2={yy} stroke="#b45309" strokeWidth="0.9" />
          ))}
          <text x="173" y="74" textAnchor="middle" className="fill-amber-950 text-[10px] font-bold">
            Flatten
          </text>
          <text x="173" y="89" textAnchor="middle" className="fill-amber-900 text-[9.5px] font-mono font-semibold">
            784×1
          </text>
          <text x="173" y="104" textAnchor="middle" className="fill-amber-800 text-[8.5px]">
            1D Vector
          </text>
          <text x="164" y="136" textAnchor="middle" className="fill-amber-700 text-[9.5px] font-medium">
            2D → 1D
          </text>

          {/* Dense Mesh 1 -> FC1 */}
          {[55, 69, 83, 97, 111].map((y1, i) =>
            [55, 69, 83, 97, 111].map((y2, j) => (
              <line
                key={`mlp-m1-${i}-${j}`}
                x1="201"
                y1={y1}
                x2="255"
                y2={y2}
                stroke="#94a3b8"
                strokeWidth="0.85"
                opacity="0.65"
              />
            ))
          )}
          <text x="228" y="44" textAnchor="middle" className="fill-slate-600 text-[9px] font-medium">
            Dense W₁
          </text>

          {/* MLP 3. FC1 + ReLU */}
          <rect x="256" y="45" width="104" height="76" rx="6" fill="#ffffff" stroke="#64748b" strokeWidth="1.4" />
          {[57, 70, 83, 96, 109].map((cy) => (
            <circle key={`fc1-n-${cy}`} cx="272" cy={cy} r="3.6" fill="#e2e8f0" stroke="#475569" strokeWidth="1.1" />
          ))}
          <text x="318" y="72" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-bold">
            FC₁ + ReLU
          </text>
          <text x="318" y="88" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-mono">
            512 units
          </text>
          <text x="318" y="104" textAnchor="middle" fill="#475569" fontFamily="Georgia, serif" fontStyle="italic" fontSize="9.5">
            σ(W₁x + b₁)
          </text>
          <text x="308" y="136" textAnchor="middle" className="fill-slate-500 text-[9.5px] font-mono">
            ~401K params
          </text>

          {/* Dense Mesh 2 -> FC2 */}
          {[57, 70, 83, 96, 109].map((y1, i) =>
            [60, 75, 91, 106].map((y2, j) => (
              <line
                key={`mlp-m2-${i}-${j}`}
                x1="361"
                y1={y1}
                x2="415"
                y2={y2}
                stroke="#94a3b8"
                strokeWidth="0.85"
                opacity="0.65"
              />
            ))
          )}
          <text x="388" y="44" textAnchor="middle" className="fill-slate-600 text-[9px] font-medium">
            Dense W₂
          </text>

          {/* MLP 4. FC2 + ReLU */}
          <rect x="416" y="45" width="104" height="76" rx="6" fill="#ffffff" stroke="#64748b" strokeWidth="1.4" />
          {[60, 75, 91, 106].map((cy) => (
            <circle key={`fc2-n-${cy}`} cx="432" cy={cy} r="3.6" fill="#e2e8f0" stroke="#475569" strokeWidth="1.1" />
          ))}
          <text x="478" y="72" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-bold">
            FC₂ + ReLU
          </text>
          <text x="478" y="88" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-mono">
            256 units
          </text>
          <text x="478" y="104" textAnchor="middle" fill="#475569" fontFamily="Georgia, serif" fontStyle="italic" fontSize="9.5">
            σ(W₂h₁ + b₂)
          </text>
          <text x="468" y="136" textAnchor="middle" className="fill-slate-500 text-[9.5px] font-mono">
            ~131K params
          </text>

          {/* Dense Mesh 3 -> Output FC */}
          {[60, 75, 91, 106].map((y1, i) =>
            [64, 83, 102].map((y2, j) => (
              <line
                key={`mlp-m3-${i}-${j}`}
                x1="521"
                y1={y1}
                x2="573"
                y2={y2}
                stroke="#94a3b8"
                strokeWidth="0.9"
                opacity="0.7"
              />
            ))
          )}
          <text x="547" y="44" textAnchor="middle" className="fill-slate-600 text-[9px] font-medium">
            Dense W₃
          </text>

          {/* MLP 5. Output FC + Softmax */}
          <rect x="574" y="48" width="118" height="70" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="1.4" />
          {[64, 83, 102].map((cy) => (
            <circle key={`mlp-out-${cy}`} cx="591" cy={cy} r="3.8" fill="#a7f3d0" stroke="#059669" strokeWidth="1.2" />
          ))}
          <text x="644" y="74" textAnchor="middle" className="fill-emerald-950 text-[10.5px] font-bold">
            FC + Softmax
          </text>
          <text x="644" y="90" textAnchor="middle" className="fill-emerald-800 text-[9.5px] font-mono">
            K Classes
          </text>
          <text x="644" y="105" textAnchor="middle" fill="#065f46" fontFamily="Georgia, serif" fontStyle="italic" fontSize="9.5">
            P(y | x)
          </text>
          <text x="633" y="136" textAnchor="middle" className="fill-emerald-800 text-[9.5px]">
            Class Logits
          </text>

          {/* Arrow -> MLP Outcome Card */}
          <line x1="694" y1="83" x2="726" y2="83" stroke="#059669" strokeWidth="1.6" markerEnd="url(#arrEmerald)" />

          {/* MLP Summary Card */}
          <rect x="730" y="43" width="186" height="80" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="742" y="61" className="fill-slate-900 text-[10.5px] font-bold">
            Output ŷ  (MLP Limitations)
          </text>
          <text x="742" y="78" className="fill-slate-600 text-[9.5px]">
            • Pixel adjacency lost at Flatten
          </text>
          <text x="742" y="94" className="fill-slate-600 text-[9.5px]">
            • Parameter explosion on big images
          </text>
          <text x="742" y="110" className="fill-amber-700 text-[9.5px] font-medium">
            • No translation equivariance
          </text>

          {/* ================= BOTTOM TRACK: CONVENTIONAL CNN ARCHITECTURE ================= */}
          <rect x="8" y="166" width="924" height="166" rx="10" fill="#f0f7ff" stroke="#93c5fd" strokeWidth="1.3" />
          <text x="24" y="185" className="fill-blue-950 text-[12.5px] font-bold">
            Conventional CNN (Standard Backbone + Head Blocks)
          </text>
          <text x="916" y="185" textAnchor="end" className="fill-blue-700 text-[10.5px] font-medium">
            Spatial Feature Extraction (Conv + ReLU → Pool)  →  Classifier Head (Flatten / FC + Softmax)
          </text>

          {/* CNN 1. Input RGB Tensor (Stacked 3D Planes) */}
          <rect x="36" y="206" width="56" height="56" rx="4" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.2" />
          <rect x="30" y="212" width="56" height="56" rx="4" fill="#dcfce7" stroke="#059669" strokeWidth="1.2" />
          <rect x="24" y="218" width="56" height="56" rx="4" fill="#ffffff" stroke="#2563eb" strokeWidth="1.5" />
          {/* 3x3 Local Receptive Field Patch */}
          <rect x="33" y="227" width="16" height="16" rx="1.5" fill="#99f6e4" stroke="#0d9488" strokeWidth="1.4" />
          <text x="52" y="261" textAnchor="middle" className="fill-slate-900 text-[9.5px] font-mono font-semibold">
            H×W×3
          </text>
          <text x="52" y="294" textAnchor="middle" className="fill-blue-900 text-[9.5px] font-medium">
            RGB Input
          </text>

          {/* Receptive field projection cues + Arrow Input -> Conv1 */}
          <line x1="49" y1="227" x2="122" y2="232" stroke="#0d9488" strokeWidth="1" strokeDasharray="3 2" opacity="0.7" />
          <line x1="49" y1="243" x2="122" y2="236" stroke="#0d9488" strokeWidth="1" strokeDasharray="3 2" opacity="0.7" />
          <line x1="94" y1="246" x2="121" y2="246" stroke="#0d9488" strokeWidth="1.7" markerEnd="url(#arrTeal)" />
          <text x="108" y="224" textAnchor="middle" className="fill-teal-800 text-[8.5px] font-semibold">
            K×K
          </text>

          {/* CNN 2. Conv1 + ReLU Block (3D Feature Map Stack) */}
          <rect x="137" y="203" width="84" height="66" rx="5" fill="#99f6e4" stroke="#0d9488" strokeWidth="1.1" />
          <rect x="131" y="209" width="84" height="66" rx="5" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.2" />
          <rect x="125" y="215" width="84" height="66" rx="5" fill="#f0fdfa" stroke="#0d9488" strokeWidth="1.6" />
          <text x="167" y="237" textAnchor="middle" className="fill-teal-950 text-[10.5px] font-bold">
            Conv₁ + ReLU
          </text>
          <text x="167" y="252" textAnchor="middle" className="fill-teal-800 text-[9px]">
            3×3 shared kernels
          </text>
          <text x="167" y="268" textAnchor="middle" className="fill-teal-900 text-[9px] font-mono font-semibold">
            H×W×C₁
          </text>
          <text x="167" y="294" textAnchor="middle" className="fill-teal-800 text-[9.5px]">
            Edges &amp; Textures
          </text>

          {/* Arrow Conv1 -> Pool1 */}
          <line x1="223" y1="246" x2="249" y2="246" stroke="#2563eb" strokeWidth="1.7" markerEnd="url(#arrBlue)" />

          {/* CNN 3. MaxPool1 Block (Spatially Downsampled Stack) */}
          <rect x="263" y="214" width="66" height="50" rx="5" fill="#bfdbfe" stroke="#2563eb" strokeWidth="1.1" />
          <rect x="258" y="219" width="66" height="50" rx="5" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.2" />
          <rect x="253" y="224" width="66" height="50" rx="5" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.6" />
          <text x="286" y="242" textAnchor="middle" className="fill-blue-950 text-[10px] font-bold">
            Pool₁
          </text>
          <text x="286" y="255" textAnchor="middle" className="fill-blue-800 text-[8.5px] font-mono">
            2×2, S=2
          </text>
          <text x="286" y="268" textAnchor="middle" className="fill-blue-900 text-[8.5px] font-mono font-semibold">
            H/2×W/2×C₁
          </text>
          <text x="288" y="294" textAnchor="middle" className="fill-blue-800 text-[9.5px]">
            Downsample
          </text>

          {/* Arrow Pool1 -> Conv2 */}
          <line x1="331" y1="246" x2="357" y2="246" stroke="#0d9488" strokeWidth="1.7" markerEnd="url(#arrTeal)" />

          {/* CNN 4. Conv2 + ReLU Block (Deeper Channel Stack) */}
          <rect x="377" y="206" width="76" height="54" rx="5" fill="#5eead4" stroke="#0d9488" strokeWidth="1.1" />
          <rect x="372" y="211" width="76" height="54" rx="5" fill="#99f6e4" stroke="#0d9488" strokeWidth="1.1" />
          <rect x="367" y="216" width="76" height="54" rx="5" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.2" />
          <rect x="362" y="221" width="76" height="54" rx="5" fill="#f0fdfa" stroke="#0d9488" strokeWidth="1.6" />
          <text x="400" y="239" textAnchor="middle" className="fill-teal-950 text-[10px] font-bold">
            Conv₂ + ReLU
          </text>
          <text x="400" y="253" textAnchor="middle" className="fill-teal-800 text-[8.5px]">
            Deeper filters
          </text>
          <text x="400" y="266" textAnchor="middle" className="fill-teal-900 text-[8.5px] font-mono font-semibold">
            H/2×W/2×C₂
          </text>
          <text x="403" y="294" textAnchor="middle" className="fill-teal-800 text-[9.5px]">
            Semantic Parts
          </text>

          {/* Arrow Conv2 -> Pool2 */}
          <line x1="455" y1="246" x2="480" y2="246" stroke="#2563eb" strokeWidth="1.7" markerEnd="url(#arrBlue)" />

          {/* CNN 5. MaxPool2 Block (Compact High-Depth Volume) */}
          <rect x="498" y="215" width="58" height="44" rx="5" fill="#93c5fd" stroke="#2563eb" strokeWidth="1.1" />
          <rect x="494" y="219" width="58" height="44" rx="5" fill="#bfdbfe" stroke="#2563eb" strokeWidth="1.1" />
          <rect x="490" y="223" width="58" height="44" rx="5" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.2" />
          <rect x="486" y="227" width="58" height="44" rx="5" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.6" />
          <text x="515" y="242" textAnchor="middle" className="fill-blue-950 text-[9.5px] font-bold">
            Pool₂
          </text>
          <text x="515" y="254" textAnchor="middle" className="fill-blue-800 text-[8px] font-mono">
            2×2, S=2
          </text>
          <text x="515" y="266" textAnchor="middle" className="fill-blue-900 text-[8px] font-mono font-semibold">
            H/4×W/4×C₂
          </text>
          <text x="518" y="294" textAnchor="middle" className="fill-blue-800 text-[9.5px]">
            Compact Map
          </text>

          {/* Arrow Pool2 -> Flatten / GAP */}
          <line x1="558" y1="246" x2="583" y2="246" stroke="#d97706" strokeWidth="1.7" markerEnd="url(#arrAmber)" />

          {/* CNN 6. Late Flatten / Global Avg Pool */}
          <rect x="587" y="212" width="66" height="68" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.4" />
          <rect x="594" y="220" width="9" height="52" rx="2" fill="#fde68a" stroke="#b45309" strokeWidth="1.1" />
          <text x="627" y="239" textAnchor="middle" className="fill-amber-950 text-[9.5px] font-bold">
            Flatten
          </text>
          <text x="627" y="252" textAnchor="middle" className="fill-amber-900 text-[8.5px]">
            or GAP
          </text>
          <text x="627" y="266" textAnchor="middle" className="fill-amber-800 text-[8.5px] font-mono">
            1D Feat
          </text>
          <text x="620" y="294" textAnchor="middle" className="fill-amber-700 text-[9.5px]">
            Vectorize
          </text>

          {/* Arrow Flatten -> FC + Softmax */}
          <line x1="655" y1="246" x2="679" y2="246" stroke="#059669" strokeWidth="1.7" markerEnd="url(#arrEmerald)" />

          {/* CNN 7. FC + Softmax Head */}
          <rect x="683" y="212" width="102" height="68" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="1.4" />
          {[227, 246, 265].map((cy) => (
            <circle key={`cnn-out-${cy}`} cx="699" cy={cy} r="3.6" fill="#a7f3d0" stroke="#059669" strokeWidth="1.2" />
          ))}
          <text x="744" y="238" textAnchor="middle" className="fill-emerald-950 text-[10px] font-bold">
            FC + Softmax
          </text>
          <text x="744" y="253" textAnchor="middle" className="fill-emerald-800 text-[9px] font-mono">
            K Classes
          </text>
          <text x="744" y="268" textAnchor="middle" fill="#065f46" fontFamily="Georgia, serif" fontStyle="italic" fontSize="9.5">
            P(y | x)
          </text>
          <text x="734" y="294" textAnchor="middle" className="fill-emerald-800 text-[9.5px]">
            Classifier
          </text>

          {/* Arrow -> CNN Output Summary */}
          <line x1="787" y1="246" x2="808" y2="246" stroke="#059669" strokeWidth="1.7" markerEnd="url(#arrEmerald)" />

          {/* CNN Advantages Card */}
          <rect x="812" y="208" width="106" height="76" rx="6" fill="#ffffff" stroke="#0d9488" strokeWidth="1.3" />
          <text x="822" y="226" className="fill-blue-950 text-[10.5px] font-bold">
            Output ŷ
          </text>
          <text x="822" y="242" className="fill-teal-800 text-[9px] font-medium">
            • Shared K×K filters
          </text>
          <text x="822" y="257" className="fill-blue-800 text-[9px] font-medium">
            • 2D topology kept
          </text>
          <text x="822" y="272" className="fill-emerald-700 text-[9px] font-medium">
            • Shift equivariant
          </text>

          {/* Bottom Stage Grouping Brackets */}
          <line x1="24" y1="312" x2="556" y2="312" stroke="#0d9488" strokeWidth="1.3" />
          <line x1="24" y1="307" x2="24" y2="312" stroke="#0d9488" strokeWidth="1.3" />
          <line x1="556" y1="307" x2="556" y2="312" stroke="#0d9488" strokeWidth="1.3" />
          <text x="290" y="324" textAnchor="middle" className="fill-teal-900 text-[9.5px] font-semibold">
            Feature Extraction Backbone (Conv + ReLU + Pooling Blocks)
          </text>

          <line x1="587" y1="312" x2="918" y2="312" stroke="#059669" strokeWidth="1.3" />
          <line x1="587" y1="307" x2="587" y2="312" stroke="#059669" strokeWidth="1.3" />
          <line x1="918" y1="307" x2="918" y2="312" stroke="#059669" strokeWidth="1.3" />
          <text x="752" y="324" textAnchor="middle" className="fill-emerald-900 text-[9.5px] font-semibold">
            Classification Head (Vectorize → FC + Softmax)
          </text>
        </svg>
      );

    case 'rgb-tensor':
      return (
        <svg viewBox="0 0 560 320" className="w-full h-full">
          <text x="280" y="26" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Digital RGB Image Tensor: X ∈ ℝ
            <tspan dy="-5" fontSize="9.5">H × W × 3</tspan>
          </text>
          {/* Blue Channel (back) */}
          <rect x="164" y="54" width="166" height="166" rx="4" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.6" />
          <text x="320" y="74" textAnchor="end" className="fill-blue-800 text-[11px] font-mono font-semibold">B (c=2)</text>
          {/* Green Channel (mid) */}
          <rect x="124" y="84" width="166" height="166" rx="4" fill="#dcfce7" fillOpacity="0.88" stroke="#059669" strokeWidth="1.6" />
          <text x="280" y="104" textAnchor="end" className="fill-emerald-800 text-[11px] font-mono font-semibold">G (c=1)</text>
          {/* Red Channel (front) */}
          <rect x="84" y="114" width="166" height="166" rx="4" fill="#fee2e2" fillOpacity="0.9" stroke="#dc2626" strokeWidth="1.8" />
          <text x="96" y="134" className="fill-red-800 text-[11px] font-mono font-semibold">R (c=0)</text>
          {/* Grid lines on front R plane */}
          {[147, 180, 213, 246].map((v, i) => (
            <React.Fragment key={i}>
              <line x1="84" y1={v} x2="250" y2={v} stroke="#fca5a5" strokeWidth="0.9" />
              <line x1={84 + (i + 1) * 33.2} y1="114" x2={84 + (i + 1) * 33.2} y2="280" stroke="#fca5a5" strokeWidth="0.9" />
            </React.Fragment>
          ))}
          <text x="167" y="302" textAnchor="middle" className="fill-slate-700 text-[11px] font-mono">Width W = 224</text>
          <text x="58" y="198" textAnchor="middle" className="fill-slate-700 text-[11px] font-mono" transform="rotate(-90 58 198)">Height H = 224</text>

          {/* Right Legend */}
          <rect x="358" y="76" width="184" height="182" rx="6" fill="#f8fafc" stroke="#cbd5e1" />
          <text x="372" y="102" className="fill-slate-900 text-[12px] font-semibold">Channel Semantics</text>
          <text x="372" y="128" className="fill-red-700 text-[10.5px] font-mono">X[:, :, 0] → Red [0, 1]</text>
          <text x="372" y="150" className="fill-emerald-700 text-[10.5px] font-mono">X[:, :, 1] → Green [0, 1]</text>
          <text x="372" y="172" className="fill-blue-700 text-[10.5px] font-mono">X[:, :, 2] → Blue [0, 1]</text>
          <line x1="372" y1="190" x2="528" y2="190" stroke="#e2e8f0" />
          <text x="372" y="212" className="fill-slate-700 text-[11px]">PyTorch NCHW Layout:</text>
          <text x="372" y="234" className="fill-teal-800 text-[11px] font-mono font-semibold">(B, 3, H, W)</text>
        </svg>
      );

    case 'pixel-matrix':
      return (
        <svg viewBox="0 0 560 320" className="w-full h-full">
          <text x="280" y="28" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Grayscale Pixel Intensity Matrix (8-bit [0–255] → Normalized [0.0–1.0])
          </text>
          {/* Visual Shade Matrix */}
          {[
            [20, 40, 220, 240, 200],
            [30, 55, 230, 250, 210],
            [25, 45, 215, 245, 195],
            [180, 190, 225, 235, 205],
            [200, 210, 230, 240, 220],
          ].map((row, r) =>
            row.map((val, c) => {
              const hex = Math.round(val).toString(16).padStart(2, '0');
              const isDark = val < 120;
              return (
                <g key={`${r}-${c}`}>
                  <rect
                    x={36 + c * 42}
                    y={58 + r * 42}
                    width={40}
                    height={40}
                    rx={3}
                    fill={`#${hex}${hex}${hex}`}
                    stroke="#64748b"
                  />
                  <text
                    x={56 + c * 42}
                    y={82 + r * 42}
                    textAnchor="middle"
                    className={`${isDark ? 'fill-white' : 'fill-slate-900'} text-[10px] font-mono`}
                  >
                    {val}
                  </text>
                </g>
              );
            })
          )}
          <text x="140" y="290" textAnchor="middle" className="fill-slate-600 text-[11px]">
            Raw uint8 Intensity [0, 255]
          </text>

          {/* Arrow */}
          <line x1="258" y1="164" x2="300" y2="164" stroke="#0d9488" strokeWidth="2" />
          <polygon points="300 159, 310 164, 300 169" fill="#0d9488" />
          <text x="284" y="152" textAnchor="middle" className="fill-teal-800 text-[10px] font-mono">÷ 255</text>

          {/* Normalized Float Matrix */}
          {[
            [0.08, 0.16, 0.86, 0.94, 0.78],
            [0.12, 0.22, 0.90, 0.98, 0.82],
            [0.10, 0.18, 0.84, 0.96, 0.76],
            [0.71, 0.75, 0.88, 0.92, 0.80],
            [0.78, 0.82, 0.90, 0.94, 0.86],
          ].map((row, r) =>
            row.map((val, c) => (
              <g key={`n-${r}-${c}`}>
                <rect
                  x={320 + c * 42}
                  y={58 + r * 42}
                  width={40}
                  height={40}
                  rx={3}
                  fill="#f0fdfa"
                  stroke="#0d9488"
                />
                <text
                  x={340 + c * 42}
                  y={82 + r * 42}
                  textAnchor="middle"
                  className="fill-teal-900 text-[10px] font-mono"
                >
                  {val.toFixed(2)}
                </text>
              </g>
            ))
          )}
          <text x="424" y="290" textAnchor="middle" className="fill-teal-800 text-[11px] font-medium">
            Normalized Tensor float32 [0.0, 1.0]
          </text>
        </svg>
      );

    case 'mlp-parameter-explosion':
      return (
        <svg viewBox="0 0 560 320" className="w-full h-full">
          <text x="280" y="26" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Parameter Scaling: Dense MLP Flattening vs. Local CNN Filters
          </text>
          {/* Left: MLP */}
          <rect x="20" y="48" width="252" height="244" rx="8" fill="#fff7ed" stroke="#fdba74" />
          <text x="146" y="74" textAnchor="middle" className="fill-amber-950 text-[12px] font-semibold">
            Fully Connected First Layer
          </text>
          <text x="146" y="100" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-mono">
            Input: 224 × 224 × 3 = 150,528
          </text>
          <text x="146" y="120" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-mono">
            Hidden Neurons: 1,000
          </text>
          <rect x="36" y="138" width="220" height="58" rx="6" fill="#fff" stroke="#f59e0b" />
          <text x="146" y="162" textAnchor="middle" className="fill-amber-900 text-[11.5px] font-mono font-bold">
            150,528 × 1,000
          </text>
          <text x="146" y="183" textAnchor="middle" className="fill-red-700 text-[11.5px] font-mono font-bold">
            = 150,528,000 params
          </text>
          <text x="36" y="222" className="fill-slate-700 text-[10.5px]">
            • Destroys 2D neighborhood geometry
          </text>
          <text x="36" y="244" className="fill-slate-700 text-[10.5px]">
            • Severe overfitting &amp; memory cost
          </text>
          <text x="36" y="266" className="fill-slate-700 text-[10.5px]">
            • Re-learns edges at every pixel
          </text>

          {/* Right: CNN */}
          <rect x="288" y="48" width="252" height="244" rx="8" fill="#eff6ff" stroke="#93c5fd" />
          <text x="414" y="74" textAnchor="middle" className="fill-blue-950 text-[12px] font-semibold">
            Convolutional Layer (64 Filters)
          </text>
          <text x="414" y="100" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-mono">
            Input: 224 × 224 × 3
          </text>
          <text x="414" y="120" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-mono">
            Kernel: 3 × 3 × 3, Out: 64
          </text>
          <rect x="304" y="138" width="220" height="58" rx="6" fill="#fff" stroke="#2563eb" />
          <text x="414" y="162" textAnchor="middle" className="fill-blue-900 text-[11.5px] font-mono font-bold">
            (3 × 3 × 3 + 1) × 64
          </text>
          <text x="414" y="183" textAnchor="middle" className="fill-teal-700 text-[11.5px] font-mono font-bold">
            = 1,792 params (84,000× less)
          </text>
          <text x="304" y="222" className="fill-slate-700 text-[10.5px]">
            • Local fields preserve 2D grid
          </text>
          <text x="304" y="244" className="fill-slate-700 text-[10.5px]">
            • Weight sharing across all (i, j)
          </text>
          <text x="304" y="266" className="fill-slate-700 text-[10.5px]">
            • Translation equivariant responses
          </text>
        </svg>
      );

    case 'biological-receptive-field':
      return (
        <svg viewBox="0 0 560 320" className="w-full h-full">
          <defs>
            <marker id="arrow-bio-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#334155" />
            </marker>
          </defs>
          <text x="280" y="26" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Hierarchical Visual Processing: Biological Cortex → CNN Layers
          </text>
          {[
            { x: 20, title: 'Retina / Input', sub: 'Pixel Intensities', tag: 'Layer 0', color: '#f1f5f9', stroke: '#64748b' },
            { x: 156, title: 'V1 / Conv1', sub: 'Oriented Edges', tag: 'Simple Cells', color: '#eff6ff', stroke: '#2563eb' },
            { x: 292, title: 'V2–V4 / Conv2', sub: 'Textures & Motifs', tag: 'Complex Cells', color: '#f0fdfa', stroke: '#0d9488' },
            { x: 428, title: 'IT / Deep Conv', sub: 'Parts & Semantics', tag: 'Object Level', color: '#eef2ff', stroke: '#4f46e5' },
          ].map((stage, idx) => (
            <g key={stage.title}>
              <rect x={stage.x} y="60" width="112" height="196" rx="8" fill={stage.color} stroke={stage.stroke} strokeWidth="1.5" />
              <text x={stage.x + 56} y="86" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold">
                {stage.title}
              </text>
              <text x={stage.x + 56} y="104" textAnchor="middle" className="fill-slate-600 text-[10px]">
                {stage.tag}
              </text>
              {/* Visual motif inside box */}
              <rect x={stage.x + 18} y="120" width="76" height="76" rx="4" fill="#fff" stroke={stage.stroke} />
              {idx === 0 && (
                <g>
                  <rect x={stage.x + 28} y="130" width="56" height="56" fill="#cbd5e1" />
                  <circle cx={stage.x + 56} cy="158" r="16" fill="#334155" />
                </g>
              )}
              {idx === 1 && (
                <g stroke="#2563eb" strokeWidth="2.5">
                  <line x1={stage.x + 30} y1="136" x2={stage.x + 82} y2="136" />
                  <line x1={stage.x + 32} y1="182" x2={stage.x + 80} y2="144" />
                  <line x1={stage.x + 56} y1="128" x2={stage.x + 56} y2="188" />
                </g>
              )}
              {idx === 2 && (
                <g fill="none" stroke="#0d9488" strokeWidth="2">
                  <rect x={stage.x + 32} y="134" width="22" height="22" />
                  <circle cx={stage.x + 70} cy="168" r="14" />
                  <path d={`M ${stage.x + 30} 180 Q ${stage.x + 56} 148 ${stage.x + 82} 180`} />
                </g>
              )}
              {idx === 3 && (
                <g fill="none" stroke="#4f46e5" strokeWidth="2">
                  <circle cx={stage.x + 56} cy="158" r="24" />
                  <circle cx={stage.x + 48} cy="152" r="3" fill="#4f46e5" />
                  <circle cx={stage.x + 64} cy="152" r="3" fill="#4f46e5" />
                  <path d={`M ${stage.x + 45} 168 Q ${stage.x + 56} 178 ${stage.x + 67} 168`} />
                </g>
              )}
              <text x={stage.x + 56} y="232" textAnchor="middle" className="fill-slate-800 text-[10px] font-medium">
                {stage.sub}
              </text>
              {idx < 3 && (
                <line
                  x1={stage.x + 114}
                  y1="158"
                  x2={stage.x + 132}
                  y2="158"
                  stroke="#334155"
                  strokeWidth="1.8"
                  markerEnd="url(#arrow-bio-slate)"
                />
              )}
            </g>
          ))}
          <text x="280" y="290" textAnchor="middle" className="fill-slate-600 text-[10.5px]">
            Hubel &amp; Wiesel (1962): Local receptive fields + hierarchical pooling inspire modern ConvNets
          </text>
        </svg>
      );

    case 'overall-cnn-pipeline':
    case 'feature-extraction-flow': {
      const stages = [
        { x: 22, w: 38, h: 96, depth: 3, title: 'Input', dim: '32×32×3', op: 'Conv₁', stage: 'backbone', fill: '#f1f5f9', stroke: '#64748b', side: '#cbd5e1', sliceColors: ['#fca5a5', '#86efac', '#93c5fd'] },
        { x: 102, w: 34, h: 84, depth: 5, title: 'Conv+ReLU', dim: '28×28×16', op: 'Pool₁', stage: 'backbone', fill: '#dbeafe', stroke: '#2563eb', side: '#93c5fd' },
        { x: 184, w: 26, h: 62, depth: 5, title: 'MaxPool', dim: '14×14×16', op: 'Conv₂', stage: 'backbone', fill: '#ccfbf1', stroke: '#0d9488', side: '#5eead4' },
        { x: 256, w: 22, h: 50, depth: 7, title: 'Conv+ReLU', dim: '10×10×32', op: 'Pool₂', stage: 'backbone', fill: '#dbeafe', stroke: '#2563eb', side: '#93c5fd' },
        { x: 332, w: 16, h: 36, depth: 7, title: 'MaxPool', dim: '5×5×32', op: 'GAP/Flat', stage: 'backbone', fill: '#ccfbf1', stroke: '#0d9488', side: '#5eead4' },
      ];
      const baseCenterY = 132;

      return (
        <svg viewBox="0 0 600 300" className="w-full h-full">
          <defs>
            <marker id="arrow-pipe-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
          </defs>

          <text x="300" y="22" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            CNN Architecture: Two Functional Sub-Networks &amp; Spatial-to-Channel Tradeoff
          </text>

          {/* Zone 1 Frame: Feature Extraction Backbone */}
          <rect x="10" y="38" width="380" height="218" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="200" y="56" textAnchor="middle" className="fill-blue-900 text-[11px] font-semibold">
            1. Feature Extraction Backbone (Spatial H,W ↓ · Depth C ↑)
          </text>

          {/* Zone 2 Frame: Classification Head */}
          <rect x="404" y="38" width="186" height="218" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="497" y="56" textAnchor="middle" className="fill-indigo-900 text-[11px] font-semibold">
            2. Classification Head
          </text>

          {/* 3D Stacked Feature Volumes in Backbone */}
          {stages.map((st, idx) => {
            const topY = baseCenterY - st.h / 2;
            const slices = st.depth;
            const dx = 3.2;
            const dy = -2.2;
            const stackWidth = st.w + (slices - 1) * dx;
            return (
              <g key={st.title + idx}>
                {/* Back-to-front depth slices */}
                {Array.from({ length: slices }, (_, s) => {
                  const rev = slices - 1 - s;
                  const sx = st.x + rev * dx;
                  const sy = topY + rev * dy;
                  const sliceFill = st.sliceColors
                    ? st.sliceColors[rev % st.sliceColors.length]
                    : rev === 0
                    ? st.fill
                    : st.side;
                  return (
                    <rect
                      key={s}
                      x={sx}
                      y={sy}
                      width={st.w}
                      height={st.h}
                      rx="2.5"
                      fill={sliceFill}
                      fillOpacity={rev === 0 ? 0.96 : 0.72}
                      stroke={st.stroke}
                      strokeWidth={rev === 0 ? 1.5 : 0.9}
                    />
                  );
                })}

                <text x={st.x + st.w / 2} y="210" textAnchor="middle" className="fill-slate-900 text-[9.5px] font-semibold">
                  {st.title}
                </text>
                <text x={st.x + st.w / 2} y="224" textAnchor="middle" className="fill-slate-600 text-[8.5px] font-mono">
                  {st.dim}
                </text>

                {/* Arrow to next stage */}
                {idx < stages.length - 1 ? (
                  <g>
                    <line
                      x1={st.x + stackWidth + 4}
                      y1={baseCenterY}
                      x2={stages[idx + 1].x - 5}
                      y2={baseCenterY}
                      stroke="#475569"
                      strokeWidth="1.4"
                      markerEnd="url(#arrow-pipe-slate)"
                    />
                    <text
                      x={(st.x + stackWidth + stages[idx + 1].x) / 2}
                      y={baseCenterY - 8}
                      textAnchor="middle"
                      className="fill-slate-600 text-[8px] font-mono"
                    >
                      {st.op}
                    </text>
                  </g>
                ) : (
                  <g>
                    <line
                      x1={st.x + stackWidth + 5}
                      y1={baseCenterY}
                      x2="416"
                      y2={baseCenterY}
                      stroke="#475569"
                      strokeWidth="1.5"
                      markerEnd="url(#arrow-pipe-slate)"
                    />
                    <text x="396" y={baseCenterY - 10} textAnchor="middle" className="fill-slate-700 text-[8px] font-mono">
                      GAP
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Head Stage 1: Flatten / GAP 1D Vector */}
          <rect x="422" y="84" width="16" height="96" rx="3" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.4" />
          {[96, 112, 128, 144, 160].map((cy) => (
            <circle key={cy} cx="430" cy={cy} r="3" fill="#475569" />
          ))}
          <text x="430" y="210" textAnchor="middle" className="fill-slate-900 text-[9px] font-semibold">GAP/Flat</text>
          <text x="430" y="224" textAnchor="middle" className="fill-slate-600 text-[8.5px] font-mono">128-D</text>

          {/* Dense Connections GAP -> FC */}
          {[96, 112, 128, 144, 160].map((y1) =>
            [102, 122, 142, 162].map((y2) => (
              <line key={`${y1}-${y2}`} x1="438" y1={y1} x2="472" y2={y2} stroke="#818cf8" strokeWidth="0.9" strokeOpacity="0.65" />
            ))
          )}

          {/* Head Stage 2: FC Layer */}
          <rect x="472" y="90" width="28" height="84" rx="5" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.5" />
          {[102, 122, 142, 162].map((cy) => (
            <circle key={cy} cx="486" cy={cy} r="3.5" fill="#4f46e5" />
          ))}
          <text x="486" y="210" textAnchor="middle" className="fill-indigo-950 text-[9.5px] font-semibold">FC</text>
          <text x="486" y="224" textAnchor="middle" className="fill-slate-600 text-[8.5px] font-mono">10 logits</text>

          <line x1="502" y1={baseCenterY} x2="518" y2={baseCenterY} stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-pipe-slate)" />

          {/* Head Stage 3: Softmax Probability Bars */}
          <rect x="522" y="92" width="56" height="80" rx="5" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
          {[
            { y: 104, w: 38, c: '#059669' },
            { y: 122, w: 14, c: '#34d399' },
            { y: 140, w: 8, c: '#6ee7b7' },
            { y: 158, w: 5, c: '#a7f3d0' },
          ].map((bar, bi) => (
            <rect key={bi} x="530" y={bar.y} width={bar.w} height="8" rx="2" fill={bar.c} />
          ))}
          <text x="550" y="210" textAnchor="middle" className="fill-emerald-950 text-[9.5px] font-semibold">Softmax</text>
          <text x="550" y="224" textAnchor="middle" className="fill-emerald-800 text-[8.5px] font-mono">P(y|X)</text>

          {/* Bottom Tensor Flow Summary */}
          <text x="300" y="280" textAnchor="middle" className="fill-slate-600 text-[10.5px]">
            Each stage transforms (N, C_in, H_in, W_in) → (N, C_out, H_out, W_out): spatial grid shrinks as semantic channel depth grows
          </text>
        </svg>
      );
    }

    case 'forward-propagation-flow':
      return (
        <svg viewBox="0 0 640 280" className="w-full h-full">
          <defs>
            <marker id="arrow-fwd-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
          </defs>

          <text x="320" y="24" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Forward Propagation: Sequential Composition &amp; Activation Caching
          </text>

          {/* Nodes: A^(0) -> A^(1) -> A^(2) -> h -> z */}
          {[
            {
              x: 18,
              w: 90,
              sup: '(0)',
              base: 'A',
              extra: ' = X',
              title: 'Input Batch',
              shape: '(N, 3, 32, 32)',
              bg: '#f8fafc',
              bd: '#64748b',
              badge: 'Cached',
              badgeBg: '#ccfbf1',
              badgeText: '#0f766e',
              fnSub: '1',
              fnOp: 'Conv→σ→Pool',
            },
            {
              x: 148,
              w: 94,
              sup: '(1)',
              base: 'A',
              extra: '',
              title: 'Block 1 Map',
              shape: '(N, 16, 16, 16)',
              bg: '#eff6ff',
              bd: '#2563eb',
              badge: 'Cached',
              badgeBg: '#ccfbf1',
              badgeText: '#0f766e',
              fnSub: '2',
              fnOp: 'Conv→σ→Pool',
            },
            {
              x: 282,
              w: 94,
              sup: '(2)',
              base: 'A',
              extra: '',
              title: 'Block 2 Map',
              shape: '(N, 32, 8, 8)',
              bg: '#f0fdfa',
              bd: '#0d9488',
              badge: 'Cached',
              badgeBg: '#ccfbf1',
              badgeText: '#0f766e',
              fnSub: '3',
              fnOp: 'Flatten / GAP',
            },
            {
              x: 416,
              w: 84,
              sup: '',
              base: 'h',
              extra: '',
              title: 'Vector',
              shape: '(N, 2048)',
              bg: '#eff6ff',
              bd: '#2563eb',
              badge: 'Cached',
              badgeBg: '#ccfbf1',
              badgeText: '#0f766e',
              fnSub: '4',
              fnOp: 'FC Linear',
            },
            {
              x: 540,
              w: 82,
              sup: '',
              base: 'z',
              extra: '',
              title: 'Logits',
              shape: '(N, 10)',
              bg: '#eef2ff',
              bd: '#4f46e5',
              badge: 'Output',
              badgeBg: '#e0e7ff',
              badgeText: '#3730a3',
              fnSub: '',
              fnOp: '',
            },
          ].map((node, idx, arr) => {
            const arrowMidX = idx < arr.length - 1 ? (node.x + node.w + arr[idx + 1].x) / 2 : 0;
            return (
              <g key={`${node.base}${node.sup}`}>
                <rect
                  x={node.x}
                  y="70"
                  width={node.w}
                  height="106"
                  rx="8"
                  fill={node.bg}
                  stroke={node.bd}
                  strokeWidth="1.6"
                />
                <rect
                  x={node.x + node.w / 2 - 24}
                  y="80"
                  width="48"
                  height="16"
                  rx="8"
                  fill={node.badgeBg}
                />
                <text
                  x={node.x + node.w / 2}
                  y="91"
                  textAnchor="middle"
                  fill={node.badgeText}
                  className="text-[8.5px] font-semibold"
                >
                  {node.badge}
                </text>
                <text
                  x={node.x + node.w / 2}
                  y="119"
                  textAnchor="middle"
                  fontFamily="Georgia, 'Times New Roman', serif"
                  className="fill-slate-900 text-[15px] font-bold"
                >
                  <tspan fontStyle="italic">{node.base}</tspan>
                  {node.sup && (
                    <tspan dy="-5" fontSize="9.5" fontStyle="normal" fontWeight="600">
                      {node.sup}
                    </tspan>
                  )}
                  {node.extra && (
                    <tspan dy={node.sup ? '5' : '0'} fontSize="13.5" fontStyle="italic">
                      {node.extra}
                    </tspan>
                  )}
                </text>
                <text
                  x={node.x + node.w / 2}
                  y="139"
                  textAnchor="middle"
                  className="fill-slate-700 text-[10px] font-medium"
                >
                  {node.title}
                </text>
                <text
                  x={node.x + node.w / 2}
                  y="160"
                  textAnchor="middle"
                  className="fill-slate-600 text-[9px] font-mono"
                >
                  {node.shape}
                </text>

                {idx < arr.length - 1 && (
                  <g>
                    <line
                      x1={node.x + node.w + 3}
                      y1="123"
                      x2={arr[idx + 1].x - 5}
                      y2="123"
                      stroke="#475569"
                      strokeWidth="1.6"
                      markerEnd="url(#arrow-fwd-slate)"
                    />
                    <text
                      x={arrowMidX}
                      y="108"
                      textAnchor="middle"
                      fontFamily="Georgia, 'Times New Roman', serif"
                      className="fill-slate-900 text-[12px] font-semibold"
                    >
                      <tspan fontStyle="italic">f</tspan>
                      <tspan dy="2.5" fontSize="8.5" fontStyle="normal">
                        {node.fnSub}
                      </tspan>
                    </text>
                    <text
                      x={arrowMidX}
                      y="55"
                      textAnchor="middle"
                      className="fill-slate-600 text-[9px] font-medium"
                    >
                      {node.fnOp}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Activation Cache Bracket */}
          <path
            d="M 63 182 L 63 195 L 458 195 L 458 182"
            fill="none"
            stroke="#0d9488"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <rect x="44" y="203" width="552" height="34" rx="6" fill="#f0fdfa" stroke="#5eead4" strokeWidth="1.2" />
          <text x="320" y="224" textAnchor="middle" className="fill-teal-950 text-[10.5px] font-medium">
            Training caches{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic" fontWeight="700">
              A
            </tspan>
            <tspan dy="-4" fontSize="8" fontFamily="Georgia, 'Times New Roman', serif">(0)</tspan>
            <tspan dy="4">, </tspan>
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic" fontWeight="700">
              A
            </tspan>
            <tspan dy="-4" fontSize="8" fontFamily="Georgia, 'Times New Roman', serif">(1)</tspan>
            <tspan dy="4">, </tspan>
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic" fontWeight="700">
              A
            </tspan>
            <tspan dy="-4" fontSize="8" fontFamily="Georgia, 'Times New Roman', serif">(2)</tspan>
            <tspan dy="4">, </tspan>
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic" fontWeight="700">
              h
            </tspan>
            {' '}in GPU memory until Backprop computes ∇
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">W</tspan>
          </text>

          <text x="320" y="262" textAnchor="middle" className="fill-slate-600 text-[10.5px]">
            Each layer computes{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">A</tspan>
            <tspan dy="-3.5" fontSize="7.5" fontFamily="Georgia, 'Times New Roman', serif">(l)</tspan>
            <tspan dy="3.5"> = Pool(σ(</tspan>
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">W</tspan>
            <tspan dy="-3.5" fontSize="7.5" fontFamily="Georgia, 'Times New Roman', serif">(l)</tspan>
            <tspan dy="3.5"> * </tspan>
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">A</tspan>
            <tspan dy="-3.5" fontSize="7.5" fontFamily="Georgia, 'Times New Roman', serif">(l−1)</tspan>
            <tspan dy="3.5"> + </tspan>
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">b</tspan>
            <tspan dy="-3.5" fontSize="7.5" fontFamily="Georgia, 'Times New Roman', serif">(l)</tspan>
            <tspan dy="3.5">)) sequentially from pixels to logits </tspan>
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">z</tspan>
          </text>
        </svg>
      );

    case 'convolution-sliding-window':
      return (
        <svg viewBox="0 0 640 280" className="w-full h-full">
          <defs>
            <marker id="arrow-conv7-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
            <marker id="arrow-conv7-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#d97706" />
            </marker>
          </defs>

          <text x="320" y="22" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Signal Convolution (180° Flipped Kernel) vs. CNN Cross-Correlation (Template Matching)
          </text>

          {/* Left Panel: Mathematical Convolution (180° Kernel Flip) */}
          <rect x="14" y="38" width="294" height="214" rx="8" fill="#fffaf5" stroke="#fdba74" strokeWidth="1.3" />
          <text x="161" y="58" textAnchor="middle" className="fill-amber-950 text-[11.5px] font-semibold">
            Signal Convolution: (X * W) — Kernel Flipped 180°
          </text>

          {/* Original 2x2 Kernel W */}
          {[
            [1, 2],
            [3, 4],
          ].map((row, r) =>
            row.map((val, c) => (
              <g key={`w-orig-${r}-${c}`}>
                <rect x={42 + c * 32} y={78 + r * 32} width="30" height="30" rx="3" fill="#f1f5f9" stroke="#64748b" />
                <text x={57 + c * 32} y={97 + r * 32} textAnchor="middle" className="fill-slate-800 text-[11px] font-mono font-semibold">
                  {val}
                </text>
              </g>
            ))
          )}
          <text x="73" y="158" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-mono">Kernel W</text>

          {/* 180° Flip Arrow */}
          <line x1="114" y1="109" x2="176" y2="109" stroke="#d97706" strokeWidth="1.8" markerEnd="url(#arrow-conv7-amber)" />
          <text x="145" y="99" textAnchor="middle" className="fill-amber-800 text-[9.5px] font-semibold">Flip 180°</text>

          {/* Flipped 2x2 Kernel */}
          {[
            [4, 3],
            [2, 1],
          ].map((row, r) =>
            row.map((val, c) => (
              <g key={`w-flip-${r}-${c}`}>
                <rect x={186 + c * 32} y={78 + r * 32} width="30" height="30" rx="3" fill="#fef3c7" stroke="#d97706" strokeWidth="1.4" />
                <text x={201 + c * 32} y={97 + r * 32} textAnchor="middle" className="fill-amber-950 text-[11px] font-mono font-bold">
                  {val}
                </text>
              </g>
            ))
          )}
          <text x="217" y="158" textAnchor="middle" className="fill-amber-900 text-[9.5px] font-mono">W(K−1−m, K−1−n)</text>

          <rect x="28" y="174" width="266" height="64" rx="6" fill="#fff" stroke="#fde68a" />
          <text x="161" y="194" textAnchor="middle" className="fill-amber-950 text-[10px] font-mono font-semibold">
            (X * W)(i, j) = ∑∑ X(i−m, j−n) · W(m, n)
          </text>
          <text x="161" y="214" textAnchor="middle" className="fill-slate-600 text-[9.5px]">
            • Commutative operator used in linear systems
          </text>
          <text x="161" y="230" textAnchor="middle" className="fill-slate-600 text-[9.5px]">
            • Flip reverses spatial rows and columns
          </text>

          {/* Right Panel: CNN Cross-Correlation (Unflipped Template Matching) */}
          <rect x="332" y="38" width="294" height="214" rx="8" fill="#f5f9ff" stroke="#93c5fd" strokeWidth="1.3" />
          <text x="479" y="58" textAnchor="middle" className="fill-blue-950 text-[11.5px] font-semibold">
            CNN Cross-Correlation: (X ★ W) — Unflipped Template
          </text>

          {/* Input Vertical Edge Patch */}
          {[
            [9, 9, 0],
            [9, 9, 0],
            [9, 9, 0],
          ].map((row, r) =>
            row.map((val, c) => (
              <g key={`p7-${r}-${c}`}>
                <rect
                  x={348 + c * 24}
                  y={76 + r * 24}
                  width="22"
                  height="22"
                  rx="2.5"
                  fill={val > 0 ? '#e2e8f0' : '#ffffff'}
                  stroke="#64748b"
                />
                <text x={359 + c * 24} y={91 + r * 24} textAnchor="middle" className="fill-slate-900 text-[9.5px] font-mono font-semibold">
                  {val}
                </text>
              </g>
            ))
          )}
          <text x="383" y="160" textAnchor="middle" className="fill-slate-700 text-[9px] font-mono">Input Patch X</text>

          <text x="430" y="116" textAnchor="middle" className="fill-blue-800 text-[16px] font-bold">★</text>

          {/* Unflipped Edge Template Kernel */}
          {[
            [-1, 0, 1],
            [-2, 0, 2],
            [-1, 0, 1],
          ].map((row, r) =>
            row.map((val, c) => (
              <g key={`k7-${r}-${c}`}>
                <rect x={442 + c * 24} y={76 + r * 24} width="22" height="22" rx="2.5" fill="#dbeafe" stroke="#2563eb" />
                <text x={453 + c * 24} y={91 + r * 24} textAnchor="middle" className="fill-blue-950 text-[9px] font-mono font-semibold">
                  {val > 0 ? `+${val}` : val}
                </text>
              </g>
            ))
          )}
          <text x="477" y="160" textAnchor="middle" className="fill-blue-800 text-[9px] font-mono">Template W</text>

          <line x1="518" y1="112" x2="538" y2="112" stroke="#475569" strokeWidth="1.6" markerEnd="url(#arrow-conv7-slate)" />

          {/* Template Match Response */}
          <rect x="544" y="84" width="68" height="56" rx="6" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.6" />
          <text x="578" y="110" textAnchor="middle" className="fill-teal-950 text-[14px] font-mono font-bold">-36</text>
          <text x="578" y="128" textAnchor="middle" className="fill-teal-800 text-[8.5px] font-semibold">Edge Match</text>

          <rect x="346" y="174" width="266" height="64" rx="6" fill="#fff" stroke="#bfdbfe" />
          <text x="479" y="194" textAnchor="middle" className="fill-blue-950 text-[10px] font-mono font-semibold">
            (X ★ W)(i, j) = ∑∑ X(i+m, j+n) · W(m, n)
          </text>
          <text x="479" y="214" textAnchor="middle" className="fill-slate-600 text-[9.5px]">
            • No flip needed: optimizer learns W directly
          </text>
          <text x="479" y="230" textAnchor="middle" className="fill-slate-600 text-[9.5px]">
            • Output measures local patch-template similarity
          </text>

          <text x="320" y="270" textAnchor="middle" className="fill-slate-600 text-[10.5px]">
            PyTorch Conv2d computes unflipped cross-correlation (X ★ W), producing identical expressive power with simpler indexing
          </text>
        </svg>
      );

    case 'kernel-feature-map':
      return (
        <svg viewBox="0 0 640 280" className="w-full h-full">
          <defs>
            <marker id="arrow-conv8-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#059669" />
            </marker>
          </defs>

          <text x="320" y="22" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Step-by-Step Arithmetic: Patch Alignment → Hadamard Product → Summation + Bias
          </text>

          {/* Step 1: 3x3 Active Input Patch X */}
          {[
            [10, 10, 0],
            [10, 10, 0],
            [10, 10, 0],
          ].map((row, r) =>
            row.map((val, c) => (
              <g key={`s8-x-${r}-${c}`}>
                <rect x={22 + c * 34} y={64 + r * 34} width="32" height="32" rx="3" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.3" />
                <text x={38 + c * 34} y={84 + r * 34} textAnchor="middle" className="fill-blue-950 text-[11px] font-mono font-bold">
                  {val}
                </text>
              </g>
            ))
          )}
          <text x="72" y="186" textAnchor="middle" className="fill-blue-900 text-[10.5px] font-semibold">
            1. Patch X (3×3)
          </text>

          {/* Hadamard Operator */}
          <text x="139" y="120" textAnchor="middle" className="fill-slate-700 text-[18px] font-bold">⊙</text>

          {/* Step 2: 3x3 Kernel W */}
          {[
            [-1, 0, 1],
            [-2, 0, 2],
            [-1, 0, 1],
          ].map((row, r) =>
            row.map((val, c) => (
              <g key={`s8-w-${r}-${c}`}>
                <rect x={156 + c * 34} y={64 + r * 34} width="32" height="32" rx="3" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.3" />
                <text x={172 + c * 34} y={84 + r * 34} textAnchor="middle" className="fill-teal-950 text-[11px] font-mono font-bold">
                  {val > 0 ? `+${val}` : val}
                </text>
              </g>
            ))
          )}
          <text x="206" y="186" textAnchor="middle" className="fill-teal-900 text-[10.5px] font-semibold">
            2. Kernel W (3×3)
          </text>

          {/* Equals */}
          <text x="273" y="120" textAnchor="middle" className="fill-slate-700 text-[18px] font-bold">=</text>

          {/* Step 3: Hadamard Product Matrix X ⊙ W */}
          {[
            [-10, 0, 0],
            [-20, 0, 0],
            [-10, 0, 0],
          ].map((row, r) =>
            row.map((val, c) => (
              <g key={`s8-p-${r}-${c}`}>
                <rect x={290 + c * 34} y={64 + r * 34} width="32" height="32" rx="3" fill="#fef3c7" stroke="#d97706" strokeWidth="1.3" />
                <text x={306 + c * 34} y={84 + r * 34} textAnchor="middle" className="fill-amber-950 text-[10.5px] font-mono font-bold">
                  {val}
                </text>
              </g>
            ))
          )}
          <text x="340" y="186" textAnchor="middle" className="fill-amber-900 text-[10.5px] font-semibold">
            3. Hadamard X ⊙ W
          </text>

          {/* Arrow to Summation & Output */}
          <line x1="398" y1="114" x2="438" y2="114" stroke="#059669" strokeWidth="1.8" markerEnd="url(#arrow-conv8-emerald)" />
          <text x="418" y="103" textAnchor="middle" className="fill-emerald-800 text-[10px] font-mono font-semibold">
            ∑ + b
          </text>

          {/* Step 4: Summation Box + 3x3 Feature Map */}
          <rect x="446" y="52" width="180" height="46" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="1.4" />
          <text x="536" y="72" textAnchor="middle" className="fill-emerald-950 text-[10px] font-mono font-semibold">
            (-10) + (-20) + (-10) + b(0)
          </text>
          <text x="536" y="88" textAnchor="middle" className="fill-emerald-800 text-[11px] font-mono font-bold">
            = -40 → Y(0, 0)
          </text>

          <line x1="536" y1="98" x2="536" y2="116" stroke="#059669" strokeWidth="1.6" markerEnd="url(#arrow-conv8-emerald)" />

          {/* 3x3 Output Feature Map */}
          {[0, 1, 2].map((i) =>
            [0, 1, 2].map((j) => {
              const active = i === 0 && j === 0;
              return (
                <g key={`s8-o-${i}-${j}`}>
                  <rect
                    x={477 + j * 40}
                    y={122 + i * 32}
                    width="38"
                    height="30"
                    rx="3"
                    fill={active ? '#059669' : '#f8fafc'}
                    stroke={active ? '#047857' : '#94a3b8'}
                    strokeWidth={active ? 1.8 : 1}
                  />
                  <text
                    x={496 + j * 40}
                    y={141 + i * 32}
                    textAnchor="middle"
                    className={`${active ? 'fill-white font-bold' : 'fill-slate-600'} text-[9px] font-mono`}
                  >
                    {active ? '-40' : `Y(${i},${j})`}
                  </text>
                </g>
              );
            })
          )}
          <text x="536" y="236" textAnchor="middle" className="fill-emerald-900 text-[10.5px] font-semibold">
            4. Feature Map Y (3×3)
          </text>

          <text x="320" y="268" textAnchor="middle" className="fill-slate-600 text-[10.5px]">
            Every cell Y(i, j) sums all K_h × K_w element-wise products plus scalar bias b, then slides by stride S
          </text>
        </svg>
      );

    case 'kernel-comparison':
      return (
        <svg viewBox="0 0 560 320" className="w-full h-full">
          <text x="280" y="26" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Classical Convolution Kernels and Their Visual Effects
          </text>
          {[
            {
              x: 24,
              title: 'Vertical Edge (Sobel X)',
              vals: [-1, 0, 1, -2, 0, 2, -1, 0, 1],
              desc1: 'Detects left-to-right',
              desc2: 'intensity gradients',
              color: '#eff6ff',
              stroke: '#2563eb',
            },
            {
              x: 200,
              title: 'Sharpen Filter',
              vals: [0, -1, 0, -1, 5, -1, 0, -1, 0],
              desc1: 'Amplifies center',
              desc2: 'relative to neighbors',
              color: '#f0fdfa',
              stroke: '#0d9488',
            },
            {
              x: 376,
              title: 'Gaussian / Box Blur',
              vals: [1, 1, 1, 1, 1, 1, 1, 1, 1],
              desc1: 'Low-pass smoothing',
              desc2: '(normalized ÷ 9)',
              color: '#f8fafc',
              stroke: '#64748b',
            },
          ].map((k) => (
            <g key={k.title}>
              <rect x={k.x} y="50" width="160" height="232" rx="8" fill={k.color} stroke={k.stroke} strokeWidth="1.4" />
              <text x={k.x + 80} y="74" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold">
                {k.title}
              </text>
              {k.vals.map((v, idx) => {
                const r = Math.floor(idx / 3);
                const c = idx % 3;
                return (
                  <g key={idx}>
                    <rect
                      x={k.x + 26 + c * 36}
                      y={92 + r * 36}
                      width="34"
                      height="34"
                      rx="3"
                      fill="#fff"
                      stroke={k.stroke}
                    />
                    <text
                      x={k.x + 43 + c * 36}
                      y={113 + r * 36}
                      textAnchor="middle"
                      className="fill-slate-900 text-[11px] font-mono font-semibold"
                    >
                      {v}
                    </text>
                  </g>
                );
              })}
              <text x={k.x + 80} y="224" textAnchor="middle" className="fill-slate-700 text-[10px]">
                {k.desc1}
              </text>
              <text x={k.x + 80} y="238" textAnchor="middle" className="fill-slate-700 text-[10px]">
                {k.desc2}
              </text>
              <text x={k.x + 80} y="262" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
                Sum = {k.vals.reduce((a, b) => a + b, 0)}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'stride-padding-comparison':
    case 'output-dimension-geometry':
      return (
        <svg viewBox="0 0 560 320" className="w-full h-full">
          <text x="280" y="26" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Effect of Stride (S) and Zero Padding (P) on Output Size
          </text>
          {/* Case 1: Valid S=1, P=0 */}
          <rect x="20" y="52" width="164" height="226" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
          <text x="102" y="74" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold">Valid (P=0, S=1)</text>
          {[0, 1, 2, 3, 4].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <rect key={`c1-${r}-${c}`} x={42 + c * 24} y={92 + r * 24} width="22" height="22" fill="#dbeafe" stroke="#2563eb" />
            ))
          )}
          <text x="102" y="234" textAnchor="middle" className="fill-slate-700 text-[10px] font-mono">5×5 * 3×3 → 3×3</text>
          <text x="102" y="254" textAnchor="middle" className="fill-slate-500 text-[10px]">Spatial shrinkage</text>

          {/* Case 2: Same S=1, P=1 */}
          <rect x="198" y="52" width="164" height="226" rx="8" fill="#f0fdfa" stroke="#5eead4" />
          <text x="280" y="74" textAnchor="middle" className="fill-teal-950 text-[11px] font-semibold">Same (P=1, S=1)</text>
          {[0, 1, 2, 3, 4, 5, 6].map((r) =>
            [0, 1, 2, 3, 4, 5, 6].map((c) => {
              const isPad = r === 0 || r === 6 || c === 0 || c === 6;
              return (
                <rect
                  key={`c2-${r}-${c}`}
                  x={210 + c * 20}
                  y={88 + r * 20}
                  width="18"
                  height="18"
                  fill={isPad ? '#e2e8f0' : '#99f6e4'}
                  stroke={isPad ? '#94a3b8' : '#0d9488'}
                  strokeDasharray={isPad ? '2 1' : undefined}
                />
              );
            })
          )}
          <text x="280" y="242" textAnchor="middle" className="fill-teal-900 text-[10px] font-mono">5×5 (P=1) → 5×5</text>
          <text x="280" y="260" textAnchor="middle" className="fill-teal-700 text-[10px]">Preserves H×W</text>

          {/* Case 3: Strided S=2, P=0 */}
          <rect x="376" y="52" width="164" height="226" rx="8" fill="#eff6ff" stroke="#93c5fd" />
          <text x="458" y="74" textAnchor="middle" className="fill-blue-950 text-[11px] font-semibold">Strided (P=0, S=2)</text>
          {[0, 1, 2, 3, 4].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <rect key={`c3-${r}-${c}`} x={398 + c * 24} y={92 + r * 24} width="22" height="22" fill="#fff" stroke="#93c5fd" />
            ))
          )}
          <rect x={398} y={92} width="70" height="70" fill="none" stroke="#2563eb" strokeWidth="2" />
          <rect x={446} y={92} width="70" height="70" fill="none" stroke="#d97706" strokeWidth="2" strokeDasharray="3 2" />
          <text x="458" y="234" textAnchor="middle" className="fill-blue-900 text-[10px] font-mono">5×5 (S=2) → 2×2</text>
          <text x="458" y="254" textAnchor="middle" className="fill-slate-600 text-[10px]">Downsamples by 2×</text>
        </svg>
      );

    case 'multi-channel-convolution':
    case 'conv-layer-filter-bank':
      return (
        <svg viewBox="0 0 560 320" className="w-full h-full">
          <defs>
            <marker id="arrow-mc-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
            <marker id="arrow-mc-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0d9488" />
            </marker>
            <marker id="arrow-mc-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#2563eb" />
            </marker>
          </defs>
          <text x="280" y="26" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Multi-Channel 3D Filter Bank: C<tspan dy="3" fontSize="9">in</tspan><tspan dy="-3"> Channels → C</tspan><tspan dy="3" fontSize="9">out</tspan><tspan dy="-3"> Feature Maps</tspan>
          </text>
          {/* Input volume */}
          {[
            { dy: 0, fill: '#fee2e2', stroke: '#dc2626', lbl: 'R' },
            { dy: 26, fill: '#dcfce7', stroke: '#059669', lbl: 'G' },
            { dy: 52, fill: '#dbeafe', stroke: '#2563eb', lbl: 'B' },
          ].map((ch, idx) => (
            <g key={ch.lbl}>
              <rect x={30 + idx * 14} y={76 + ch.dy} width="90" height="90" rx="4" fill={ch.fill} stroke={ch.stroke} strokeWidth="1.5" />
              <text x={40 + idx * 14} y={94 + ch.dy} className="fill-slate-800 text-[10px] font-mono font-semibold">{ch.lbl}</text>
            </g>
          ))}
          <text x="86" y="246" textAnchor="middle" className="fill-slate-800 text-[11px] font-mono">
            Input: H×W×C<tspan dy="3" fontSize="8">in</tspan>
          </text>

          {/* Filter Bank */}
          <rect x="192" y="56" width="152" height="98" rx="6" fill="#f0fdfa" stroke="#0d9488" strokeWidth="1.5" />
          <text x="268" y="76" textAnchor="middle" className="fill-teal-950 text-[11px] font-semibold">
            Filter W<tspan dy="-4" fontSize="8">(1)</tspan><tspan dy="4"> (K×K×3)</tspan>
          </text>
          <rect x="212" y="88" width="28" height="28" fill="#fecaca" stroke="#dc2626" />
          <rect x="250" y="88" width="28" height="28" fill="#bbf7d0" stroke="#059669" />
          <rect x="288" y="88" width="28" height="28" fill="#bfdbfe" stroke="#2563eb" />
          <text x="268" y="138" textAnchor="middle" className="fill-teal-900 text-[10px] font-mono">
            ∑<tspan dy="3" fontSize="7.5">c</tspan><tspan dy="-3"> (X</tspan><tspan dy="3" fontSize="7.5">c</tspan><tspan dy="-3"> * W</tspan><tspan dy="3" fontSize="7.5">c</tspan><tspan dy="-3">) + b</tspan><tspan dy="3" fontSize="7.5">1</tspan>
          </text>

          <rect x="192" y="170" width="152" height="98" rx="6" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.5" />
          <text x="268" y="190" textAnchor="middle" className="fill-blue-950 text-[11px] font-semibold">
            Filter W<tspan dy="-4" fontSize="8">(k)</tspan><tspan dy="4"> (K×K×3)</tspan>
          </text>
          <rect x="212" y="202" width="28" height="28" fill="#fecaca" stroke="#dc2626" />
          <rect x="250" y="202" width="28" height="28" fill="#bbf7d0" stroke="#059669" />
          <rect x="288" y="202" width="28" height="28" fill="#bfdbfe" stroke="#2563eb" />
          <text x="268" y="252" textAnchor="middle" className="fill-blue-900 text-[10px] font-mono">
            ∑<tspan dy="3" fontSize="7.5">c</tspan><tspan dy="-3"> (X</tspan><tspan dy="3" fontSize="7.5">c</tspan><tspan dy="-3"> * W</tspan><tspan dy="3" fontSize="7.5">c</tspan><tspan dy="-3">) + b</tspan><tspan dy="3" fontSize="7.5">k</tspan>
          </text>

          <line x1="150" y1="140" x2="188" y2="108" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-mc-slate)" />
          <line x1="150" y1="160" x2="188" y2="214" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-mc-slate)" />

          {/* Output Feature Volume */}
          <line x1="344" y1="108" x2="396" y2="128" stroke="#0d9488" strokeWidth="1.8" markerEnd="url(#arrow-mc-teal)" />
          <line x1="344" y1="214" x2="396" y2="176" stroke="#2563eb" strokeWidth="1.8" markerEnd="url(#arrow-mc-blue)" />
          {[0, 1, 2, 3].map((idx) => (
            <rect
              key={idx}
              x={402 + idx * 14}
              y={88 + idx * 14}
              width="92"
              height="92"
              rx="4"
              fill={idx === 0 ? '#ccfbf1' : idx === 3 ? '#dbeafe' : '#f8fafc'}
              stroke={idx === 0 ? '#0d9488' : '#2563eb'}
              strokeWidth="1.4"
            />
          ))}
          <text x="468" y="250" textAnchor="middle" className="fill-slate-900 text-[11px] font-mono font-semibold">
            Output: H<tspan dy="3" fontSize="8">out</tspan><tspan dy="-3">×W</tspan><tspan dy="3" fontSize="8">out</tspan><tspan dy="-3">×C</tspan><tspan dy="3" fontSize="8">out</tspan>
          </text>
        </svg>
      );

    case 'feature-hierarchy':
      return (
        <svg viewBox="0 0 560 320" className="w-full h-full">
          <defs>
            <marker id="arrow-hier-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
          </defs>
          <text x="280" y="26" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Learned Hierarchical Representations Across CNN Depth
          </text>
          {[
            { x: 20, lvl: 'Layer 1', title: 'Edges & Blobs', items: ['Horizontal edges', 'Vertical edges', 'Color contrast'], bg: '#eff6ff', bd: '#2563eb' },
            { x: 200, lvl: 'Layer 2–3', title: 'Textures & Parts', items: ['Corners & arcs', 'Grid & fur texture', 'Wheel / Eye shapes'], bg: '#f0fdfa', bd: '#0d9488' },
            { x: 380, lvl: 'Layer 4–5', title: 'Object Semantics', items: ['Animal faces', 'Vehicle chassis', 'Class prototypes'], bg: '#eef2ff', bd: '#4f46e5' },
          ].map((col, idx) => (
            <g key={col.lvl}>
              <rect x={col.x} y="56" width="156" height="218" rx="8" fill={col.bg} stroke={col.bd} strokeWidth="1.5" />
              <text x={col.x + 78} y="80" textAnchor="middle" className="fill-slate-600 text-[10px] font-mono">{col.lvl}</text>
              <text x={col.x + 78} y="98" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold">{col.title}</text>
              {col.items.map((it, j) => (
                <g key={it}>
                  <rect x={col.x + 14} y={118 + j * 44} width="128" height="32" rx="4" fill="#fff" stroke={col.bd} />
                  <text x={col.x + 78} y={138 + j * 44} textAnchor="middle" className="fill-slate-800 text-[10px] font-medium">{it}</text>
                </g>
              ))}
              {idx < 2 && (
                <line
                  x1={col.x + 158}
                  y1="165"
                  x2={col.x + 176}
                  y2="165"
                  stroke="#475569"
                  strokeWidth="1.8"
                  markerEnd="url(#arrow-hier-slate)"
                />
              )}
            </g>
          ))}
        </svg>
      );

    case 'activation-curves': {
      const plotSize = 180; // 90 SVG units per 1 math unit on both X and Y ([-1, 1] x [-1, 1])
      const yTop = 66;
      const yBot = yTop + plotSize;
      const ticks = [-1, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1];
      const lblTicks = [-1, -0.5, 0, 0.5, 1];
      const leftX0 = 46;
      const rightX0 = 334;
      const mapX = (x0: number, x: number) => x0 + ((x + 1) / 2) * plotSize;
      const mapY = (y: number) => yBot - ((y + 1) / 2) * plotSize;

      const sigPts = Array.from({ length: 49 }, (_, i) => {
        const x = -1 + (i / 48) * 2;
        const y = 1 / (1 + Math.exp(-5 * x));
        return `${mapX(rightX0, x).toFixed(1)},${mapY(y).toFixed(1)}`;
      }).join(' ');

      const tanhPts = Array.from({ length: 49 }, (_, i) => {
        const x = -1 + (i / 48) * 2;
        const y = Math.tanh(5 * x);
        return `${mapX(rightX0, x).toFixed(1)},${mapY(y).toFixed(1)}`;
      }).join(' ');

      return (
        <svg viewBox="0 0 560 320" className="w-full h-full">
          <text x="280" y="24" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Rescaled Activation Functions: Square Plots [-1, 1] × [-1, 1]
          </text>

          {/* Left Square Plot: ReLU & Leaky ReLU */}
          <text x={leftX0 + plotSize / 2} y="52" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold">
            ReLU(x) &amp; Leaky ReLU (α = 0.2)
          </text>
          <rect x={leftX0} y={yTop} width={plotSize} height={plotSize} fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          {ticks.map((t) => (
            <g key={`l-${t}`}>
              <line x1={mapX(leftX0, t)} y1={yTop} x2={mapX(leftX0, t)} y2={yBot} stroke={t === 0 ? '#64748b' : '#e2e8f0'} strokeWidth={t === 0 ? 1.2 : 0.8} />
              <line x1={leftX0} y1={mapY(t)} x2={leftX0 + plotSize} y2={mapY(t)} stroke={t === 0 ? '#64748b' : '#e2e8f0'} strokeWidth={t === 0 ? 1.2 : 0.8} />
            </g>
          ))}
          {lblTicks.map((t) => (
            <g key={`ll-${t}`}>
              <text x={mapX(leftX0, t)} y={yBot + 13} textAnchor="middle" className="fill-slate-600 text-[8.5px] font-mono">{t}</text>
              <text x={leftX0 - 5} y={mapY(t) + 3} textAnchor="end" className="fill-slate-600 text-[8.5px] font-mono">{t}</text>
            </g>
          ))}
          {/* Leaky ReLU */}
          <polyline
            points={`${mapX(leftX0, -1)},${mapY(-0.2)} ${mapX(leftX0, 0)},${mapY(0)} ${mapX(leftX0, 1)},${mapY(1)}`}
            fill="none"
            stroke="#0d9488"
            strokeWidth="2.2"
            strokeDasharray="4 2"
          />
          {/* ReLU */}
          <polyline
            points={`${mapX(leftX0, -1)},${mapY(0)} ${mapX(leftX0, 0)},${mapY(0)} ${mapX(leftX0, 1)},${mapY(1)}`}
            fill="none"
            stroke="#2563eb"
            strokeWidth="2.6"
          />
          <line x1={leftX0 + 18} y1="274" x2={leftX0 + 36} y2="274" stroke="#2563eb" strokeWidth="2.4" />
          <text x={leftX0 + 40} y="277" className="fill-slate-700 text-[9.5px] font-medium">ReLU(x)</text>
          <line x1={leftX0 + 96} y1="274" x2={leftX0 + 114} y2="274" stroke="#0d9488" strokeWidth="2.2" strokeDasharray="4 2" />
          <text x={leftX0 + 118} y="277" className="fill-slate-700 text-[9.5px] font-medium">Leaky(x)</text>

          {/* Right Square Plot: Rescaled Sigmoid & Tanh */}
          <text x={rightX0 + plotSize / 2} y="52" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold">
            Sigmoid σ(5x) &amp; tanh(5x)
          </text>
          <rect x={rightX0} y={yTop} width={plotSize} height={plotSize} fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          {ticks.map((t) => (
            <g key={`r-${t}`}>
              <line x1={mapX(rightX0, t)} y1={yTop} x2={mapX(rightX0, t)} y2={yBot} stroke={t === 0 ? '#64748b' : '#e2e8f0'} strokeWidth={t === 0 ? 1.2 : 0.8} />
              <line x1={rightX0} y1={mapY(t)} x2={rightX0 + plotSize} y2={mapY(t)} stroke={t === 0 ? '#64748b' : '#e2e8f0'} strokeWidth={t === 0 ? 1.2 : 0.8} />
            </g>
          ))}
          {lblTicks.map((t) => (
            <g key={`rl-${t}`}>
              <text x={mapX(rightX0, t)} y={yBot + 13} textAnchor="middle" className="fill-slate-600 text-[8.5px] font-mono">{t}</text>
              <text x={rightX0 - 5} y={mapY(t) + 3} textAnchor="end" className="fill-slate-600 text-[8.5px] font-mono">{t}</text>
            </g>
          ))}
          <polyline points={sigPts} fill="none" stroke="#d97706" strokeWidth="2.5" />
          <polyline points={tanhPts} fill="none" stroke="#7c3aed" strokeWidth="2.5" />
          <line x1={rightX0 + 18} y1="274" x2={rightX0 + 36} y2="274" stroke="#d97706" strokeWidth="2.4" />
          <text x={rightX0 + 40} y="277" className="fill-slate-700 text-[9.5px] font-medium">σ(5x)</text>
          <line x1={rightX0 + 96} y1="274" x2={rightX0 + 114} y2="274" stroke="#7c3aed" strokeWidth="2.4" />
          <text x={rightX0 + 118} y="277" className="fill-slate-700 text-[9.5px] font-medium">tanh(5x)</text>

          <text x="280" y="304" textAnchor="middle" className="fill-slate-600 text-[10.5px]">
            Normalized [-1, 1] × [-1, 1] plots clearly show ReLU linearity alongside full σ(5x) and tanh(5x) saturation
          </text>
        </svg>
      );
    }

    case 'relu-feature-map': {
      const plotSize = 180; // Identical 180x180 square plot width & [-1, 1] x [-1, 1] scale
      const plotX0 = 334;
      const yTop = 66;
      const yBot = yTop + plotSize;
      const ticks = [-1, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1];
      const lblTicks = [-1, -0.5, 0, 0.5, 1];
      const mapX = (x: number) => plotX0 + ((x + 1) / 2) * plotSize;
      const mapY = (y: number) => yBot - ((y + 1) / 2) * plotSize;

      return (
        <svg viewBox="0 0 560 320" className="w-full h-full">
          <text x="280" y="24" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            ReLU Activation: f(x) = max(0, x) &amp; Square Plot [-1, 1] × [-1, 1]
          </text>

          {/* Pre-activation 3x3 */}
          <text x="73" y="68" textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold">Pre-Activation Z</text>
          {[
            [2.4, -1.5, 0.8],
            [-0.4, 3.1, -2.2],
            [1.1, -0.9, 1.7],
          ].map((row, r) =>
            row.map((v, c) => (
              <g key={`p-${r}-${c}`}>
                <rect
                  x={18 + c * 38}
                  y={84 + r * 38}
                  width="34"
                  height="34"
                  rx="4"
                  fill={v < 0 ? '#fef2f2' : '#eff6ff'}
                  stroke={v < 0 ? '#ef4444' : '#2563eb'}
                />
                <text x={35 + c * 38} y={105 + r * 38} textAnchor="middle" className="fill-slate-900 text-[10px] font-mono">
                  {v.toFixed(1)}
                </text>
              </g>
            ))
          )}

          <line x1="136" y1="140" x2="165" y2="140" stroke="#0d9488" strokeWidth="2" />
          <polygon points="165 135, 174 140, 165 145" fill="#0d9488" />
          <text x="155" y="128" textAnchor="middle" className="fill-teal-800 text-[9.5px] font-mono font-semibold">max(0,x)</text>

          {/* Post-activation 3x3 */}
          <text x="233" y="68" textAnchor="middle" className="fill-teal-900 text-[11px] font-semibold">ReLU Output A</text>
          {[
            [2.4, 0.0, 0.8],
            [0.0, 3.1, 0.0],
            [1.1, 0.0, 1.7],
          ].map((row, r) =>
            row.map((v, c) => (
              <g key={`a-${r}-${c}`}>
                <rect
                  x={178 + c * 38}
                  y={84 + r * 38}
                  width="34"
                  height="34"
                  rx="4"
                  fill={v === 0 ? '#e2e8f0' : '#ccfbf1'}
                  stroke={v === 0 ? '#94a3b8' : '#0d9488'}
                />
                <text x={195 + c * 38} y={105 + r * 38} textAnchor="middle" className="fill-slate-900 text-[10px] font-mono font-semibold">
                  {v.toFixed(1)}
                </text>
              </g>
            ))
          )}
          <text x="153" y="224" textAnchor="middle" className="fill-slate-500 text-[9.5px] font-mono">
            4/9 negative responses clamped to 0
          </text>

          {/* Square ReLU Graph [-1, 1] x [-1, 1] matching Page 15 width */}
          <text x={plotX0 + plotSize / 2} y="52" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold">
            ReLU(x) = max(0, x)
          </text>
          <rect x={plotX0} y={yTop} width={plotSize} height={plotSize} fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          {ticks.map((t) => (
            <g key={`rf-${t}`}>
              <line x1={mapX(t)} y1={yTop} x2={mapX(t)} y2={yBot} stroke={t === 0 ? '#64748b' : '#e2e8f0'} strokeWidth={t === 0 ? 1.2 : 0.8} />
              <line x1={plotX0} y1={mapY(t)} x2={plotX0 + plotSize} y2={mapY(t)} stroke={t === 0 ? '#64748b' : '#e2e8f0'} strokeWidth={t === 0 ? 1.2 : 0.8} />
            </g>
          ))}
          {lblTicks.map((t) => (
            <g key={`rfl-${t}`}>
              <text x={mapX(t)} y={yBot + 13} textAnchor="middle" className="fill-slate-600 text-[8.5px] font-mono">{t}</text>
              <text x={plotX0 - 5} y={mapY(t) + 3} textAnchor="end" className="fill-slate-600 text-[8.5px] font-mono">{t}</text>
            </g>
          ))}
          {/* Zeroed region x <= 0 */}
          <line x1={mapX(-1)} y1={mapY(0)} x2={mapX(0)} y2={mapY(0)} stroke="#ef4444" strokeWidth="2.8" />
          {/* Active linear region x >= 0 */}
          <line x1={mapX(0)} y1={mapY(0)} x2={mapX(1)} y2={mapY(1)} stroke="#2563eb" strokeWidth="2.8" />
          <text x={mapX(-0.5)} y={mapY(0.14)} textAnchor="middle" className="fill-red-600 text-[8.5px] font-mono font-semibold">f&apos;=0 (Dead)</text>
          <text x={mapX(0.58)} y={mapY(0.76)} textAnchor="middle" className="fill-blue-700 text-[8.5px] font-mono font-semibold">f&apos;=1</text>

          <text x="280" y="304" textAnchor="middle" className="fill-slate-600 text-[10.5px]">
            Non-saturating gradient (1 for x &gt; 0) avoids vanishing gradients; negative inputs output 0
          </text>
        </svg>
      );
    }

    case 'pooling-comparison':
      return (
        <svg viewBox="0 0 560 320" className="w-full h-full">
          <text x="280" y="26" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            2×2 Pooling (Stride 2): Max Pooling vs. Average Pooling
          </text>
          {/* Input 4x4 */}
          <text x="116" y="64" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold">Input (4×4)</text>
          {[
            [1, 3, 2, 0],
            [4, 8, 5, 1],
            [2, 1, 7, 3],
            [0, 6, 4, 2],
          ].map((row, r) =>
            row.map((v, c) => {
              const qColor =
                r < 2 && c < 2 ? '#dbeafe' : r < 2 ? '#ccfbf1' : c < 2 ? '#fef3c7' : '#e0e7ff';
              return (
                <g key={`pl-${r}-${c}`}>
                  <rect x={36 + c * 40} y={80 + r * 40} width="38" height="38" rx="3" fill={qColor} stroke="#64748b" />
                  <text x={55 + c * 40} y={104 + r * 40} textAnchor="middle" className="fill-slate-900 text-[12px] font-mono font-semibold">
                    {v}
                  </text>
                </g>
              );
            })
          )}
          {/* Max Pool Output */}
          <text x="310" y="64" textAnchor="middle" className="fill-blue-800 text-[11px] font-semibold">Max Pool (2×2)</text>
          {[
            [8, 5],
            [6, 7],
          ].map((row, r) =>
            row.map((v, c) => (
              <g key={`mp-${r}-${c}`}>
                <rect x={262 + c * 48} y={104 + r * 48} width="44" height="44" rx="4" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.8" />
                <text x={284 + c * 48} y={131 + r * 48} textAnchor="middle" className="fill-blue-900 text-[13px] font-mono font-bold">
                  {v}
                </text>
              </g>
            ))
          )}
          <text x="310" y="232" textAnchor="middle" className="fill-slate-600 text-[10px]">Retains strongest activation</text>

          {/* Avg Pool Output */}
          <text x="462" y="64" textAnchor="middle" className="fill-teal-800 text-[11px] font-semibold">Avg Pool (2×2)</text>
          {[
            [4.0, 2.0],
            [2.25, 4.0],
          ].map((row, r) =>
            row.map((v, c) => (
              <g key={`ap-${r}-${c}`}>
                <rect x={414 + c * 48} y={104 + r * 48} width="44" height="44" rx="4" fill="#f0fdfa" stroke="#0d9488" strokeWidth="1.8" />
                <text x={436 + c * 48} y={131 + r * 48} textAnchor="middle" className="fill-teal-900 text-[12px] font-mono font-bold">
                  {v}
                </text>
              </g>
            ))
          )}
          <text x="462" y="232" textAnchor="middle" className="fill-slate-600 text-[10px]">Smooths spatial energy</text>
          <text x="280" y="284" textAnchor="middle" className="fill-slate-600 text-[11px]">
            Pooling reduces spatial resolution by 75% (2×2, S=2) with zero trainable parameters
          </text>
        </svg>
      );

    case 'parameter-comparison':
      return (
        <svg viewBox="0 0 600 300" className="w-full h-full">
          <text x="300" y="24" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Parameter Distribution Across CNN Layers (VGG-16 Scale Contrast)
          </text>

          {/* Upper Panel: Individual Layer Parameter Comparison (Log-Scaled Visual Bars) */}
          <rect x="20" y="42" width="560" height="172" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
          {[
            { layer: 'Conv₁ (3×3, 3 → 64)', detail: 'Tiny shared spatial filters', params: '1,792', pct: '0.001%', bar: 8 },
            { layer: 'Conv₂ (3×3, 64 → 128)', detail: 'Independent of H × W size', params: '73,856', pct: '0.05%', bar: 26 },
            { layer: 'Conv₃ (3×3, 128 → 256)', detail: 'Shared across spatial grid', params: '295,168', pct: '0.21%', bar: 52 },
            { layer: 'FC₁ (7×7×512 → 4,096)', detail: 'Unshared dense flatten weights', params: '102,764,544', pct: '74.3%', bar: 215 },
          ].map((row, idx) => (
            <g key={row.layer}>
              <text x="36" y={70 + idx * 38} className="fill-slate-900 text-[11px] font-semibold">
                {row.layer}
              </text>
              <text x="36" y={84 + idx * 38} className="fill-slate-500 text-[9.5px]">
                {row.detail}
              </text>
              <rect x="218" y={62 + idx * 38} width="220" height="18" rx="3.5" fill="#e2e8f0" fillOpacity="0.6" />
              <rect
                x="218"
                y={62 + idx * 38}
                width={row.bar}
                height="18"
                rx="3.5"
                fill={idx === 3 ? '#d97706' : '#2563eb'}
              />
              <text x="448" y={75 + idx * 38} className="fill-slate-900 text-[11px] font-mono font-semibold tabular-nums">
                {row.params}
              </text>
              <text
                x="568"
                y={75 + idx * 38}
                textAnchor="end"
                className={`${idx === 3 ? 'fill-amber-700 font-bold' : 'fill-blue-700'} text-[10px] font-mono tabular-nums`}
              >
                {row.pct}
              </text>
            </g>
          ))}

          {/* Lower Panel: Total Backbone vs Dense Head Split */}
          <rect x="20" y="226" width="560" height="58" rx="8" fill="#ffffff" stroke="#cbd5e1" />
          <text x="36" y="246" className="fill-slate-800 text-[10.5px] font-semibold">
            Total VGG-16 Share (138.4M Parameters):
          </text>
          <text x="564" y="246" textAnchor="end" className="fill-slate-600 text-[10px] font-mono">
            Motivating Global Average Pooling (GAP)
          </text>

          {/* Proportional 10.6% Conv vs 89.4% FC bar (width = 528) */}
          <rect x="36" y="256" width="56" height="16" rx="3" fill="#2563eb" />
          <rect x="94" y="256" width="470" height="16" rx="3" fill="#d97706" />
          <text x="64" y="267" textAnchor="middle" className="fill-white text-[9px] font-mono font-bold">
            10.6%
          </text>
          <text x="329" y="267" textAnchor="middle" className="fill-white text-[10px] font-mono font-bold">
            Dense FC Head: 123.6M parameters (89.4%) vs. All 13 Conv Layers: 14.7M
          </text>
        </svg>
      );

    case 'softmax-crossentropy':
      return (
        <svg viewBox="0 0 560 320" className="w-full h-full">
          <defs>
            <marker id="arrow-sm-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#64748b" />
            </marker>
          </defs>
          <text x="280" y="26" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Logits → Softmax Probabilities → Cross-Entropy Loss
          </text>
          {[
            { cls: 'Cat', z: '2.0', exp: '7.39', p: '0.659', y: '1', bg: '#ecfdf5', bd: '#059669' },
            { cls: 'Dog', z: '1.0', exp: '2.72', p: '0.242', y: '0', bg: '#f8fafc', bd: '#94a3b8' },
            { cls: 'Car', z: '0.1', exp: '1.11', p: '0.099', y: '0', bg: '#f8fafc', bd: '#94a3b8' },
          ].map((r, i) => (
            <g key={r.cls}>
              <rect x="28" y={64 + i * 68} width="104" height="50" rx="5" fill="#eff6ff" stroke="#2563eb" />
              <text x="80" y={86 + i * 68} textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold">{r.cls}</text>
              <text x="80" y={102 + i * 68} textAnchor="middle" className="fill-blue-800 text-[11px] font-mono">z = {r.z}</text>

              <line x1="132" y1={89 + i * 68} x2="177" y2={89 + i * 68} stroke="#64748b" strokeWidth="1.6" markerEnd="url(#arrow-sm-slate)" />
              <rect x="182" y={64 + i * 68} width="110" height="50" rx="5" fill="#f0fdfa" stroke="#0d9488" />
              <text x="237" y={93 + i * 68} textAnchor="middle" className="fill-teal-900 text-[11px] font-mono">
                e<tspan dy="-4" fontSize="8">z</tspan><tspan dy="4"> = {r.exp}</tspan>
              </text>

              <line x1="292" y1={89 + i * 68} x2="337" y2={89 + i * 68} stroke="#64748b" strokeWidth="1.6" markerEnd="url(#arrow-sm-slate)" />
              <rect x="342" y={64 + i * 68} width="188" height="50" rx="5" fill={r.bg} stroke={r.bd} strokeWidth="1.5" />
              <text x="436" y={85 + i * 68} textAnchor="middle" className="fill-slate-900 text-[11px] font-mono font-semibold">
                ŷ = {r.p}  (Target y = {r.y})
              </text>
              <text x="436" y={103 + i * 68} textAnchor="middle" className="fill-slate-600 text-[10px] font-mono">
                {r.y === '1' ? 'Loss = −ln(0.659) = 0.417' : (
                  <>
                    Ignored (y<tspan dy="2.5" fontSize="7.5">i</tspan><tspan dy="-2.5"> = 0)</tspan>
                  </>
                )}
              </text>
            </g>
          ))}
          <text x="280" y="290" textAnchor="middle" className="fill-slate-700 text-[11px]">
            Gradient with respect to logits simplifies cleanly to ∂L/∂z = ŷ − y
          </text>
        </svg>
      );

    case 'backprop-comp-graph':
      return (
        <svg viewBox="0 0 560 320" className="w-full h-full">
          <defs>
            <marker id="arrow-bp-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#2563eb" />
            </marker>
            <marker id="arrow-bp-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#d97706" />
            </marker>
          </defs>
          <text x="280" y="26" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Backpropagation Computational Graph (Forward Values &amp; Backward Gradients)
          </text>
          {[
            { x: 18, title: 'Conv Input X', fwd: 'Forward: X', bwd: <>∂L/∂X = ∂L/∂Y * W<tspan dy="2.5" fontSize="7">rot</tspan></>, bd: '#2563eb' },
            { x: 202, title: 'Conv Filter W', fwd: 'Y = X * W + b', bwd: '∂L/∂W = X * ∂L/∂Y', bd: '#0d9488' },
            { x: 386, title: 'ReLU + Loss L', fwd: 'A = max(0,Y) → L', bwd: '∂L/∂Y = ∂L/∂A ⊙ 1[Y>0]', bd: '#d97706' },
          ].map((node, idx) => (
            <g key={node.title}>
              <rect x={node.x} y="64" width="156" height="176" rx="8" fill="#ffffff" stroke={node.bd} strokeWidth="1.6" />
              <text x={node.x + 78} y="88" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold">{node.title}</text>
              <rect x={node.x + 10} y="106" width="136" height="46" rx="4" fill="#eff6ff" stroke="#93c5fd" />
              <text x={node.x + 78} y="133" textAnchor="middle" className="fill-blue-900 text-[9.5px] font-mono">{node.fwd}</text>
              <rect x={node.x + 10} y="166" width="136" height="54" rx="4" fill="#fff7ed" stroke="#fdba74" />
              <text x={node.x + 78} y="196" textAnchor="middle" className="fill-amber-900 text-[9px] font-mono">{node.bwd}</text>
              {idx < 2 && (
                <g>
                  <line x1={node.x + 156} y1="128" x2={node.x + 181} y2="128" stroke="#2563eb" strokeWidth="1.8" markerEnd="url(#arrow-bp-blue)" />
                  <line x1={node.x + 184} y1="194" x2={node.x + 159} y2="194" stroke="#d97706" strokeWidth="1.8" strokeDasharray="3 2" markerEnd="url(#arrow-bp-amber)" />
                </g>
              )}
            </g>
          ))}
          <text x="280" y="278" textAnchor="middle" className="fill-slate-700 text-[11px]">
            Blue: Forward activation pass · Amber dashed: Chain-rule gradient propagation from Loss L
          </text>
        </svg>
      );

    case 'gradient-descent-contours': {
      const a1 = 0.14;
      const a2 = 1.35;
      const loss3d = (t1: number, t2: number) => a1 * t1 * t1 + a2 * t2 * t2;
      const proj3d = (t1: number, t2: number, z: number) => ({
        x: 152 + t1 * 30 + t2 * 27,
        y: 205 + t1 * 8 - t2 * 18 - z * 29,
      });

      const cx2 = 437;
      const cy2 = 171;
      const sx2 = 38.5;
      const sy2 = 65.6;
      const proj2d = (t1: number, t2: number) => ({
        x: cx2 + t1 * sx2,
        y: cy2 - t2 * sy2,
      });

      const n1 = 14;
      const n2 = 10;
      const t1Vals = Array.from({ length: n1 + 1 }, (_, i) => -2.7 + (i / n1) * 5.4);
      const t2Vals = Array.from({ length: n2 + 1 }, (_, j) => -1.2 + (j / n2) * 2.4);

      const quads: { pts: string; fill: string; stroke: string }[] = [];
      for (let j = n2 - 1; j >= 0; j--) {
        for (let i = 0; i < n1; i++) {
          const t1a = t1Vals[i];
          const t1b = t1Vals[i + 1];
          const t2a = t2Vals[j];
          const t2b = t2Vals[j + 1];
          const p00 = proj3d(t1a, t2a, loss3d(t1a, t2a));
          const p10 = proj3d(t1b, t2a, loss3d(t1b, t2a));
          const p11 = proj3d(t1b, t2b, loss3d(t1b, t2b));
          const p01 = proj3d(t1a, t2b, loss3d(t1a, t2b));
          const avgZ =
            (loss3d(t1a, t2a) + loss3d(t1b, t2a) + loss3d(t1b, t2b) + loss3d(t1a, t2b)) / 4;
          const fill =
            avgZ < 0.35
              ? '#ccfbf1'
              : avgZ < 0.95
              ? '#dbeafe'
              : avgZ < 1.75
              ? '#eff6ff'
              : '#f1f5f9';
          const stroke = avgZ < 0.55 ? '#99f6e4' : '#cbd5e1';
          quads.push({
            pts: `${p00.x.toFixed(1)},${p00.y.toFixed(1)} ${p10.x.toFixed(1)},${p10.y.toFixed(1)} ${p11.x.toFixed(1)},${p11.y.toFixed(1)} ${p01.x.toFixed(1)},${p01.y.toFixed(1)}`,
            fill,
            stroke,
          });
        }
      }

      // Raw parameter trajectories starting from (-2.55, 1.05)
      const startT1 = -2.55;
      const startT2 = 1.05;

      const sgdRaw: { t1: number; t2: number }[] = [];
      {
        let t1 = startT1;
        let t2 = startT2;
        for (let k = 0; k <= 12; k++) {
          sgdRaw.push({ t1, t2 });
          t1 -= 0.62 * (2 * a1 * t1);
          t2 -= 0.62 * (2 * a2 * t2);
        }
      }

      const momRaw: { t1: number; t2: number }[] = [];
      {
        let t1 = startT1;
        let t2 = startT2;
        let v1 = 0;
        let v2 = 0;
        for (let k = 0; k <= 14; k++) {
          momRaw.push({ t1, t2 });
          v1 = 0.72 * v1 + 0.75 * (2 * a1 * t1);
          v2 = 0.72 * v2 + 0.75 * (2 * a2 * t2);
          t1 -= 0.34 * v1;
          t2 -= 0.34 * v2;
        }
      }

      const adamRaw: { t1: number; t2: number }[] = [];
      {
        let t1 = startT1;
        let t2 = startT2;
        let m1 = 0;
        let m2 = 0;
        let s1 = 0;
        let s2 = 0;
        for (let k = 0; k <= 14; k++) {
          adamRaw.push({ t1, t2 });
          const g1 = 2 * a1 * t1;
          const g2 = 2 * a2 * t2;
          const step = k + 1;
          m1 = 0.8 * m1 + 0.2 * g1;
          m2 = 0.8 * m2 + 0.2 * g2;
          s1 = 0.96 * s1 + 0.04 * g1 * g1;
          s2 = 0.96 * s2 + 0.04 * g2 * g2;
          const mh1 = m1 / (1 - Math.pow(0.8, step));
          const mh2 = m2 / (1 - Math.pow(0.8, step));
          const sh1 = s1 / (1 - Math.pow(0.96, step));
          const sh2 = s2 / (1 - Math.pow(0.96, step));
          t1 -= (0.24 * mh1) / (Math.sqrt(sh1) + 1e-6);
          t2 -= (0.24 * mh2) / (Math.sqrt(sh2) + 1e-6);
        }
      }

      const sgd3d = sgdRaw.map((p) => proj3d(p.t1, p.t2, loss3d(p.t1, p.t2)));
      const mom3d = momRaw.map((p) => proj3d(p.t1, p.t2, loss3d(p.t1, p.t2)));
      const adam3d = adamRaw.map((p) => proj3d(p.t1, p.t2, loss3d(p.t1, p.t2)));

      const sgd2d = sgdRaw.map((p) => proj2d(p.t1, p.t2));
      const mom2d = momRaw.map((p) => proj2d(p.t1, p.t2));
      const adam2d = adamRaw.map((p) => proj2d(p.t1, p.t2));

      const axO = proj3d(-2.7, -1.2, 0);
      const axT1End = proj3d(2.85, -1.2, 0);
      const axT2Start = proj3d(2.7, -1.2, 0);
      const axT2End = proj3d(2.7, 1.45, 0);
      const axZTop = proj3d(-2.7, -1.2, 3.55);
      const pStart3d = proj3d(startT1, startT2, loss3d(startT1, startT2));
      const pMin3d = proj3d(0, 0, 0);
      const pStart2d = proj2d(startT1, startT2);
      const pMin2d = proj2d(0, 0);

      const toPath = (pts: { x: number; y: number }[]) =>
        pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');

      return (
        <svg viewBox="0 0 760 300" className="w-full h-full">
          <defs>
            <marker id="arrow-gd-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#64748b" />
            </marker>
            <marker id="arrow-gd-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#d97706" />
            </marker>
            <marker id="arrow-gd-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#2563eb" />
            </marker>
            <marker id="arrow-gd-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0d9488" />
            </marker>
            <clipPath id="gd-2d-clip">
              <rect x="322" y="62" width="230" height="218" rx="4" />
            </clipPath>
          </defs>

          <text x="380" y="21" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            3D Loss Surface &amp; 2D Contour Slice: Comparing 3 Gradient Optimization Techniques
          </text>

          {/* Left Panel: 3D Surface Plot */}
          <rect x="12" y="36" width="290" height="252" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.2" />
          <text x="157" y="54" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold">
            3D Loss Surface L(θ₁, θ₂)
          </text>

          <line x1={axO.x} y1={axO.y} x2={axT1End.x} y2={axT1End.y} stroke="#94a3b8" strokeWidth="1.2" markerEnd="url(#arrow-gd-axis)" />
          <line x1={axT2Start.x} y1={axT2Start.y} x2={axT2End.x} y2={axT2End.y} stroke="#94a3b8" strokeWidth="1.2" markerEnd="url(#arrow-gd-axis)" />
          <line x1={axO.x} y1={axO.y} x2={axZTop.x} y2={axZTop.y} stroke="#64748b" strokeWidth="1.3" markerEnd="url(#arrow-gd-axis)" />

          {quads.map((q, idx) => (
            <polygon
              key={idx}
              points={q.pts}
              fill={q.fill}
              fillOpacity={0.86}
              stroke={q.stroke}
              strokeWidth="0.6"
            />
          ))}

          <path d={toPath(sgd3d)} fill="none" stroke="#d97706" strokeWidth="2" strokeDasharray="4 2.5" strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#arrow-gd-amber)" />
          {sgd3d.slice(1, -1).map((p, i) => (
            <circle key={`s3-${i}`} cx={p.x} cy={p.y} r="1.9" fill="#d97706" />
          ))}
          <path d={toPath(mom3d)} fill="none" stroke="#2563eb" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#arrow-gd-blue)" />
          {mom3d.filter((_, i) => i > 0 && i % 2 === 0 && i < mom3d.length - 1).map((p, i) => (
            <circle key={`m3-${i}`} cx={p.x} cy={p.y} r="1.9" fill="#2563eb" />
          ))}
          <path d={toPath(adam3d)} fill="none" stroke="#0d9488" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#arrow-gd-teal)" />
          {adam3d.filter((_, i) => i > 0 && i % 2 === 0 && i < adam3d.length - 1).map((p, i) => (
            <circle key={`a3-${i}`} cx={p.x} cy={p.y} r="1.9" fill="#0d9488" />
          ))}

          <circle cx={pStart3d.x} cy={pStart3d.y} r="4.2" fill="#0f172a" stroke="#ffffff" strokeWidth="1.3" />
          <text x={pStart3d.x + 7} y={pStart3d.y - 5} fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[10.5px] font-bold">
            <tspan fontStyle="italic">θ</tspan><tspan dy="2" fontSize="7.5">0</tspan>
          </text>
          <circle cx={pMin3d.x} cy={pMin3d.y} r="4.2" fill="#059669" stroke="#ffffff" strokeWidth="1.3" />
          <text x={pMin3d.x + 7} y={pMin3d.y + 12} fontFamily="Georgia, 'Times New Roman', serif" className="fill-emerald-900 text-[10.5px] font-bold">
            <tspan fontStyle="italic">θ</tspan><tspan dy="-2.5" fontSize="7.5">*</tspan>
          </text>

          <text x={axZTop.x + 7} y={axZTop.y + 6} fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-700 text-[10px] font-semibold">
            <tspan fontStyle="italic">L</tspan>(<tspan fontStyle="italic">θ</tspan>)
          </text>
          <text x={axT1End.x - 14} y={axT1End.y + 14} fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-600 text-[10px]">
            <tspan fontStyle="italic">θ</tspan><tspan dy="2" fontSize="7.5">1</tspan>
          </text>
          <text x={axT2End.x + 4} y={axT2End.y + 8} fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-600 text-[10px]">
            <tspan fontStyle="italic">θ</tspan><tspan dy="2" fontSize="7.5">2</tspan>
          </text>

          {/* Middle Panel: 2D Contour Plot */}
          <rect x="312" y="36" width="250" height="252" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.2" />
          <text x="437" y="54" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold">
            2D Contour Projection (Top View)
          </text>
          <rect x="322" y="62" width="230" height="218" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />

          <g clipPath="url(#gd-2d-clip)">
            <line x1="324" y1={cy2} x2="550" y2={cy2} stroke="#e2e8f0" strokeWidth="1" />
            <line x1={cx2} y1="64" x2={cx2} y2="278" stroke="#e2e8f0" strokeWidth="1" />

            {[
              { c: 2.25, fill: '#f1f5f9', stroke: '#cbd5e1' },
              { c: 1.25, fill: '#e2e8f0', stroke: '#94a3b8' },
              { c: 0.58, fill: '#eff6ff', stroke: '#93c5fd' },
              { c: 0.2, fill: '#ccfbf1', stroke: '#5eead4' },
            ].map((lvl) => (
              <ellipse
                key={lvl.c}
                cx={cx2}
                cy={cy2}
                rx={Math.sqrt(lvl.c / a1) * sx2}
                ry={Math.sqrt(lvl.c / a2) * sy2}
                fill={lvl.fill}
                fillOpacity={0.48}
                stroke={lvl.stroke}
                strokeWidth="1.1"
              />
            ))}

            <path d={toPath(sgd2d)} fill="none" stroke="#d97706" strokeWidth="2" strokeDasharray="4 2.5" strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#arrow-gd-amber)" />
            {sgd2d.slice(1, -1).map((p, i) => (
              <circle key={`s2-${i}`} cx={p.x} cy={p.y} r="1.9" fill="#d97706" />
            ))}
            <path d={toPath(mom2d)} fill="none" stroke="#2563eb" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#arrow-gd-blue)" />
            {mom2d.filter((_, i) => i > 0 && i % 2 === 0 && i < mom2d.length - 1).map((p, i) => (
              <circle key={`m2-${i}`} cx={p.x} cy={p.y} r="1.9" fill="#2563eb" />
            ))}
            <path d={toPath(adam2d)} fill="none" stroke="#0d9488" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#arrow-gd-teal)" />
            {adam2d.filter((_, i) => i > 0 && i % 2 === 0 && i < adam2d.length - 1).map((p, i) => (
              <circle key={`a2-${i}`} cx={p.x} cy={p.y} r="1.9" fill="#0d9488" />
            ))}

            <circle cx={pStart2d.x} cy={pStart2d.y} r="4.2" fill="#0f172a" stroke="#ffffff" strokeWidth="1.3" />
            <text x={pStart2d.x + 6} y={pStart2d.y - 6} fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[10.5px] font-bold">
              <tspan fontStyle="italic">θ</tspan><tspan dy="2" fontSize="7.5">0</tspan>
            </text>
            <circle cx={pMin2d.x} cy={pMin2d.y} r="4.2" fill="#059669" stroke="#ffffff" strokeWidth="1.3" />
            <text x={pMin2d.x + 7} y={pMin2d.y + 12} fontFamily="Georgia, 'Times New Roman', serif" className="fill-emerald-900 text-[10.5px] font-bold">
              <tspan fontStyle="italic">θ</tspan><tspan dy="-2.5" fontSize="7.5">*</tspan>
            </text>
          </g>

          <text x="536" y={cy2 - 5} fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-500 text-[10px]">
            <tspan fontStyle="italic">θ</tspan><tspan dy="2" fontSize="7.5">1</tspan>
          </text>
          <text x={cx2 + 6} y="75" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-500 text-[10px]">
            <tspan fontStyle="italic">θ</tspan><tspan dy="2" fontSize="7.5">2</tspan>
          </text>

          {/* Right Column: 3 Optimization Techniques Comparison Cards */}
          {[
            {
              y: 36,
              title: '1. Vanilla SGD',
              formula: (
                <>
                  <tspan fontStyle="italic">θ</tspan>
                  <tspan dy="2" fontSize="7.5">t+1</tspan>
                  <tspan dy="-2"> = </tspan>
                  <tspan fontStyle="italic">θ</tspan>
                  <tspan dy="2" fontSize="7.5">t</tspan>
                  <tspan dy="-2"> − </tspan>
                  <tspan fontStyle="italic">η</tspan>
                  <tspan>∇</tspan>
                  <tspan fontStyle="italic">L</tspan>
                </>
              ),
              desc1: 'Uniform step oscillates across',
              desc2: 'steep θ₂ walls, slowing descent.',
              bd: '#d97706',
              bg: '#fffbeb',
            },
            {
              y: 122,
              title: '2. SGD + Momentum',
              formula: (
                <>
                  <tspan fontStyle="italic">v</tspan>
                  <tspan dy="2" fontSize="7.5">t</tspan>
                  <tspan dy="-2"> = </tspan>
                  <tspan fontStyle="italic">βv</tspan>
                  <tspan dy="2" fontSize="7.5">t−1</tspan>
                  <tspan dy="-2"> + </tspan>
                  <tspan fontStyle="italic">g</tspan>
                  <tspan dy="2" fontSize="7.5">t</tspan>
                </>
              ),
              desc1: 'Velocity dampens zig-zag and',
              desc2: 'accelerates along θ₁ valley.',
              bd: '#2563eb',
              bg: '#eff6ff',
            },
            {
              y: 208,
              title: '3. Adam (Adaptive)',
              formula: (
                <>
                  <tspan fontStyle="italic">θ</tspan>
                  <tspan dy="2" fontSize="7.5">t+1</tspan>
                  <tspan dy="-2"> = </tspan>
                  <tspan fontStyle="italic">θ</tspan>
                  <tspan dy="2" fontSize="7.5">t</tspan>
                  <tspan dy="-2"> − </tspan>
                  <tspan fontStyle="italic">η</tspan>
                  <tspan>·</tspan>
                  <tspan fontStyle="italic">m̂</tspan>
                  <tspan dy="2" fontSize="7.5">t</tspan>
                  <tspan dy="-2">/√</tspan>
                  <tspan fontStyle="italic">v̂</tspan>
                  <tspan dy="2" fontSize="7.5">t</tspan>
                </>
              ),
              desc1: 'Adapts per-weight steps via',
              desc2: '1st & 2nd moments to θ*.',
              bd: '#0d9488',
              bg: '#f0fdfa',
            },
          ].map((card) => (
            <g key={card.title}>
              <rect x="572" y={card.y} width="176" height="80" rx="7" fill={card.bg} stroke={card.bd} strokeWidth="1.5" />
              <text x="582" y={card.y + 19} className="fill-slate-900 text-[11px] font-bold">
                {card.title}
              </text>
              <text
                x="582"
                y={card.y + 37}
                fontFamily="Georgia, 'Times New Roman', serif"
                className="fill-slate-900 text-[10.5px]"
              >
                {card.formula}
              </text>
              <text x="582" y={card.y + 55} className="fill-slate-700 text-[9.5px]">
                {card.desc1}
              </text>
              <text x="582" y={card.y + 68} className="fill-slate-700 text-[9.5px]">
                {card.desc2}
              </text>
            </g>
          ))}
        </svg>
      );
    }

    case 'training-loop-cycle':
      return (
        <svg viewBox="0 0 560 320" className="w-full h-full">
          <defs>
            <marker id="arrow-tr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#2563eb" />
            </marker>
            <marker id="arrow-tr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#d97706" />
            </marker>
            <marker id="arrow-tr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0d9488" />
            </marker>
            <marker id="arrow-tr-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#64748b" />
            </marker>
          </defs>
          <text x="280" y="26" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Mini-Batch CNN Training Cycle (Forward → Loss → Backprop → Optimizer Step)
          </text>
          {[
            { x: 36, y: 74, w: 146, h: 66, title: '1. Mini-Batch (B)', sub: 'Sample (X, y) ~ Data', c: '#f8fafc', b: '#64748b' },
            { x: 378, y: 74, w: 146, h: 66, title: '2. Forward Pass', sub: 'Compute ŷ = f(X; θ)', c: '#eff6ff', b: '#2563eb' },
            { x: 378, y: 196, w: 146, h: 66, title: '3. Loss + Backprop', sub: <>Compute ∇<tspan dy="2.5" fontSize="7.5">θ</tspan><tspan dy="-2.5"> L(ŷ, y)</tspan></>, c: '#fff7ed', b: '#d97706' },
            { x: 36, y: 196, w: 146, h: 66, title: '4. Update θ', sub: 'θ ← θ − ηₜ · step(∇L)', c: '#f0fdfa', b: '#0d9488' },
          ].map((box) => (
            <g key={box.title}>
              <rect x={box.x} y={box.y} width={box.w} height={box.h} rx="8" fill={box.c} stroke={box.b} strokeWidth="1.6" />
              <text x={box.x + box.w / 2} y={box.y + 28} textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold">{box.title}</text>
              <text x={box.x + box.w / 2} y={box.y + 48} textAnchor="middle" className="fill-slate-700 text-[10px] font-mono">{box.sub}</text>
            </g>
          ))}
          <line x1="182" y1="107" x2="373" y2="107" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-tr-blue)" />
          <line x1="451" y1="140" x2="451" y2="191" stroke="#d97706" strokeWidth="2" markerEnd="url(#arrow-tr-amber)" />
          <line x1="378" y1="229" x2="187" y2="229" stroke="#0d9488" strokeWidth="2" markerEnd="url(#arrow-tr-teal)" />
          <line x1="109" y1="196" x2="109" y2="145" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrow-tr-slate)" />
          <text x="280" y="172" textAnchor="middle" className="fill-slate-600 text-[11px] font-mono">
            Repeat across Epochs until Val Loss converges
          </text>
        </svg>
      );

    default:
      return null;
  }
};
