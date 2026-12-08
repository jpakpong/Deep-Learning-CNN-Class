import React from 'react';
import { DiagramId } from '../../data/curriculum/types';

export const renderDiagramPart2 = (id: DiagramId): React.ReactNode | null => {
  switch (id) {
    case 'batch-normalization':
      return (
        <svg viewBox="0 0 720 300" className="w-full h-full">
          <defs>
            <marker id="arrow-bn-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
          </defs>

          <text x="360" y="22" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Batch Normalization: Channel-Wise Standardization &amp; Learnable Affine Rescaling
          </text>

          {/* Stage 1: Input Mini-Batch Tensor x */}
          <rect x="18" y="42" width="138" height="172" rx="8" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.5" />
          <text x="87" y="61" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">
            1. Input Batch
          </text>
          {/* Mini-batch N=3 stacked feature maps highlighting channel c */}
          {[
            { dx: 22, dy: -14, label: 'n=N', fill: '#dbeafe' },
            { dx: 11, dy: -7, label: '', fill: '#bfdbfe' },
            { dx: 0, dy: 0, label: 'n=1', fill: '#93c5fd' },
          ].map((slice, idx) => (
            <g key={idx}>
              <rect
                x={46 + slice.dx}
                y={88 + slice.dy}
                width="54"
                height="50"
                rx="3"
                fill="#ffffff"
                stroke="#94a3b8"
                strokeWidth="1"
              />
              <rect
                x={52 + slice.dx}
                y={94 + slice.dy}
                width="24"
                height="24"
                rx="2"
                fill={slice.fill}
                stroke="#2563eb"
                strokeWidth="1.2"
              />
            </g>
          ))}
          <text x="64" y="109" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-blue-950 text-[10px] font-bold">
            <tspan fontStyle="italic">c</tspan>
          </text>
          <text x="128" y="84" className="fill-slate-500 text-[8.5px] font-mono">N</text>
          <text x="87" y="160" textAnchor="middle" className="fill-slate-600 text-[9px]">
            H × W per channel c
          </text>
          <text x="87" y="181" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[11.5px]">
            <tspan fontStyle="italic">x</tspan>
            <tspan> ∈ ℝ</tspan>
            <tspan dy="-4.5" fontSize="8">N×C×H×W</tspan>
          </text>
          <text x="87" y="201" textAnchor="middle" className="fill-blue-800 text-[9px] font-medium">
            Drifted activations
          </text>

          {/* Arrow 1 -> 2 */}
          <line x1="156" y1="128" x2="181" y2="128" stroke="#475569" strokeWidth="1.7" markerEnd="url(#arrow-bn-slate)" />
          <text x="170" y="116" textAnchor="middle" className="fill-slate-600 text-[8.5px] font-medium">
            per c
          </text>

          {/* Stage 2: Channel Statistics (LaTeX-style stacked fractions) */}
          <rect x="184" y="42" width="150" height="172" rx="8" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
          <text x="259" y="61" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">
            2. Channel Stats
          </text>
          <rect x="193" y="72" width="132" height="110" rx="5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />

          {/* mu_B equation */}
          <text x="202" y="101" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[11.5px]">
            <tspan fontStyle="italic">μ</tspan>
            <tspan dy="2.5" fontSize="8" fontStyle="italic">B</tspan>
            <tspan dy="-2.5"> = </tspan>
          </text>
          <text x="241" y="92" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[10px]">
            1
          </text>
          <line x1="234" y1="96" x2="248" y2="96" stroke="#334155" strokeWidth="1" />
          <text x="241" y="106" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[10px]">
            <tspan fontStyle="italic">m</tspan>
          </text>
          <text x="253" y="101" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[12px]">
            Σ
            <tspan dy="-5" fontSize="7.5" fontStyle="italic">m</tspan>
            <tspan dy="5" fontSize="11.5"> </tspan>
            <tspan fontStyle="italic">x</tspan>
            <tspan dy="2.5" fontSize="8" fontStyle="italic">i</tspan>
          </text>

          {/* sigma_B^2 equation */}
          <text x="200" y="152" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[11.5px]">
            <tspan fontStyle="italic">σ</tspan>
            <tspan dy="2.5" fontSize="7.5" fontStyle="italic">B</tspan>
            <tspan dy="-6.5" fontSize="7.5">2</tspan>
            <tspan dy="4"> = </tspan>
          </text>
          <text x="240" y="143" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[10px]">
            1
          </text>
          <line x1="233" y1="147" x2="247" y2="147" stroke="#334155" strokeWidth="1" />
          <text x="240" y="157" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[10px]">
            <tspan fontStyle="italic">m</tspan>
          </text>
          <text x="251" y="152" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[11px]">
            Σ (<tspan fontStyle="italic">x</tspan>
            <tspan dy="2.5" fontSize="7.5" fontStyle="italic">i</tspan>
            <tspan dy="-2.5">−</tspan>
            <tspan fontStyle="italic">μ</tspan>
            <tspan dy="2.5" fontSize="7.5" fontStyle="italic">B</tspan>
            <tspan dy="-2.5">)</tspan>
            <tspan dy="-4.5" fontSize="7.5">2</tspan>
          </text>

          <text x="259" y="201" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-700 text-[10px]">
            <tspan fontStyle="italic">m</tspan> = <tspan fontStyle="italic">N · H · W</tspan>
          </text>

          {/* Arrow 2 -> 3 */}
          <line x1="334" y1="128" x2="359" y2="128" stroke="#475569" strokeWidth="1.7" markerEnd="url(#arrow-bn-slate)" />
          <text x="348" y="116" textAnchor="middle" className="fill-slate-600 text-[8.5px] font-medium">
            norm
          </text>

          {/* Stage 3: Normalize x_hat */}
          <rect x="362" y="42" width="160" height="172" rx="8" fill="#f0fdfa" stroke="#0d9488" strokeWidth="1.5" />
          <text x="442" y="61" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">
            3. Normalize
          </text>
          <rect x="371" y="72" width="142" height="62" rx="5" fill="#ffffff" stroke="#99f6e4" strokeWidth="1" />

          {/* x_hat = (x_i - mu_B) / sqrt(sigma_B^2 + eps) */}
          <path
            d="M 380.2 96.8 L 383.2 94 L 386.2 96.8"
            fill="none"
            stroke="#0f172a"
            strokeWidth="1.05"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="383" y="106" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[12px]">
            <tspan fontStyle="italic">x</tspan>
          </text>
          <text x="387.5" y="106" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[12px]">
            <tspan dy="2.5" fontSize="8" fontStyle="italic">i</tspan>
            <tspan dy="-2.5"> = </tspan>
          </text>
          <text x="459" y="93" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[11px]">
            <tspan fontStyle="italic">x</tspan>
            <tspan dy="2" fontSize="7.5" fontStyle="italic">i</tspan>
            <tspan dy="-2"> − </tspan>
            <tspan fontStyle="italic">μ</tspan>
            <tspan dy="2" fontSize="7.5" fontStyle="italic">B</tspan>
          </text>
          <line x1="414" y1="101" x2="504" y2="101" stroke="#0f172a" strokeWidth="1.1" />
          {/* Square root radical + radicand */}
          <path d="M 418 117 L 422 117 L 425 123 L 430 107 L 499 107" fill="none" stroke="#0f172a" strokeWidth="1" />
          <text x="465" y="121" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[10.5px]">
            <tspan fontStyle="italic">σ</tspan>
            <tspan dy="2" fontSize="7" fontStyle="italic">B</tspan>
            <tspan dy="-5.5" fontSize="7">2</tspan>
            <tspan dy="3.5"> + </tspan>
            <tspan fontStyle="italic">ε</tspan>
          </text>

          {/* Centered Normal(0,1) curve visual */}
          <line x1="384" y1="181" x2="500" y2="181" stroke="#cbd5e1" strokeWidth="1" />
          <line x1="442" y1="143" x2="442" y2="183" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
          <path
            d="M 390 180 C 412 180, 422 146, 442 146 C 462 146, 472 180, 494 180"
            fill="#ccfbf1"
            fillOpacity="0.65"
            stroke="#0d9488"
            strokeWidth="1.8"
          />
          <text x="442" y="201" textAnchor="middle" className="fill-teal-900 text-[9px] font-medium">
            Mean 0, Variance 1
          </text>

          {/* Arrow 3 -> 4 */}
          <line x1="522" y1="128" x2="547" y2="128" stroke="#475569" strokeWidth="1.7" markerEnd="url(#arrow-bn-slate)" />
          <text x="536" y="116" textAnchor="middle" className="fill-slate-600 text-[8.5px] font-medium">
            affine
          </text>

          {/* Stage 4: Scale & Shift y_i */}
          <rect x="550" y="42" width="152" height="172" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
          <text x="626" y="61" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">
            4. Scale &amp; Shift
          </text>
          <rect x="559" y="72" width="134" height="50" rx="5" fill="#ffffff" stroke="#a7f3d0" strokeWidth="1" />
          <text x="623.5" y="102" textAnchor="end" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[13.5px]">
            <tspan fontStyle="italic">y</tspan>
            <tspan dy="2.5" fontSize="8.5" fontStyle="italic">i</tspan>
            <tspan dy="-2.5"> = </tspan>
            <tspan fontStyle="italic">γ</tspan>
          </text>
          <path
            d="M 627.5 92.2 L 630.8 89.2 L 634.1 92.2"
            fill="none"
            stroke="#0f172a"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="630.5" y="102" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[13.5px]">
            <tspan fontStyle="italic">x</tspan>
          </text>
          <text x="635" y="102" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[13.5px]">
            <tspan dy="2.5" fontSize="8.5" fontStyle="italic">i</tspan>
            <tspan dy="-2.5"> + </tspan>
            <tspan fontStyle="italic">β</tspan>
          </text>

          {/* Shifted/Scaled distribution curve visual */}
          <line x1="568" y1="181" x2="684" y2="181" stroke="#cbd5e1" strokeWidth="1" />
          <line x1="612" y1="140" x2="612" y2="183" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
          <path
            d="M 588 180 C 606 180, 622 138, 642 138 C 662 138, 672 180, 682 180"
            fill="#d1fae5"
            fillOpacity="0.7"
            stroke="#059669"
            strokeWidth="1.8"
          />
          <text x="642" y="176" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-emerald-900 text-[9.5px] font-semibold">
            <tspan fontStyle="italic">β</tspan>
          </text>
          <text x="626" y="201" textAnchor="middle" className="fill-emerald-900 text-[9px] font-medium">
            Learned γ, β → ReLU
          </text>

          {/* Bottom Split: Training vs. Inference Behavior */}
          <rect x="18" y="228" width="336" height="58" rx="7" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="30" y="247" className="fill-slate-900 text-[10.5px] font-bold">
            Training Mode (model.train())
          </text>
          <text x="30" y="266" className="fill-slate-700 text-[10px]">
            Uses batch{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">μ</tspan>
            <tspan dy="2" fontSize="7.5" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">B</tspan>
            <tspan dy="-2">, </tspan>
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">σ</tspan>
            <tspan dy="2" fontSize="7.5" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">B</tspan>
            <tspan dy="-5" fontSize="7.5" fontFamily="Georgia, 'Times New Roman', serif">2</tspan>
            <tspan dy="3"> and updates running </tspan>
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">μ</tspan>
            <tspan dy="2" fontSize="7.5">run</tspan>
            <tspan dy="-2">, </tspan>
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">σ</tspan>
            <tspan dy="2" fontSize="7.5">run</tspan>
            <tspan dy="-5" fontSize="7.5">2</tspan>
            <tspan dy="3"> via EMA.</tspan>
          </text>

          <rect x="366" y="228" width="336" height="58" rx="7" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.2" />
          <text x="378" y="247" className="fill-blue-950 text-[10.5px] font-bold">
            Inference Mode (model.eval())
          </text>
          <text x="378" y="266" className="fill-slate-700 text-[10px]">
            Freezes running{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">μ</tspan>
            <tspan dy="2" fontSize="7.5">run</tspan>
            <tspan dy="-2">, </tspan>
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">σ</tspan>
            <tspan dy="2" fontSize="7.5">run</tspan>
            <tspan dy="-5" fontSize="7.5">2</tspan>
            <tspan dy="3"> for deterministic single-image output.</tspan>
          </text>
        </svg>
      );

    case 'dropout-regularization':
      return (
        <svg viewBox="0 0 740 300" className="w-full h-full">
          <defs>
            <marker id="arrow-reg-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
          </defs>

          <text x="370" y="21" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Dropout &amp; Regularization: Inverted Dropout Masking vs. L₂ Weight Decay
          </text>

          {/* Panel 1: Training with Inverted Dropout */}
          <rect x="14" y="38" width="254" height="248" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.4" />
          <text x="141" y="57" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">
            1. Training: Inverted Dropout (p = 0.5)
          </text>

          {/* Connected 3-layer mini network (Training) */}
          {[96, 129, 162].map((iy, iIdx) =>
            [80, 112, 144, 176].map((hy, hIdx) => {
              const dropped = hIdx === 1 || hIdx === 3;
              return (
                <line
                  key={`tr-ih-${iIdx}-${hIdx}`}
                  x1="54"
                  y1={iy}
                  x2="131"
                  y2={hy}
                  stroke={dropped ? '#cbd5e1' : '#2563eb'}
                  strokeWidth={dropped ? 0.85 : 1.15}
                  strokeDasharray={dropped ? '3 2' : undefined}
                  opacity={dropped ? 0.7 : 0.55}
                />
              );
            })
          )}
          {[80, 112, 144, 176].map((hy, hIdx) =>
            [108, 148].map((oy, oIdx) => {
              const dropped = hIdx === 1 || hIdx === 3;
              return (
                <line
                  key={`tr-ho-${hIdx}-${oIdx}`}
                  x1="151"
                  y1={hy}
                  x2="226"
                  y2={oy}
                  stroke={dropped ? '#cbd5e1' : '#2563eb'}
                  strokeWidth={dropped ? 0.85 : 1.15}
                  strokeDasharray={dropped ? '3 2' : undefined}
                  opacity={dropped ? 0.7 : 0.65}
                />
              );
            })
          )}
          {[96, 129, 162].map((iy, i) => (
            <circle key={`tr-in-${i}`} cx="48" cy={iy} r="7.5" fill="#ffffff" stroke="#64748b" strokeWidth="1.4" />
          ))}
          {[80, 112, 144, 176].map((hy, i) => {
            const dropped = i === 1 || i === 3;
            return (
              <g key={`tr-hid-${i}`}>
                <circle
                  cx="141"
                  cy={hy}
                  r="10.5"
                  fill={dropped ? '#e2e8f0' : '#2563eb'}
                  stroke={dropped ? '#94a3b8' : '#1d4ed8'}
                  strokeWidth="1.3"
                />
                {dropped && (
                  <text x="141" y={hy + 4} textAnchor="middle" className="fill-slate-600 text-[11px] font-bold">
                    ×
                  </text>
                )}
              </g>
            );
          })}
          {[108, 148].map((oy, i) => (
            <circle key={`tr-out-${i}`} cx="234" cy={oy} r="8" fill="#1d4ed8" stroke="#1e40af" strokeWidth="1.2" />
          ))}

          <text x="48" y="185" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-600 text-[10px]">
            <tspan fontStyle="italic">h</tspan>
          </text>
          <text x="234" y="172" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-blue-900 text-[10px]">
            <tspan fontStyle="italic">z</tspan>
          </text>
          <text x="141" y="199" textAnchor="middle" className="fill-slate-600 text-[9px] font-mono">
            m = [1, 0, 1, 0] ~ Bernoulli(1 − p)
          </text>

          {/* Math Card 1: h_tilde = (m odot h) / (1 - p) */}
          <rect x="24" y="208" width="234" height="68" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <path
            d="M 103.5 221.2 Q 105.5 219.2 107.5 221.2 Q 109.5 223.2 111.5 221.2"
            fill="none"
            stroke="#0f172a"
            strokeWidth="1.05"
            strokeLinecap="round"
          />
          <text x="107.5" y="234" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[12.5px]">
            <tspan fontStyle="italic">h</tspan>
          </text>
          <text x="115.5" y="234" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[12.5px]">
            =
          </text>
          <text x="155" y="224" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[11.5px]">
            <tspan fontStyle="italic">m</tspan>
            <tspan> ⊙ </tspan>
            <tspan fontStyle="italic">h</tspan>
          </text>
          <line x1="131" y1="230" x2="179" y2="230" stroke="#0f172a" strokeWidth="1.05" />
          <text x="155" y="243" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[11.5px]">
            1 − <tspan fontStyle="italic">p</tspan>
          </text>
          <text x="141" y="264" textAnchor="middle" className="fill-slate-600 text-[9.5px]">
            Active units scaled by 1/(1 − p)
          </text>

          {/* Panel 2: Deterministic Inference */}
          <rect x="280" y="38" width="224" height="248" rx="8" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.4" />
          <text x="392" y="57" textAnchor="middle" className="fill-blue-950 text-[11px] font-bold">
            2. Inference: All Units Active
          </text>

          {[96, 129, 162].map((iy, iIdx) =>
            [80, 112, 144, 176].map((hy, hIdx) => (
              <line
                key={`ev-ih-${iIdx}-${hIdx}`}
                x1="318"
                y1={iy}
                x2="382"
                y2={hy}
                stroke="#0d9488"
                strokeWidth="1.1"
                opacity="0.48"
              />
            ))
          )}
          {[80, 112, 144, 176].map((hy, hIdx) =>
            [108, 148].map((oy, oIdx) => (
              <line
                key={`ev-ho-${hIdx}-${oIdx}`}
                x1="402"
                y1={hy}
                x2="464"
                y2={oy}
                stroke="#0d9488"
                strokeWidth="1.1"
                opacity="0.58"
              />
            ))
          )}
          {[96, 129, 162].map((iy, i) => (
            <circle key={`ev-in-${i}`} cx="312" cy={iy} r="7.5" fill="#ffffff" stroke="#64748b" strokeWidth="1.4" />
          ))}
          {[80, 112, 144, 176].map((hy, i) => (
            <circle key={`ev-hid-${i}`} cx="392" cy={hy} r="10.5" fill="#0d9488" stroke="#0f766e" strokeWidth="1.3" />
          ))}
          {[108, 148].map((oy, i) => (
            <circle key={`ev-out-${i}`} cx="472" cy={oy} r="8" fill="#0f766e" stroke="#115e59" strokeWidth="1.2" />
          ))}

          <text x="312" y="185" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-600 text-[10px]">
            <tspan fontStyle="italic">h</tspan>
          </text>
          <text x="472" y="172" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-teal-900 text-[10px]">
            <tspan fontStyle="italic">z</tspan>
          </text>
          <text x="392" y="199" textAnchor="middle" className="fill-teal-900 text-[9px] font-mono">
            p = 0 (model.eval()) · Full graph
          </text>

          {/* Math Card 2: E[h_tilde] = (1-p) * h/(1-p) = h */}
          <rect x="290" y="208" width="204" height="68" rx="6" fill="#ffffff" stroke="#bfdbfe" strokeWidth="1" />
          <text x="326" y="234" textAnchor="end" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[11.5px]">
            𝔼[
          </text>
          <path
            d="M 327.5 222 Q 329.5 220 331.5 222 Q 333.5 224 335.5 222"
            fill="none"
            stroke="#0f172a"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <text x="331.5" y="234" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[11.5px]">
            <tspan fontStyle="italic">h</tspan>
          </text>
          <text x="337" y="234" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[11.5px]">
            ] = (1−<tspan fontStyle="italic">p</tspan>)
          </text>
          <text x="425" y="224" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[11px]">
            <tspan fontStyle="italic">h</tspan>
          </text>
          <line x1="408" y1="230" x2="442" y2="230" stroke="#0f172a" strokeWidth="1" />
          <text x="425" y="242" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[10.5px]">
            1−<tspan fontStyle="italic">p</tspan>
          </text>
          <text x="447" y="234" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[11.5px]">
            = <tspan fontStyle="italic">h</tspan>
          </text>
          <text x="392" y="264" textAnchor="middle" className="fill-slate-600 text-[9.5px]">
            Expected ensemble output
          </text>

          {/* Panel 3: L2 Weight Decay */}
          <rect x="516" y="38" width="210" height="248" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="1.4" />
          <text x="621" y="57" textAnchor="middle" className="fill-emerald-950 text-[11px] font-bold">
            3. L₂ Weight Decay (All Layers)
          </text>

          {/* Weight magnitude comparison mini-plot */}
          <rect x="526" y="68" width="190" height="88" rx="6" fill="#ffffff" stroke="#a7f3d0" strokeWidth="1" />
          <text x="564" y="83" textAnchor="middle" className="fill-amber-800 text-[9px] font-semibold">
            No Decay
          </text>
          {[36, 10, 42, 7].map((h, i) => (
            <rect key={`w-raw-${i}`} x={538 + i * 13} y={134 - h} width="9" height={h} rx="1.5" fill="#d97706" opacity="0.85" />
          ))}
          <line x1="534" y1="134" x2="594" y2="134" stroke="#cbd5e1" strokeWidth="1" />
          <text x="564" y="148" textAnchor="middle" className="fill-slate-600 text-[8.5px]">
            Spiky W (overfits)
          </text>

          <line x1="604" y1="114" x2="626" y2="114" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-reg-slate)" />

          <text x="672" y="83" textAnchor="middle" className="fill-emerald-800 text-[9px] font-semibold">
            With L₂
          </text>
          {[16, 13, 18, 14].map((h, i) => (
            <rect key={`w-l2-${i}`} x={646 + i * 13} y={134 - h} width="9" height={h} rx="1.5" fill="#059669" opacity="0.88" />
          ))}
          <line x1="642" y1="134" x2="702" y2="134" stroke="#cbd5e1" strokeWidth="1" />
          <text x="672" y="148" textAnchor="middle" className="fill-slate-600 text-[8.5px]">
            Smooth W
          </text>

          {/* Math Card 3: L_reg + Weight update */}
          <rect x="526" y="166" width="190" height="110" rx="6" fill="#ffffff" stroke="#a7f3d0" strokeWidth="1" />

          {/* L_reg = L_CE + (lambda/2) sum ||W^(l)||_F^2 */}
          <text x="534" y="193" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[10.5px]">
            <tspan fontStyle="italic">L</tspan>
            <tspan dy="2.5" fontSize="7">reg</tspan>
            <tspan dy="-2.5"> = </tspan>
            <tspan fontStyle="italic">L</tspan>
            <tspan dy="2.5" fontSize="7">CE</tspan>
            <tspan dy="-2.5"> + </tspan>
          </text>
          <text x="609" y="185" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[9.5px]">
            <tspan fontStyle="italic">λ</tspan>
          </text>
          <line x1="603" y1="189" x2="615" y2="189" stroke="#0f172a" strokeWidth="0.95" />
          <text x="609" y="199" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[9.5px]">
            2
          </text>
          <text x="620" y="193" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[10.5px]">
            Σ<tspan dy="2" fontSize="7" fontStyle="italic">l</tspan>
            <tspan dy="-2"> ‖</tspan>
            <tspan fontStyle="italic">W</tspan>
            <tspan dy="-4.5" fontSize="7">(<tspan fontStyle="italic">l</tspan>)</tspan>
            <tspan dy="4.5">‖</tspan>
            <tspan dy="2.5" fontSize="7" fontStyle="italic">F</tspan>
            <tspan dy="-6.5" fontSize="7">2</tspan>
          </text>

          <line x1="538" y1="214" x2="704" y2="214" stroke="#e2e8f0" strokeWidth="1" />

          <text x="621" y="236" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[10.5px]">
            <tspan fontStyle="italic">W</tspan>
            <tspan> ← (1 − </tspan>
            <tspan fontStyle="italic">ηλ</tspan>
            <tspan>)</tspan>
            <tspan fontStyle="italic">W</tspan>
            <tspan> − </tspan>
            <tspan fontStyle="italic">η</tspan>
            <tspan>∇</tspan>
            <tspan fontStyle="italic">L</tspan>
            <tspan dy="2" fontSize="7">CE</tspan>
          </text>
          <text x="621" y="262" textAnchor="middle" className="fill-emerald-900 text-[9.5px]">
            Shrinks weights across Conv &amp; FC
          </text>
        </svg>
      );

    case 'receptive-field-expansion':
      return (
        <svg viewBox="0 0 720 300" className="w-full h-full">
          <defs>
            <marker id="arrow-rf-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
          </defs>

          <text x="360" y="22" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Receptive Field Expansion: Stacked 3×3 Cones, Stride Jump Amplification &amp; Effective RF
          </text>

          {/* Left Panel: Stacked 3x3 Projection Cone */}
          <rect x="16" y="38" width="424" height="248" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" />
          <text x="228" y="58" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">
            1. Geometric Projection Cone (Two 3×3 Convs = 5×5 RF)
          </text>

          {/* Projection rays from Input 5x5 -> Layer 1 3x3 -> Layer 2 Neuron */}
          <polygon points="148,96 220,114 220,192 148,210" fill="#eff6ff" fillOpacity="0.7" />
          <line x1="148" y1="96" x2="220" y2="114" stroke="#2563eb" strokeWidth="1.2" strokeDasharray="3 2" />
          <line x1="148" y1="210" x2="220" y2="192" stroke="#2563eb" strokeWidth="1.2" strokeDasharray="3 2" />

          <polygon points="298,114 374,138 374,168 298,192" fill="#ccfbf1" fillOpacity="0.65" />
          <line x1="298" y1="114" x2="374" y2="138" stroke="#0d9488" strokeWidth="1.2" strokeDasharray="3 2" />
          <line x1="298" y1="192" x2="374" y2="168" stroke="#0d9488" strokeWidth="1.2" strokeDasharray="3 2" />

          {/* Input 5x5 */}
          {[0, 1, 2, 3, 4].map((r) =>
            [0, 1, 2, 3, 4].map((c) => {
              const inC1 = r >= 1 && r <= 3 && c >= 1 && c <= 3;
              return (
                <rect
                  key={`rf-${r}-${c}`}
                  x={38 + c * 22}
                  y={96 + r * 22}
                  width="20"
                  height="20"
                  rx="2"
                  fill={inC1 ? '#99f6e4' : '#bfdbfe'}
                  stroke="#2563eb"
                  strokeWidth="0.9"
                />
              );
            })
          )}
          <text x="93" y="226" textAnchor="middle" className="fill-slate-800 text-[10px] font-mono font-semibold">
            Input (5×5 RF)
          </text>

          {/* Layer 1 3x3 */}
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect
                key={`l1-${r}-${c}`}
                x={220 + c * 26}
                y={114 + r * 26}
                width="24"
                height="24"
                rx="2"
                fill="#99f6e4"
                stroke="#0d9488"
                strokeWidth="1"
              />
            ))
          )}
          <text x="259" y="212" textAnchor="middle" className="fill-teal-900 text-[10px] font-mono font-semibold">
            Layer 1 (3×3)
          </text>

          {/* Layer 2 1x1 Neuron */}
          <rect x="374" y="133" width="40" height="40" rx="7" fill="#2563eb" stroke="#1d4ed8" strokeWidth="1.4" />
          <text x="394" y="157" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-white text-[13px] font-bold">
            <tspan fontStyle="italic">y</tspan>
            <tspan dy="2.5" fontSize="8.5">2</tspan>
          </text>
          <text x="394" y="192" textAnchor="middle" className="fill-blue-900 text-[10px] font-mono font-semibold">
            Layer 2
          </text>

          <text x="228" y="266" textAnchor="middle" className="fill-slate-700 text-[10px]">
            2 stacked 3×3 convs = 18 weights vs. 25 for one 5×5 (28% fewer + extra ReLU)
          </text>

          {/* Right Panel: Recursive Formula + ERF Sensitivity */}
          <rect x="454" y="38" width="250" height="248" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.3" />
          <text x="579" y="58" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">
            2. Effective RF (Gaussian Path Density)
          </text>

          {/* 5x5 ERF Heatmap showing path counts */}
          {[0, 1, 2, 3, 4].map((r) =>
            [0, 1, 2, 3, 4].map((c) => {
              const paths = (3 - Math.abs(r - 2)) * (3 - Math.abs(c - 2));
              const fill =
                paths >= 9 ? '#0d9488' : paths >= 6 ? '#2563eb' : paths >= 3 ? '#60a5fa' : '#dbeafe';
              const darkText = paths >= 6;
              return (
                <g key={`erf-${r}-${c}`}>
                  <rect
                    x={518 + c * 25}
                    y={72 + r * 25}
                    width="23"
                    height="23"
                    rx="3"
                    fill={fill}
                    stroke="#94a3b8"
                    strokeWidth="0.6"
                  />
                  <text
                    x={529.5 + c * 25}
                    y={87 + r * 25}
                    textAnchor="middle"
                    className={`${darkText ? 'fill-white' : 'fill-slate-800'} text-[9px] font-mono font-bold`}
                  >
                    {paths}
                  </text>
                </g>
              );
            })
          )}
          <text x="579" y="213" textAnchor="middle" className="fill-slate-600 text-[9.5px]">
            Gradient paths from input pixel to y₂
          </text>

          <rect x="466" y="226" width="226" height="48" rx="6" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
          <text x="579" y="247" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[11px]">
            <tspan fontStyle="italic">r</tspan><tspan dy="2" fontSize="7.5" fontStyle="italic">l</tspan>
            <tspan dy="-2"> = </tspan>
            <tspan fontStyle="italic">r</tspan><tspan dy="2" fontSize="7.5" fontStyle="italic">l−1</tspan>
            <tspan dy="-2"> + (</tspan><tspan fontStyle="italic">k</tspan><tspan dy="2" fontSize="7.5" fontStyle="italic">l</tspan>
            <tspan dy="-2">−1)</tspan><tspan fontStyle="italic">j</tspan><tspan dy="2" fontSize="7.5" fontStyle="italic">l−1</tspan>
            <tspan dy="-2">,  </tspan>
            <tspan fontStyle="italic">j</tspan><tspan dy="2" fontSize="7.5" fontStyle="italic">l</tspan>
            <tspan dy="-2"> = </tspan>
            <tspan fontStyle="italic">j</tspan><tspan dy="2" fontSize="7.5" fontStyle="italic">l−1</tspan>
            <tspan dy="-2">·</tspan><tspan fontStyle="italic">s</tspan><tspan dy="2" fontSize="7.5" fontStyle="italic">l</tspan>
          </text>
          <text x="579" y="266" textAnchor="middle" className="fill-blue-900 text-[9px]">
            Stride / pooling multiplies jump j
          </text>
        </svg>
      );

    case 'global-average-pooling':
      return (
        <svg viewBox="0 0 740 300" className="w-full h-full">
          <defs>
            <marker id="arrow-gap-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0d9488" />
            </marker>
            <marker id="arrow-gap-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
          </defs>

          <text x="370" y="22" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Global Average Pooling (GAP): Spatial Averaging Replaces Heavy FC Layers
          </text>

          {/* Left Panel: Channel-wise Spatial Averaging + LaTeX Formula */}
          <rect x="16" y="38" width="432" height="248" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" />
          <text x="232" y="57" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">
            1. Spatial Averaging Per Channel: (N, C, H, W) → (N, C, 1, 1)
          </text>

          {/* Column Subheaders */}
          <text x="70" y="75" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-semibold">
            Maps (C × H × W)
          </text>
          <text x="212" y="75" textAnchor="middle" className="fill-teal-800 text-[9.5px] font-semibold">
            GAP (1 × 1 × C)
          </text>
          <text x="383" y="75" textAnchor="middle" className="fill-emerald-900 text-[9.5px] font-semibold">
            Class Logits
          </text>

          {/* Channel Rows (F1, F2, FC) -> z1, z2, zC */}
          {[
            {
              sub: '1',
              yTop: 83,
              cellFills: ['#dbeafe', '#93c5fd', '#bfdbfe', '#60a5fa', '#2563eb', '#93c5fd', '#dbeafe', '#bfdbfe', '#3b82f6'],
              stroke: '#2563eb',
              zVal: '3.0',
            },
            {
              sub: '2',
              yTop: 122,
              cellFills: ['#ccfbf1', '#99f6e4', '#f0fdfa', '#5eead4', '#0d9488', '#99f6e4', '#ccfbf1', '#5eead4', '#14b8a6'],
              stroke: '#0d9488',
              zVal: '1.4',
            },
            {
              sub: 'C',
              yTop: 172,
              cellFills: ['#d1fae5', '#6ee7b7', '#a7f3d0', '#34d399', '#059669', '#6ee7b7', '#ecfdf5', '#a7f3d0', '#10b981'],
              stroke: '#059669',
              zVal: '4.2',
            },
          ].map((ch, idx) => (
            <g key={`gap-ch-${ch.sub}`}>
              {/* Channel Label F_c */}
              <text
                x="46"
                y={ch.yTop + 19}
                textAnchor="end"
                fontFamily="Georgia, 'Times New Roman', serif"
                className="fill-slate-800 text-[11px] font-semibold"
              >
                <tspan fontStyle="italic">F</tspan>
                <tspan dy="2.5" fontSize="7.5" fontStyle={ch.sub === 'C' ? 'italic' : 'normal'}>
                  {ch.sub}
                </tspan>
              </text>

              {/* 3x3 Spatial Feature Map Grid */}
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => (
                  <rect
                    key={`cell-${idx}-${r}-${c}`}
                    x={54 + c * 11}
                    y={ch.yTop + r * 11}
                    width="10"
                    height="10"
                    rx="1.5"
                    fill={ch.cellFills[r * 3 + c]}
                    stroke={ch.stroke}
                    strokeWidth="0.7"
                  />
                ))
              )}

              {/* Averaging Arrow */}
              <line
                x1="93"
                y1={ch.yTop + 16}
                x2="180"
                y2={ch.yTop + 16}
                stroke="#0d9488"
                strokeWidth="1.5"
                markerEnd="url(#arrow-gap-teal)"
              />
              <text x="136" y={ch.yTop + 11} textAnchor="middle" className="fill-teal-800 text-[8.5px] font-mono">
                mean(H,W)
              </text>

              {/* Pooled Scalar Descriptor z_c */}
              <rect
                x="188"
                y={ch.yTop + 3}
                width="48"
                height="26"
                rx="4"
                fill="#ccfbf1"
                stroke="#0d9488"
                strokeWidth="1.2"
              />
              <text
                x="212"
                y={ch.yTop + 19}
                textAnchor="middle"
                fontFamily="Georgia, 'Times New Roman', serif"
                className="fill-teal-950 text-[10.5px]"
              >
                <tspan fontStyle="italic">z</tspan>
                <tspan dy="2" fontSize="7" fontStyle={ch.sub === 'C' ? 'italic' : 'normal'}>
                  {ch.sub}
                </tspan>
                <tspan dy="-2" className="font-mono text-[9.5px]">
                  ={ch.zVal}
                </tspan>
              </text>
            </g>
          ))}

          {/* Ellipsis between F2 and FC */}
          <text x="70" y="166" textAnchor="middle" className="fill-slate-500 text-[12px] font-bold">
            ⋮
          </text>
          <text x="212" y="166" textAnchor="middle" className="fill-teal-700 text-[12px] font-bold">
            ⋮
          </text>

          {/* Linear(C, K) Projection to Class Logits */}
          <line x1="242" y1="143" x2="324" y2="143" stroke="#475569" strokeWidth="1.7" markerEnd="url(#arrow-gap-slate)" />
          <text x="283" y="133" textAnchor="middle" className="fill-slate-700 text-[9px] font-mono font-semibold">
            Linear(C, K)
          </text>

          <rect x="332" y="90" width="102" height="106" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="1.3" />
          {[
            { cls: 'Class 1', w: 58, score: '0.82', active: true },
            { cls: 'Class 2', w: 22, score: '0.11', active: false },
            { cls: 'Class K', w: 14, score: '0.07', active: false },
          ].map((row, i) => (
            <g key={row.cls}>
              <text x="340" y={109 + i * 24} className="fill-slate-700 text-[8.5px] font-mono">
                {row.cls}
              </text>
              <rect
                x="340"
                y={112 + i * 24}
                width={row.w}
                height="6"
                rx="2"
                fill={row.active ? '#059669' : '#94a3b8'}
              />
              <text x="427" y={117 + i * 24} textAnchor="end" className="fill-slate-700 text-[8.5px] font-mono">
                {row.score}
              </text>
            </g>
          ))}
          <text x="383" y="185" textAnchor="middle" className="fill-emerald-900 text-[8.5px] font-semibold">
            Direct channel weights (CAM)
          </text>

          {/* Bottom LaTeX-Style Formula Card */}
          <rect x="28" y="214" width="408" height="62" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <text x="92" y="248" textAnchor="end" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[12.5px]">
            <tspan fontStyle="italic">z</tspan>
            <tspan dy="2.5" fontSize="8" fontStyle="italic">c</tspan>
            <tspan dy="-2.5"> =</tspan>
          </text>

          {/* Stacked Fraction 1 / (H · W) */}
          <text x="112" y="238" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[10.5px]">
            1
          </text>
          <line x1="97" y1="243" x2="127" y2="243" stroke="#0f172a" strokeWidth="1" />
          <text x="112" y="255" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[10.5px]">
            <tspan fontStyle="italic">H</tspan>·<tspan fontStyle="italic">W</tspan>
          </text>

          {/* Double Summation */}
          <text x="146" y="227" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-700 text-[8px]">
            <tspan fontStyle="italic">H</tspan>
          </text>
          <text x="146" y="249" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[17px]">
            Σ
          </text>
          <text x="146" y="262" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-700 text-[7.5px]">
            <tspan fontStyle="italic">i</tspan>=1
          </text>

          <text x="172" y="227" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-700 text-[8px]">
            <tspan fontStyle="italic">W</tspan>
          </text>
          <text x="172" y="249" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[17px]">
            Σ
          </text>
          <text x="172" y="262" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-700 text-[7.5px]">
            <tspan fontStyle="italic">j</tspan>=1
          </text>

          <text x="187" y="248" textAnchor="start" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[12px]">
            <tspan fontStyle="italic">F</tspan>
            <tspan dy="2.5" fontSize="8" fontStyle="italic">c</tspan>
            <tspan dy="-2.5">(<tspan fontStyle="italic">i</tspan>, <tspan fontStyle="italic">j</tspan>)</tspan>
          </text>

          <line x1="254" y1="224" x2="254" y2="266" stroke="#e2e8f0" strokeWidth="1" />
          <text x="268" y="241" className="fill-teal-900 text-[9.5px] font-mono font-semibold">
            0 learnable GAP weights
          </text>
          <text x="268" y="257" className="fill-slate-600 text-[9px]">
            Translation-robust spatial mean
          </text>

          {/* Right Panel: Parameter Reduction Comparison (VGG-16) */}
          <rect x="460" y="38" width="264" height="248" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.3" />
          <text x="592" y="57" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">
            2. Parameter Reduction (VGG-16 Head)
          </text>

          {/* Flatten + FC Card */}
          <rect x="472" y="68" width="240" height="82" rx="6" fill="#fffbeb" stroke="#fcd34d" strokeWidth="1" />
          <text x="482" y="85" className="fill-amber-950 text-[10.5px] font-semibold">
            Traditional: Flatten → FC(4096)
          </text>
          <text x="482" y="100" className="fill-slate-700 text-[9.5px] font-mono">
            7×7×512 = 25,088 → 4,096
          </text>
          <rect x="482" y="109" width="218" height="14" rx="3" fill="#d97706" opacity="0.88" />
          <text x="482" y="139" className="fill-amber-900 text-[9.5px] font-semibold">
            102.7M parameters · High overfitting risk
          </text>

          {/* GAP + Linear Card */}
          <rect x="472" y="158" width="240" height="80" rx="6" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="1" />
          <text x="482" y="175" className="fill-teal-950 text-[10.5px] font-semibold">
            Modern: GAP → Linear(512, 1000)
          </text>
          <text x="482" y="190" className="fill-slate-700 text-[9.5px] font-mono">
            512-D descriptor → 1,000 classes
          </text>
          <rect x="482" y="199" width="218" height="14" rx="3" fill="#e2e8f0" />
          <rect x="482" y="199" width="4" height="14" rx="1.5" fill="#0d9488" />
          <text x="492" y="210" className="fill-teal-900 text-[9.5px] font-mono font-bold">
            513K (99.5% fewer)
          </text>
          <text x="482" y="229" className="fill-teal-900 text-[9.5px] font-semibold">
            Only linear classifier weights trained
          </text>

          {/* Resolution-Agnostic Strip */}
          <rect x="472" y="246" width="240" height="30" rx="5" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
          <text x="592" y="265" textAnchor="middle" className="fill-blue-950 text-[9.5px] font-medium">
            Resolution-agnostic: any H×W → 1×1×C
          </text>
        </svg>
      );

    case 'transfer-learning-flow':
      return (
        <svg viewBox="0 0 740 300" className="w-full h-full">
          <defs>
            <marker id="arrow-tl-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
            <marker id="arrow-tl-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#2563eb" />
            </marker>
            <marker id="arrow-tl-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#059669" />
            </marker>
          </defs>

          <text x="370" y="21" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Transfer Learning: Reusing Pretrained Backbones via Freezing &amp; Fine-Tuning
          </text>

          {/* Column Headers */}
          <text x="72" y="40" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-semibold">
            Regime
          </text>
          <text x="192" y="40" textAnchor="middle" className="fill-blue-900 text-[9.5px] font-semibold">
            Conv1–2 (Low-Level)
          </text>
          <text x="331" y="40" textAnchor="middle" className="fill-blue-900 text-[9.5px] font-semibold">
            Conv3 (Mid-Level)
          </text>
          <text x="475" y="40" textAnchor="middle" className="fill-teal-900 text-[9.5px] font-semibold">
            Conv4–5 (High-Level)
          </text>
          <text x="637" y="40" textAnchor="middle" className="fill-emerald-900 text-[9.5px] font-semibold">
            Classifier Head
          </text>

          {/* Row 1: Source Pretraining on ImageNet */}
          <rect x="16" y="48" width="708" height="66" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="26" y="75" className="fill-slate-900 text-[10px] font-bold">
            Source Pretrain
          </text>
          <text x="26" y="90" className="fill-slate-600 text-[9px] font-mono">
            1.2M ImageNet
          </text>
          <text x="26" y="103" className="fill-slate-500 text-[8.5px]">
            1,000 classes
          </text>

          <rect x="130" y="57" width="124" height="48" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.2" />
          <text x="192" y="77" textAnchor="middle" className="fill-blue-950 text-[10px] font-semibold">
            Edges &amp; Colors
          </text>
          <text x="192" y="93" textAnchor="middle" className="fill-blue-800 text-[8.5px]">
            Universal Gabor filters
          </text>

          <line x1="254" y1="81" x2="268" y2="81" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-tl-slate)" />

          <rect x="270" y="57" width="122" height="48" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.2" />
          <text x="331" y="77" textAnchor="middle" className="fill-blue-950 text-[10px] font-semibold">
            Textures &amp; Motifs
          </text>
          <text x="331" y="93" textAnchor="middle" className="fill-blue-800 text-[8.5px]">
            Shared visual patterns
          </text>

          <line x1="392" y1="81" x2="406" y2="81" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-tl-slate)" />

          <rect x="408" y="57" width="134" height="48" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.2" />
          <text x="475" y="77" textAnchor="middle" className="fill-blue-950 text-[10px] font-semibold">
            Object Parts
          </text>
          <text x="475" y="93" textAnchor="middle" className="fill-blue-800 text-[8.5px]">
            512-D GAP embedding
          </text>

          <line x1="542" y1="81" x2="560" y2="81" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-tl-slate)" />

          <rect x="562" y="57" width="150" height="48" rx="6" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 2" />
          <text x="637" y="77" textAnchor="middle" className="fill-slate-800 text-[10px] font-mono font-semibold">
            Linear(512, 1000)
          </text>
          <text x="637" y="93" textAnchor="middle" className="fill-amber-800 text-[8.5px] font-semibold">
            Discarded at transfer
          </text>

          {/* Weight Transfer Connectors */}
          {[192, 331, 475].map((cx) => (
            <line
              key={`xfer-${cx}`}
              x1={cx}
              y1="108"
              x2={cx}
              y2="136"
              stroke="#2563eb"
              strokeWidth="1.4"
              strokeDasharray="3 2"
              markerEnd="url(#arrow-tl-blue)"
            />
          ))}
          <text x="261.5" y="129" textAnchor="middle" className="fill-blue-800 text-[9px] font-semibold">
            Copy pretrained <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">θ</tspan>
          </text>

          <line x1="637" y1="108" x2="637" y2="136" stroke="#059669" strokeWidth="1.4" strokeDasharray="3 2" markerEnd="url(#arrow-tl-emerald)" />
          <text x="644" y="129" textAnchor="start" className="fill-emerald-800 text-[9px] font-semibold">
            New head
          </text>

          {/* Row 2: Strategy 1 — Frozen Feature Extractor */}
          <rect x="16" y="138" width="708" height="68" rx="8" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.3" />
          <text x="26" y="162" className="fill-blue-950 text-[10px] font-bold">
            1. Frozen Extractor
          </text>
          <text x="26" y="177" className="fill-slate-700 text-[8.5px]">
            Small target dataset
          </text>
          <text x="26" y="191" className="fill-blue-800 text-[8px] font-mono">
            requires_grad=False
          </text>

          {[
            { x: 130, w: 124, title: 'Conv1–2 Frozen' },
            { x: 270, w: 122, title: 'Conv3 Frozen' },
            { x: 408, w: 134, title: 'Conv4–5 Frozen' },
          ].map((blk) => (
            <g key={`s1-${blk.title}`}>
              <rect x={blk.x} y="148" width={blk.w} height="48" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.2" />
              {/* Lock Glyph */}
              <rect x={blk.x + 7} y="160" width="8" height="6" rx="1" fill="#1d4ed8" />
              <path d={`M ${blk.x + 8.5} 160 v -2.5 a 2.5 2.5 0 0 1 5 0 v 2.5`} fill="none" stroke="#1d4ed8" strokeWidth="1.2" />
              <text x={blk.x + blk.w / 2 + 5} y="167" textAnchor="middle" className="fill-blue-950 text-[9.5px] font-semibold">
                {blk.title}
              </text>
              <text x={blk.x + blk.w / 2} y="184" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-blue-800 text-[9.5px]">
                <tspan fontStyle="italic">η</tspan> = 0 (locked)
              </text>
            </g>
          ))}
          <line x1="254" y1="172" x2="268" y2="172" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-tl-slate)" />
          <line x1="392" y1="172" x2="406" y2="172" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-tl-slate)" />
          <line x1="542" y1="172" x2="560" y2="172" stroke="#059669" strokeWidth="1.6" markerEnd="url(#arrow-tl-emerald)" />

          <rect x="562" y="148" width="150" height="48" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="1.6" />
          <text x="637" y="167" textAnchor="middle" className="fill-emerald-950 text-[10px] font-mono font-bold">
            Linear(512, <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">K</tspan><tspan dy="2" fontSize="7" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">target</tspan><tspan dy="-2">)</tspan>
          </text>
          <text x="637" y="184" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-emerald-900 text-[9.5px] font-semibold">
            Train head · <tspan fontStyle="italic">η</tspan> = 10<tspan dy="-3" fontSize="7">−3</tspan>
          </text>

          {/* Row 3: Strategy 2 — Differential Fine-Tuning */}
          <rect x="16" y="216" width="708" height="68" rx="8" fill="#f0fdfa" stroke="#5eead4" strokeWidth="1.3" />
          <text x="26" y="240" className="fill-teal-950 text-[10px] font-bold">
            2. Fine-Tuning
          </text>
          <text x="26" y="255" className="fill-slate-700 text-[8.5px]">
            Domain shift / mid data
          </text>
          <text x="26" y="269" className="fill-teal-800 text-[8px] font-mono">
            Differential LR (10×)
          </text>

          {[
            { x: 130, w: 124, title: 'Conv1–2 Frozen' },
            { x: 270, w: 122, title: 'Conv3 Frozen' },
          ].map((blk) => (
            <g key={`s2-${blk.title}`}>
              <rect x={blk.x} y="226" width={blk.w} height="48" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.2" />
              <rect x={blk.x + 7} y="238" width="8" height="6" rx="1" fill="#1d4ed8" />
              <path d={`M ${blk.x + 8.5} 238 v -2.5 a 2.5 2.5 0 0 1 5 0 v 2.5`} fill="none" stroke="#1d4ed8" strokeWidth="1.2" />
              <text x={blk.x + blk.w / 2 + 5} y="245" textAnchor="middle" className="fill-blue-950 text-[9.5px] font-semibold">
                {blk.title}
              </text>
              <text x={blk.x + blk.w / 2} y="262" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-blue-800 text-[9.5px]">
                <tspan fontStyle="italic">η</tspan> = 0 (locked)
              </text>
            </g>
          ))}
          <line x1="254" y1="250" x2="268" y2="250" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-tl-slate)" />
          <line x1="392" y1="250" x2="406" y2="250" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-tl-slate)" />

          <rect x="408" y="226" width="134" height="48" rx="6" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.6" />
          <text x="475" y="245" textAnchor="middle" className="fill-teal-950 text-[9.5px] font-bold">
            Conv4–5 Fine-Tuned
          </text>
          <text x="475" y="262" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-teal-900 text-[9.5px] font-semibold">
            <tspan fontStyle="italic">η</tspan><tspan dy="2" fontSize="7">deep</tspan><tspan dy="-2"> = </tspan><tspan fontStyle="italic">η</tspan>/10 = 10<tspan dy="-3" fontSize="7">−4</tspan>
          </text>

          <line x1="542" y1="250" x2="560" y2="250" stroke="#059669" strokeWidth="1.6" markerEnd="url(#arrow-tl-emerald)" />

          <rect x="562" y="226" width="150" height="48" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="1.6" />
          <text x="637" y="245" textAnchor="middle" className="fill-emerald-950 text-[10px] font-mono font-bold">
            Linear(512, <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">K</tspan><tspan dy="2" fontSize="7" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">target</tspan><tspan dy="-2">)</tspan>
          </text>
          <text x="637" y="262" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-emerald-900 text-[9.5px] font-semibold">
            Train head · <tspan fontStyle="italic">η</tspan> = 10<tspan dy="-3" fontSize="7">−3</tspan>
          </text>
        </svg>
      );

    case 'data-augmentation-grid':
      return (
        <svg viewBox="0 0 740 300" className="w-full h-full">
          <defs>
            <marker id="arrow-aug-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#2563eb" />
            </marker>
            <clipPath id="clip-aug-orig">
              <rect x="-34" y="-34" width="68" height="68" rx="6" />
            </clipPath>
            <clipPath id="clip-aug-flip">
              <rect x="-34" y="-34" width="68" height="68" rx="6" />
            </clipPath>
            <clipPath id="clip-aug-crop">
              <rect x="-34" y="-34" width="68" height="68" rx="6" />
            </clipPath>
            <clipPath id="clip-aug-rot">
              <rect x="-34" y="-34" width="68" height="68" rx="6" />
            </clipPath>
            <clipPath id="clip-aug-mix">
              <rect x="-34" y="-34" width="68" height="68" rx="6" />
            </clipPath>
          </defs>

          <text x="370" y="21" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Data Augmentation: Stochastic Label-Preserving Training Transformations
          </text>

          {/* Left Source Input Card */}
          <rect x="16" y="38" width="124" height="164" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" />
          <text x="78" y="56" textAnchor="middle" className="fill-slate-900 text-[10px] font-bold">
            Input Sample
          </text>
          <text x="78" y="69" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-600 text-[9.5px]">
            (<tspan fontStyle="italic">x</tspan>, <tspan fontStyle="italic">y</tspan>)
          </text>

          <g transform="translate(78, 118)">
            <g clipPath="url(#clip-aug-orig)">
              <rect x="-34" y="-34" width="68" height="68" fill="#dbeafe" />
              <circle cx="15" cy="-15" r="8" fill="#d97706" />
              <polygon points="-32,34 -6,-12 18,34" fill="#0d9488" />
              <polygon points="-4,34 16,2 36,34" fill="#0f766e" />
            </g>
            <rect x="-34" y="-34" width="68" height="68" rx="6" fill="none" stroke="#2563eb" strokeWidth="1.4" />
          </g>
          <text x="78" y="172" textAnchor="middle" className="fill-slate-800 text-[9.5px] font-semibold">
            Original view
          </text>
          <text x="78" y="188" textAnchor="middle" className="fill-slate-500 text-[8.5px]">
            Sampled per batch
          </text>

          {/* Branching Arrows from Input to 4 Transforms */}
          <path d="M 140 118 L 158 118" fill="none" stroke="#2563eb" strokeWidth="1.5" />
          <line x1="158" y1="62" x2="158" y2="174" stroke="#2563eb" strokeWidth="1.4" />
          {[62, 99, 137, 174].map((by) => (
            <line key={`br-${by}`} x1="158" y1={by} x2="174" y2={by} stroke="#2563eb" strokeWidth="1.4" markerEnd="url(#arrow-aug-blue)" />
          ))}

          {/* Card 1: Horizontal Flip */}
          <g>
            <rect x="176" y="38" width="128" height="164" rx="8" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.2" />
            <text x="240" y="56" textAnchor="middle" className="fill-blue-950 text-[9.5px] font-bold">
              1. Horizontal Flip
            </text>
            <text x="240" y="69" textAnchor="middle" className="fill-blue-800 text-[8.5px] font-mono">
              p = 0.5 mirror
            </text>
            <g transform="translate(240, 118)">
              <g clipPath="url(#clip-aug-flip)" transform="scale(-1, 1)">
                <rect x="-34" y="-34" width="68" height="68" fill="#dbeafe" />
                <circle cx="15" cy="-15" r="8" fill="#d97706" />
                <polygon points="-32,34 -6,-12 18,34" fill="#0d9488" />
                <polygon points="-4,34 16,2 36,34" fill="#0f766e" />
              </g>
              <rect x="-34" y="-34" width="68" height="68" rx="6" fill="none" stroke="#2563eb" strokeWidth="1.4" />
            </g>
            <text x="240" y="172" textAnchor="middle" className="fill-blue-950 text-[9px] font-semibold">
              Label y preserved
            </text>
            <text x="240" y="188" textAnchor="middle" className="fill-slate-600 text-[8.5px]">
              Mirror invariance
            </text>
          </g>

          {/* Card 2: Random Crop & Scale */}
          <g>
            <rect x="316" y="38" width="128" height="164" rx="8" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.2" />
            <text x="380" y="56" textAnchor="middle" className="fill-blue-950 text-[9.5px] font-bold">
              2. Random Crop
            </text>
            <text x="380" y="69" textAnchor="middle" className="fill-blue-800 text-[8.5px] font-mono">
              Scale 0.8×–1.0×
            </text>
            <g transform="translate(380, 118)">
              <g clipPath="url(#clip-aug-crop)">
                <g transform="translate(-8, 6) scale(1.38)">
                  <rect x="-34" y="-34" width="68" height="68" fill="#dbeafe" />
                  <circle cx="15" cy="-15" r="8" fill="#d97706" />
                  <polygon points="-32,34 -6,-12 18,34" fill="#0d9488" />
                  <polygon points="-4,34 16,2 36,34" fill="#0f766e" />
                </g>
                <rect x="-26" y="-26" width="52" height="52" fill="none" stroke="#1d4ed8" strokeWidth="1.1" strokeDasharray="3 2" />
              </g>
              <rect x="-34" y="-34" width="68" height="68" rx="6" fill="none" stroke="#2563eb" strokeWidth="1.4" />
            </g>
            <text x="380" y="172" textAnchor="middle" className="fill-blue-950 text-[9px] font-semibold">
              Label y preserved
            </text>
            <text x="380" y="188" textAnchor="middle" className="fill-slate-600 text-[8.5px]">
              Scale &amp; shift invariance
            </text>
          </g>

          {/* Card 3: Color Jitter + Rotation */}
          <g>
            <rect x="456" y="38" width="128" height="164" rx="8" fill="#f0fdfa" stroke="#5eead4" strokeWidth="1.2" />
            <text x="520" y="56" textAnchor="middle" className="fill-teal-950 text-[9.5px] font-bold">
              3. Jitter &amp; Rot (±12°)
            </text>
            <text x="520" y="69" textAnchor="middle" className="fill-teal-800 text-[8.5px] font-mono">
              Hue, contrast, angle
            </text>
            <g transform="translate(520, 118)">
              <g clipPath="url(#clip-aug-rot)">
                <rect x="-34" y="-34" width="68" height="68" fill="#fef3c7" />
                <g transform="rotate(12)">
                  <circle cx="15" cy="-15" r="8" fill="#ea580c" />
                  <polygon points="-32,34 -6,-12 18,34" fill="#0284c7" />
                  <polygon points="-4,34 16,2 36,34" fill="#0369a1" />
                </g>
              </g>
              <rect x="-34" y="-34" width="68" height="68" rx="6" fill="none" stroke="#0d9488" strokeWidth="1.4" />
            </g>
            <text x="520" y="172" textAnchor="middle" className="fill-teal-950 text-[9px] font-semibold">
              Label y preserved
            </text>
            <text x="520" y="188" textAnchor="middle" className="fill-slate-600 text-[8.5px]">
              Lighting &amp; pose invariance
            </text>
          </g>

          {/* Card 4: CutMix Composite Policy */}
          <g>
            <rect x="596" y="38" width="128" height="164" rx="8" fill="#ecfdf5" stroke="#6ee7b7" strokeWidth="1.2" />
            <text x="660" y="56" textAnchor="middle" className="fill-emerald-950 text-[9.5px] font-bold">
              4. CutMix Policy
            </text>
            <text x="660" y="69" textAnchor="middle" className="fill-emerald-800 text-[8.5px] font-mono">
              Patch + target mix
            </text>
            <g transform="translate(660, 118)">
              <g clipPath="url(#clip-aug-mix)">
                <rect x="-34" y="-34" width="68" height="68" fill="#dbeafe" />
                <circle cx="15" cy="-15" r="8" fill="#d97706" />
                <polygon points="-32,34 -6,-12 18,34" fill="#0d9488" />
                <polygon points="-4,34 16,2 36,34" fill="#0f766e" />
                {/* CutMix Inserted Patch from Image B */}
                <rect x="-26" y="-26" width="34" height="32" fill="#d1fae5" stroke="#059669" strokeWidth="1.2" strokeDasharray="3 2" />
                <circle cx="-9" cy="-10" r="8" fill="#059669" />
              </g>
              <rect x="-34" y="-34" width="68" height="68" rx="6" fill="none" stroke="#059669" strokeWidth="1.4" />
            </g>
            <text x="660" y="172" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-emerald-950 text-[9.5px] font-semibold">
              0.7<tspan fontStyle="italic">y</tspan><tspan dy="2" fontSize="6.5">A</tspan><tspan dy="-2"> + 0.3</tspan><tspan fontStyle="italic">y</tspan><tspan dy="2" fontSize="6.5">B</tspan>
            </text>
            <text x="660" y="188" textAnchor="middle" className="fill-slate-600 text-[8.5px]">
              Smooths boundaries
            </text>
          </g>

          {/* Bottom Left Card: Domain-Safe Label Preservation Rules */}
          <rect x="16" y="214" width="388" height="72" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="28" y="233" className="fill-slate-900 text-[10px] font-bold">
            Domain-Safe Rule: Augmentations Must Preserve Labels
          </text>
          <text x="28" y="253" className="fill-teal-900 text-[9px] font-semibold">
            ✓ Safe: Horizontal flip on cars / cats
          </text>
          <text x="28" y="271" className="fill-teal-900 text-[9px]">
            ✓ Safe: Small ±10° tilt on digits (0–9)
          </text>

          <line x1="214" y1="242" x2="214" y2="277" stroke="#e2e8f0" strokeWidth="1" />

          <text x="225" y="253" className="fill-amber-900 text-[9px] font-semibold">
            ✗ Unsafe: 180° flip turns &quot;6&quot; → &quot;9&quot;
          </text>
          <text x="225" y="271" className="fill-amber-900 text-[9px]">
            ✗ Unsafe: L/R flip on medical X-rays
          </text>

          {/* Bottom Right Card: Training vs Validation Pipeline */}
          <rect x="418" y="214" width="306" height="72" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="430" y="233" className="fill-slate-900 text-[10px] font-bold">
            Training vs. Validation Pipeline Split
          </text>
          <text x="430" y="253" className="fill-blue-900 text-[9px] font-semibold">
            Training: Stochastic flips, crops, RandAugment, CutMix
          </text>
          <text x="430" y="271" className="fill-slate-700 text-[9px]">
            Validation / Test: Deterministic Resize → Center-Crop only
          </text>
        </svg>
      );

    case 'lenet5-architecture':
      return (
        <svg viewBox="0 0 740 300" className="w-full h-full">
          <defs>
            <marker id="arrow-ln-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
          </defs>

          <text x="370" y="21" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            LeNet-5 (LeCun et al., 1998): Handwritten Digit Recognition Blueprint
          </text>

          {/* Outer Pipeline Frame */}
          <rect x="16" y="34" width="708" height="162" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />

          {/* 1. Input 32x32x1 with handwritten "5" */}
          <text x="54" y="53" textAnchor="middle" className="fill-slate-900 text-[10px] font-bold">
            Input
          </text>
          <rect x="22" y="86" width="64" height="64" rx="4" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.5" />
          <path
            d="M 65 98 L 44 98 L 43 114 C 55 111 66 117 65 129 C 64 139 51 142 41 136"
            fill="none"
            stroke="#1e293b"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="54" y="180" textAnchor="middle" className="fill-slate-800 text-[9.5px] font-mono font-semibold">
            32×32×1
          </text>

          {/* Arrow 1: Conv 5x5 */}
          <line x1="88" y1="118" x2="123" y2="118" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-ln-slate)" />
          <text x="105" y="110" textAnchor="middle" className="fill-blue-900 text-[8.5px] font-mono font-semibold">
            5×5
          </text>
          <text x="105" y="131" textAnchor="middle" className="fill-slate-600 text-[8px]">
            6 filters
          </text>

          {/* 2. C1: 28x28x6 (3 staggered blue feature sheets) */}
          <text x="156" y="53" textAnchor="middle" className="fill-blue-950 text-[10px] font-bold">
            C1 Conv
          </text>
          {[0, 1, 2].map((s) => (
            <rect
              key={`c1-${s}`}
              x={126 + s * 4}
              y={88 + s * 4}
              width="52"
              height="52"
              rx="3"
              fill={s === 2 ? '#dbeafe' : '#eff6ff'}
              stroke="#2563eb"
              strokeWidth="1.3"
            />
          ))}
          <text x="160" y="125" textAnchor="middle" className="fill-blue-900 text-[8.5px] font-mono">
            tanh
          </text>
          <text x="156" y="180" textAnchor="middle" className="fill-blue-900 text-[9.5px] font-mono font-semibold">
            28×28×6
          </text>

          {/* Arrow 2: 2x2 AvgPool */}
          <line x1="188" y1="118" x2="225" y2="118" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-ln-slate)" />
          <text x="206.5" y="110" textAnchor="middle" className="fill-teal-900 text-[8px] font-mono font-semibold">
            2×2 Avg
          </text>
          <text x="206.5" y="131" textAnchor="middle" className="fill-slate-600 text-[8px] font-mono">
            S=2
          </text>

          {/* 3. S2: 14x14x6 (smaller teal sheets) */}
          <text x="249" y="53" textAnchor="middle" className="fill-teal-950 text-[10px] font-bold">
            S2 Pool
          </text>
          {[0, 1, 2].map((s) => (
            <rect
              key={`s2-${s}`}
              x={228 + s * 4}
              y={97 + s * 4}
              width="34"
              height="34"
              rx="3"
              fill={s === 2 ? '#ccfbf1' : '#f0fdfa'}
              stroke="#0d9488"
              strokeWidth="1.3"
            />
          ))}
          <text x="249" y="180" textAnchor="middle" className="fill-teal-900 text-[9.5px] font-mono font-semibold">
            14×14×6
          </text>

          {/* Arrow 3: Conv 5x5 */}
          <line x1="272" y1="118" x2="311" y2="118" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-ln-slate)" />
          <text x="291.5" y="110" textAnchor="middle" className="fill-blue-900 text-[8.5px] font-mono font-semibold">
            5×5
          </text>
          <text x="291.5" y="131" textAnchor="middle" className="fill-slate-600 text-[8px]">
            16 filters
          </text>

          {/* 4. C3: 10x10x16 (4 denser blue sheets) */}
          <text x="334" y="53" textAnchor="middle" className="fill-blue-950 text-[10px] font-bold">
            C3 Conv
          </text>
          {[0, 1, 2, 3].map((s) => (
            <rect
              key={`c3-${s}`}
              x={314 + s * 4}
              y={98 + s * 4}
              width="28"
              height="28"
              rx="2.5"
              fill={s === 3 ? '#bfdbfe' : '#eff6ff'}
              stroke="#2563eb"
              strokeWidth="1.2"
            />
          ))}
          <text x="334" y="180" textAnchor="middle" className="fill-blue-900 text-[9.5px] font-mono font-semibold">
            10×10×16
          </text>

          {/* Arrow 4: 2x2 AvgPool */}
          <line x1="356" y1="118" x2="393" y2="118" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-ln-slate)" />
          <text x="374.5" y="110" textAnchor="middle" className="fill-teal-900 text-[8px] font-mono font-semibold">
            2×2 Avg
          </text>
          <text x="374.5" y="131" textAnchor="middle" className="fill-slate-600 text-[8px] font-mono">
            S=2
          </text>

          {/* 5. S4: 5x5x16 (compact 4-sheet stack) */}
          <text x="411" y="53" textAnchor="middle" className="fill-teal-950 text-[10px] font-bold">
            S4 Pool
          </text>
          {[0, 1, 2, 3].map((s) => (
            <rect
              key={`s4-${s}`}
              x={396 + s * 3.5}
              y={103 + s * 3.5}
              width="20"
              height="20"
              rx="2"
              fill={s === 3 ? '#99f6e4' : '#f0fdfa'}
              stroke="#0d9488"
              strokeWidth="1.2"
            />
          ))}
          <text x="411" y="180" textAnchor="middle" className="fill-teal-900 text-[9.5px] font-mono font-semibold">
            5×5×16
          </text>

          {/* Arrow 5: Flatten 400 -> 120 */}
          <line x1="429" y1="118" x2="467" y2="118" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-ln-slate)" />
          <text x="448" y="110" textAnchor="middle" className="fill-indigo-900 text-[8px] font-semibold">
            5×5 FC
          </text>
          <text x="448" y="131" textAnchor="middle" className="fill-slate-600 text-[7.5px] font-mono">
            400→120
          </text>

          {/* 6. C5 FC (120) */}
          <text x="483" y="53" textAnchor="middle" className="fill-indigo-950 text-[10px] font-bold">
            C5 FC
          </text>
          <rect x="470" y="75" width="26" height="86" rx="5" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.4" />
          {[0, 1, 2, 3, 4].map((d) => (
            <circle key={`c5d-${d}`} cx="483" cy={88 + d * 15} r="3.2" fill="#4f46e5" />
          ))}
          <text x="483" y="180" textAnchor="middle" className="fill-indigo-900 text-[9.5px] font-mono font-semibold">
            120-D
          </text>

          {/* Arrow 6: Dense */}
          <line x1="498" y1="118" x2="531" y2="118" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-ln-slate)" />
          <text x="514.5" y="110" textAnchor="middle" className="fill-indigo-900 text-[8px] font-mono">
            FC
          </text>

          {/* 7. F6 FC (84) */}
          <text x="547" y="53" textAnchor="middle" className="fill-indigo-950 text-[10px] font-bold">
            F6 FC
          </text>
          <rect x="534" y="86" width="26" height="64" rx="5" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.4" />
          {[0, 1, 2, 3].map((d) => (
            <circle key={`f6d-${d}`} cx="547" cy={97 + d * 14} r="3.2" fill="#4f46e5" />
          ))}
          <text x="547" y="180" textAnchor="middle" className="fill-indigo-900 text-[9.5px] font-mono font-semibold">
            84-D
          </text>

          {/* Arrow 7: Output */}
          <line x1="562" y1="118" x2="603" y2="118" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-ln-slate)" />
          <text x="582.5" y="110" textAnchor="middle" className="fill-emerald-900 text-[8px] font-mono">
            RBF /
          </text>
          <text x="582.5" y="131" textAnchor="middle" className="fill-emerald-900 text-[8px] font-mono">
            Softmax
          </text>

          {/* 8. Output (10 digit classes) */}
          <text x="662" y="53" textAnchor="middle" className="fill-emerald-950 text-[10px] font-bold">
            Output (10)
          </text>
          <rect x="606" y="74" width="112" height="88" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
          {[
            { d: 'Digit 0', w: 12, p: '0.01', hit: false },
            { d: 'Digit 5', w: 54, p: '0.96', hit: true },
            { d: 'Digit 9', w: 14, p: '0.02', hit: false },
          ].map((row, i) => (
            <g key={row.d}>
              <text x="613" y={94 + i * 24} className={`${row.hit ? 'fill-emerald-950 font-bold' : 'fill-slate-600'} text-[8.5px] font-mono`}>
                {row.d}
              </text>
              <rect
                x="613"
                y={97 + i * 24}
                width={row.w}
                height="6"
                rx="2"
                fill={row.hit ? '#059669' : '#94a3b8'}
              />
              <text x="711" y={102 + i * 24} textAnchor="end" className={`${row.hit ? 'fill-emerald-950 font-bold' : 'fill-slate-600'} text-[8.5px] font-mono`}>
                {row.p}
              </text>
            </g>
          ))}
          <text x="662" y="180" textAnchor="middle" className="fill-emerald-900 text-[9.5px] font-mono font-semibold">
            10 classes
          </text>

          {/* Bottom Left Card: Historical Context & Template */}
          <rect x="16" y="206" width="346" height="80" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="28" y="226" className="fill-slate-900 text-[10.5px] font-bold">
            1998 Blueprint &amp; Parameter Footprint
          </text>
          <text x="28" y="246" className="fill-slate-700 text-[9.5px]">
            ~60,000 learned weights · Trained end-to-end via backprop
          </text>
          <text x="28" y="266" className="fill-blue-900 text-[9.5px] font-mono font-semibold">
            Template: Conv → Pool → Conv → Pool → Dense
          </text>

          {/* Bottom Right Card: 1998 vs Modern Contrast */}
          <rect x="376" y="206" width="348" height="80" rx="8" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.2" />
          <text x="388" y="226" className="fill-blue-950 text-[10.5px] font-bold">
            1998 LeNet-5 vs. Modern CNNs
          </text>
          <text x="388" y="246" className="fill-slate-700 text-[9.5px]">
            1998 Original: tanh activations · 2×2 AvgPool · Euclidean RBF
          </text>
          <text x="388" y="266" className="fill-teal-900 text-[9.5px] font-semibold">
            Modern Update: ReLU · 2×2 MaxPool · BatchNorm + Softmax
          </text>
        </svg>
      );

    case 'alexnet-architecture':
      return (
        <svg viewBox="0 0 740 300" className="w-full h-full">
          <defs>
            <marker id="arrow-ax-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
          </defs>

          <text x="370" y="21" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            AlexNet (Krizhevsky et al., 2012): 5-Conv + 3-FC ImageNet Breakthrough
          </text>

          {/* Outer Pipeline Frame */}
          <rect x="16" y="34" width="708" height="162" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />

          {/* 1. Input RGB 227x227x3 */}
          <text x="54" y="53" textAnchor="middle" className="fill-slate-900 text-[10px] font-bold">
            Input RGB
          </text>
          {[
            { dx: 0, dy: 0, fill: '#fee2e2', stroke: '#dc2626' },
            { dx: 4, dy: 4, fill: '#dcfce7', stroke: '#16a34a' },
            { dx: 8, dy: 8, fill: '#dbeafe', stroke: '#2563eb' },
          ].map((ch, idx) => (
            <rect
              key={`ax-in-${idx}`}
              x={22 + ch.dx}
              y={86 + ch.dy}
              width="54"
              height="54"
              rx="4"
              fill={ch.fill}
              stroke={ch.stroke}
              strokeWidth="1.2"
            />
          ))}
          <text x="57" y="124" textAnchor="middle" className="fill-blue-950 text-[8.5px] font-mono font-semibold">
            RGB
          </text>
          <text x="54" y="180" textAnchor="middle" className="fill-slate-800 text-[9.5px] font-mono font-semibold">
            227×227×3
          </text>

          {/* Arrow 1: 11x11 S=4 */}
          <line x1="86" y1="118" x2="125" y2="118" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-ax-slate)" />
          <text x="105.5" y="110" textAnchor="middle" className="fill-blue-900 text-[8px] font-mono font-semibold">
            11×11
          </text>
          <text x="105.5" y="131" textAnchor="middle" className="fill-slate-600 text-[7.5px] font-mono">
            S=4, ReLU
          </text>

          {/* 2. Conv1: 55x55x96 */}
          <text x="154.5" y="53" textAnchor="middle" className="fill-blue-950 text-[10px] font-bold">
            Conv1
          </text>
          {[0, 1, 2].map((s) => (
            <rect
              key={`ax-c1-${s}`}
              x={128 + s * 3.5}
              y={91 + s * 3.5}
              width="46"
              height="46"
              rx="3"
              fill={s === 2 ? '#dbeafe' : '#eff6ff'}
              stroke="#2563eb"
              strokeWidth="1.3"
            />
          ))}
          <text x="158" y="124" textAnchor="middle" className="fill-blue-900 text-[8px] font-mono font-semibold">
            96 ch
          </text>
          <text x="154.5" y="180" textAnchor="middle" className="fill-blue-900 text-[9.5px] font-mono font-semibold">
            55×55×96
          </text>

          {/* Arrow 2: Pool + 5x5 */}
          <line x1="183" y1="118" x2="222" y2="118" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-ax-slate)" />
          <text x="202.5" y="110" textAnchor="middle" className="fill-blue-900 text-[8px] font-mono font-semibold">
            5×5
          </text>
          <text x="202.5" y="131" textAnchor="middle" className="fill-slate-600 text-[7.5px]">
            Pool, ReLU
          </text>

          {/* 3. Conv2: 27x27x256 */}
          <text x="248.5" y="53" textAnchor="middle" className="fill-blue-950 text-[10px] font-bold">
            Conv2
          </text>
          {[0, 1, 2].map((s) => (
            <rect
              key={`ax-c2-${s}`}
              x={225 + s * 3.5}
              y={94 + s * 3.5}
              width="40"
              height="40"
              rx="3"
              fill={s === 2 ? '#bfdbfe' : '#eff6ff'}
              stroke="#2563eb"
              strokeWidth="1.3"
            />
          ))}
          <text x="252" y="124" textAnchor="middle" className="fill-blue-950 text-[8px] font-mono font-semibold">
            256 ch
          </text>
          <text x="248.5" y="180" textAnchor="middle" className="fill-blue-900 text-[9.5px] font-mono font-semibold">
            27×27×256
          </text>

          {/* Arrow 3: Pool + 3x3 stack */}
          <line x1="274" y1="118" x2="311" y2="118" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-ax-slate)" />
          <text x="292.5" y="110" textAnchor="middle" className="fill-teal-900 text-[8px] font-mono font-semibold">
            3×3 ×3
          </text>
          <text x="292.5" y="131" textAnchor="middle" className="fill-slate-600 text-[7.5px]">
            Pool, ReLU
          </text>

          {/* 4. Conv3-5: 13x13x256 */}
          <text x="336" y="53" textAnchor="middle" className="fill-teal-950 text-[10px] font-bold">
            Conv3–5
          </text>
          {[0, 1, 2, 3].map((s) => (
            <rect
              key={`ax-c35-${s}`}
              x={314 + s * 3.5}
              y={96 + s * 3.5}
              width="34"
              height="34"
              rx="3"
              fill={s === 3 ? '#ccfbf1' : '#f0fdfa'}
              stroke="#0d9488"
              strokeWidth="1.2"
            />
          ))}
          <text x="341" y="126" textAnchor="middle" className="fill-teal-950 text-[7.5px] font-mono font-semibold">
            3×3
          </text>
          <text x="336" y="180" textAnchor="middle" className="fill-teal-900 text-[9.5px] font-mono font-semibold">
            13×13×256
          </text>

          {/* Arrow 4: MaxPool 3x3 S=2 */}
          <line x1="361" y1="118" x2="394" y2="118" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-ax-slate)" />
          <text x="377.5" y="110" textAnchor="middle" className="fill-cyan-900 text-[8px] font-mono font-semibold">
            3×3 Pool
          </text>
          <text x="377.5" y="131" textAnchor="middle" className="fill-slate-600 text-[8px] font-mono">
            S=2
          </text>

          {/* 5. MaxPool: 6x6x256 */}
          <text x="414.5" y="53" textAnchor="middle" className="fill-cyan-950 text-[10px] font-bold">
            MaxPool
          </text>
          {[0, 1, 2, 3].map((s) => (
            <rect
              key={`ax-mp-${s}`}
              x={397 + s * 3}
              y={100 + s * 3}
              width="26"
              height="26"
              rx="2.5"
              fill={s === 3 ? '#cffafe' : '#ecfeff'}
              stroke="#0891b2"
              strokeWidth="1.2"
            />
          ))}
          <text x="414.5" y="180" textAnchor="middle" className="fill-cyan-900 text-[9.5px] font-mono font-semibold">
            6×6×256
          </text>

          {/* Arrow 5: Flatten 9216 */}
          <line x1="435" y1="118" x2="473" y2="118" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-ax-slate)" />
          <text x="454" y="110" textAnchor="middle" className="fill-indigo-900 text-[8px] font-semibold">
            Flatten
          </text>
          <text x="454" y="131" textAnchor="middle" className="fill-slate-600 text-[7.5px] font-mono">
            9,216
          </text>

          {/* 6. FC6-7 + Dropout p=0.5 */}
          <text x="507" y="53" textAnchor="middle" className="fill-indigo-950 text-[10px] font-bold">
            FC6–7 (Drop 0.5)
          </text>
          {[
            { x: 476, dropped: [1, 3] },
            { x: 514, dropped: [0, 2] },
          ].map((col, ci) => (
            <g key={`ax-fc-${ci}`}>
              <rect x={col.x} y="76" width="24" height="84" rx="5" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.4" />
              {[0, 1, 2, 3, 4].map((d) => {
                const isOff = col.dropped.includes(d);
                return (
                  <circle
                    key={`ax-fcd-${ci}-${d}`}
                    cx={col.x + 12}
                    cy={89 + d * 14.5}
                    r="3.2"
                    fill={isOff ? '#ffffff' : '#4f46e5'}
                    stroke="#4f46e5"
                    strokeWidth="1"
                    strokeDasharray={isOff ? '1.5 1.5' : undefined}
                  />
                );
              })}
            </g>
          ))}
          <line x1="501" y1="118" x2="512" y2="118" stroke="#4f46e5" strokeWidth="1.3" />
          <text x="507" y="180" textAnchor="middle" className="fill-indigo-900 text-[9.5px] font-mono font-semibold">
            4096 → 4096
          </text>

          {/* Arrow 6: FC8 Softmax */}
          <line x1="541" y1="118" x2="581" y2="118" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-ax-slate)" />
          <text x="561" y="110" textAnchor="middle" className="fill-emerald-900 text-[8px] font-mono font-semibold">
            FC8
          </text>
          <text x="561" y="131" textAnchor="middle" className="fill-emerald-900 text-[8px]">
            Softmax
          </text>

          {/* 7. FC8 Output (1000 ImageNet classes) */}
          <text x="649" y="53" textAnchor="middle" className="fill-emerald-950 text-[10px] font-bold">
            Output (1,000 cls)
          </text>
          <rect x="584" y="74" width="130" height="88" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
          {[
            { cls: 'Leopard', w: 64, p: '0.89', hit: true },
            { cls: 'Jaguar', w: 22, p: '0.07', hit: false },
            { cls: 'Cheetah', w: 12, p: '0.03', hit: false },
          ].map((row, i) => (
            <g key={row.cls}>
              <text x="592" y={93 + i * 24} className={`${row.hit ? 'fill-emerald-950 font-bold' : 'fill-slate-600'} text-[8.5px] font-mono`}>
                {row.cls}
              </text>
              <rect
                x="592"
                y={96 + i * 24}
                width={row.w}
                height="6"
                rx="2"
                fill={row.hit ? '#059669' : '#94a3b8'}
              />
              <text x="706" y={101 + i * 24} textAnchor="end" className={`${row.hit ? 'fill-emerald-950 font-bold' : 'fill-slate-600'} text-[8.5px] font-mono`}>
                {row.p}
              </text>
            </g>
          ))}
          <text x="649" y="180" textAnchor="middle" className="fill-emerald-900 text-[9.5px] font-mono font-semibold">
            1000 classes
          </text>

          {/* Bottom Left Card: ILSVRC 2012 Top-5 Error Breakthrough */}
          <rect x="16" y="206" width="352" height="80" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="28" y="224" className="fill-slate-900 text-[10.5px] font-bold">
            ILSVRC 2012 Watershed: ImageNet Top-5 Error
          </text>
          <text x="28" y="246" className="fill-slate-700 text-[9px] font-mono">
            2011 Shallow
          </text>
          <rect x="116" y="237" width="150" height="11" rx="2.5" fill="#d97706" opacity="0.85" />
          <text x="274" y="246" className="fill-amber-900 text-[9.5px] font-mono font-bold">
            26.2%
          </text>

          <text x="28" y="269" className="fill-emerald-950 text-[9px] font-mono font-semibold">
            2012 AlexNet
          </text>
          <rect x="116" y="260" width="88" height="11" rx="2.5" fill="#059669" />
          <text x="212" y="269" className="fill-emerald-900 text-[9.5px] font-mono font-bold">
            15.3% (−10.9 pts)
          </text>

          {/* Bottom Right Card: Core Innovations & Input Arithmetic */}
          <rect x="382" y="206" width="342" height="80" rx="8" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.2" />
          <text x="394" y="224" className="fill-blue-950 text-[10.5px] font-bold">
            Key Innovations (~60M Learned Parameters)
          </text>
          <text x="394" y="245" className="fill-slate-700 text-[9.5px]">
            ReLU (6× faster vs. tanh) · Multi-GPU split · Dropout (p=0.5)
          </text>
          <text x="394" y="266" className="fill-blue-900 text-[9px] font-mono font-semibold">
            Conv1 arithmetic: ⌊(227 − 11) / 4⌋ + 1 = 55×55×96
          </text>
        </svg>
      );

    case 'vgg16-architecture':
      return (
        <svg viewBox="0 0 740 300" className="w-full h-full">
          <defs>
            <marker id="arrow-vgg-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
          </defs>

          <text x="370" y="21" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            VGG-16 (Simonyan &amp; Zisserman, 2014): Uniform 3×3 Stacks &amp; Channel Doubling
          </text>

          {/* Outer Pipeline Frame */}
          <rect x="16" y="34" width="708" height="162" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />

          {/* Input 224x224x3 */}
          <text x="49" y="51" textAnchor="middle" className="fill-slate-900 text-[9.5px] font-bold">
            Input
          </text>
          <text x="49" y="63" textAnchor="middle" className="fill-slate-500 text-[8px] font-mono">
            RGB
          </text>
          <rect x="22" y="90" width="54" height="58" rx="4" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.4" />
          <text x="49" y="122" textAnchor="middle" className="fill-slate-700 text-[8.5px] font-mono font-semibold">
            Image
          </text>
          <text x="49" y="181" textAnchor="middle" className="fill-slate-800 text-[8.5px] font-mono font-semibold">
            224×224×3
          </text>

          <line x1="78" y1="119" x2="101" y2="119" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-vgg-slate)" />

          {/* Blocks 1-5: Spatial dimensions halve as channel stacks deepen */}
          {[
            { x: 104, w: 48, h: 52, layers: 2, t: 'Block 1', op: '2×Conv3', dim: '112×112×64', fill: '#dbeafe', back: '#eff6ff', stroke: '#2563eb', txt: 'fill-blue-950', dimClr: 'fill-blue-900', nextPool: true },
            { x: 192, w: 44, h: 44, layers: 2, t: 'Block 2', op: '2×Conv3', dim: '56×56×128', fill: '#bfdbfe', back: '#eff6ff', stroke: '#2563eb', txt: 'fill-blue-950', dimClr: 'fill-blue-900', nextPool: true },
            { x: 277, w: 40, h: 36, layers: 3, t: 'Block 3', op: '3×Conv3', dim: '28×28×256', fill: '#ccfbf1', back: '#f0fdfa', stroke: '#0d9488', txt: 'fill-teal-950', dimClr: 'fill-teal-900', nextPool: true },
            { x: 363, w: 36, h: 30, layers: 3, t: 'Block 4', op: '3×Conv3', dim: '14×14×512', fill: '#99f6e4', back: '#f0fdfa', stroke: '#0d9488', txt: 'fill-teal-950', dimClr: 'fill-teal-900', nextPool: true },
            { x: 445, w: 32, h: 24, layers: 3, t: 'Block 5', op: '3×Conv3', dim: '7×7×512', fill: '#cffafe', back: '#ecfeff', stroke: '#0891b2', txt: 'fill-cyan-950', dimClr: 'fill-cyan-900', nextPool: false },
          ].map((b, idx, arr) => {
            const totalOffset = (b.layers - 1) * 4;
            const cx = b.x + (b.w + totalOffset) / 2;
            const yTop = 119 - (b.h + totalOffset) / 2;
            const rightEdge = b.x + b.w + totalOffset;
            const nextLeft = idx < arr.length - 1 ? arr[idx + 1].x : 529;
            const midGap = (rightEdge + nextLeft) / 2;

            return (
              <g key={b.t}>
                <text x={cx} y="51" textAnchor="middle" className={`${b.txt} text-[9.5px] font-bold`}>
                  {b.t}
                </text>
                <text x={cx} y="63" textAnchor="middle" className="fill-slate-600 text-[8px] font-mono">
                  {b.op}
                </text>
                {Array.from({ length: b.layers }).map((_, s) => (
                  <rect
                    key={`${b.t}-s-${s}`}
                    x={b.x + s * 4}
                    y={yTop + s * 4}
                    width={b.w}
                    height={b.h}
                    rx="3"
                    fill={s === b.layers - 1 ? b.fill : b.back}
                    stroke={b.stroke}
                    strokeWidth="1.3"
                  />
                ))}
                <text x={cx} y="181" textAnchor="middle" className={`${b.dimClr} text-[8.5px] font-mono font-semibold`}>
                  {b.dim}
                </text>

                <line
                  x1={rightEdge + 2}
                  y1="119"
                  x2={nextLeft - 3}
                  y2="119"
                  stroke="#475569"
                  strokeWidth="1.4"
                  markerEnd="url(#arrow-vgg-slate)"
                />
                {b.nextPool ? (
                  <>
                    <text x={midGap} y="111" textAnchor="middle" className="fill-slate-700 text-[7.5px] font-semibold">
                      Pool
                    </text>
                    <text x={midGap} y="131" textAnchor="middle" className="fill-slate-500 text-[7.5px] font-mono">
                      2×2
                    </text>
                  </>
                ) : (
                  <>
                    <text x={midGap} y="111" textAnchor="middle" className="fill-indigo-900 text-[7.5px] font-semibold">
                      Flatten
                    </text>
                    <text x={midGap} y="131" textAnchor="middle" className="fill-slate-600 text-[7.5px] font-mono">
                      25,088
                    </text>
                  </>
                )}
              </g>
            );
          })}

          {/* FC Classifier Stage */}
          <text x="622" y="51" textAnchor="middle" className="fill-indigo-950 text-[9.5px] font-bold">
            FC Classifier
          </text>
          <text x="622" y="63" textAnchor="middle" className="fill-indigo-800 text-[8px] font-mono">
            13 Conv + 3 FC
          </text>
          <rect x="529" y="75" width="186" height="88" rx="6" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.4" />
          {[
            { x: 546, h: 66, lbl: 'FC1', dim: '4096', clr: '#4f46e5' },
            { x: 604, h: 56, lbl: 'FC2', dim: '4096', clr: '#6366f1' },
            { x: 662, h: 42, lbl: 'Out', dim: '1000', clr: '#059669' },
          ].map((fc, i) => (
            <g key={fc.lbl}>
              <rect
                x={fc.x}
                y={116 - fc.h / 2}
                width="34"
                height={fc.h}
                rx="4"
                fill="#ffffff"
                stroke={fc.clr}
                strokeWidth="1.3"
              />
              <text x={fc.x + 17} y="113" textAnchor="middle" className="fill-slate-900 text-[8.5px] font-bold">
                {fc.lbl}
              </text>
              <text x={fc.x + 17} y="125" textAnchor="middle" className="fill-slate-700 text-[8px] font-mono">
                {fc.dim}
              </text>
              {i < 2 && (
                <line
                  x1={fc.x + 35}
                  y1="116"
                  x2={fc.x + 56}
                  y2="116"
                  stroke="#475569"
                  strokeWidth="1.2"
                  markerEnd="url(#arrow-vgg-slate)"
                />
              )}
            </g>
          ))}
          <text x="622" y="181" textAnchor="middle" className="fill-indigo-900 text-[8.5px] font-mono font-semibold">
            4096 → 4096 → 1000
          </text>

          {/* Bottom Left Card: 3 x (3x3) vs 1 x (7x7) Factorization */}
          <rect x="16" y="206" width="352" height="80" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="28" y="224" className="fill-slate-900 text-[10.5px] font-bold">
            Same 7×7 Receptive Field, 44.9% Fewer Weights
          </text>
          <text x="28" y="247" fontFamily="Georgia, 'Times New Roman', serif" className="fill-teal-900 text-[11px] font-semibold">
            3 × (3²<tspan fontStyle="italic">C</tspan>²) = 27<tspan fontStyle="italic">C</tspan>²
            <tspan className="fill-slate-600 font-sans text-[9.5px] font-normal">  (3× ReLU nonlinearities)</tspan>
          </text>
          <text x="28" y="269" fontFamily="Georgia, 'Times New Roman', serif" className="fill-amber-900 text-[11px] font-semibold">
            1 × (7²<tspan fontStyle="italic">C</tspan>²) = 49<tspan fontStyle="italic">C</tspan>²
            <tspan className="fill-slate-600 font-sans text-[9.5px] font-normal">  (1× ReLU · heavier compute)</tspan>
          </text>

          {/* Bottom Right Card: 138M Parameter Distribution */}
          <rect x="382" y="206" width="342" height="80" rx="8" fill="#eef2ff" stroke="#a5b4fc" strokeWidth="1.2" />
          <text x="394" y="224" className="fill-indigo-950 text-[10.5px] font-bold">
            138M Parameter Bottleneck (Motivated GAP)
          </text>
          <text x="394" y="246" className="fill-blue-900 text-[9px] font-mono font-semibold">
            13 Conv
          </text>
          <rect x="454" y="237" width="24" height="11" rx="2.5" fill="#2563eb" />
          <text x="486" y="246" className="fill-blue-900 text-[9px] font-mono">
            14.7M (10.7%)
          </text>

          <text x="394" y="269" className="fill-indigo-950 text-[9px] font-mono font-semibold">
            3 FC
          </text>
          <rect x="454" y="260" width="176" height="11" rx="2.5" fill="#4f46e5" />
          <text x="636" y="269" className="fill-indigo-950 text-[9px] font-mono font-bold">
            123.6M (89.3%)
          </text>
        </svg>
      );

    case 'inception-module':
      return (
        <svg viewBox="0 0 740 300" className="w-full h-full">
          <defs>
            <marker id="arrow-inc-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
            <marker id="arrow-inc-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#059669" />
            </marker>
          </defs>

          <text x="370" y="21" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            GoogLeNet Inception (2014): Multi-Scale Parallel Branches &amp; 1×1 Bottlenecks
          </text>

          {/* Left Panel: 4-Branch Parallel Inception Module */}
          <rect x="16" y="34" width="444" height="252" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="238" y="53" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-bold">
            1. Parallel Multi-Scale Inception Block (H = 28, W = 28)
          </text>

          {/* Input Feature Tensor */}
          <rect x="26" y="96" width="60" height="118" rx="6" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.4" />
          <text x="56" y="146" textAnchor="middle" className="fill-slate-900 text-[9.5px] font-bold">
            Prev Layer
          </text>
          <text x="56" y="162" textAnchor="middle" className="fill-slate-700 text-[8.5px] font-mono">
            28×28×192
          </text>

          {/* Orthogonal Distribution Bus */}
          <line x1="86" y1="155" x2="98" y2="155" stroke="#475569" strokeWidth="1.5" />
          <line x1="98" y1="83" x2="98" y2="221" stroke="#475569" strokeWidth="1.5" />

          {/* Branch 1: Direct 1x1 Conv (64 ch) */}
          <line x1="98" y1="83" x2="112" y2="83" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-inc-slate)" />
          <rect x="114" y="65" width="114" height="36" rx="5" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.4" />
          <text x="171" y="81" textAnchor="middle" className="fill-blue-950 text-[9.5px] font-semibold">
            1×1 Conv
          </text>
          <text x="171" y="94" textAnchor="middle" className="fill-blue-800 text-[8px] font-mono">
            64 filters (direct)
          </text>
          <line x1="228" y1="83" x2="366" y2="83" stroke="#2563eb" strokeWidth="1.4" />

          {/* Branch 2: 1x1 (96) -> 3x3 Conv (128) */}
          <line x1="98" y1="129" x2="112" y2="129" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-inc-slate)" />
          <rect x="114" y="111" width="108" height="36" rx="5" fill="#f0fdfa" stroke="#0d9488" strokeWidth="1.3" />
          <text x="168" y="127" textAnchor="middle" className="fill-teal-950 text-[9px] font-semibold">
            1×1 Bottleneck
          </text>
          <text x="168" y="140" textAnchor="middle" className="fill-teal-800 text-[8px] font-mono">
            192 → 96 ch
          </text>
          <line x1="222" y1="129" x2="236" y2="129" stroke="#0d9488" strokeWidth="1.4" markerEnd="url(#arrow-inc-slate)" />
          <rect x="238" y="111" width="114" height="36" rx="5" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.5" />
          <text x="295" y="127" textAnchor="middle" className="fill-teal-950 text-[9.5px] font-semibold">
            3×3 Conv
          </text>
          <text x="295" y="140" textAnchor="middle" className="fill-teal-900 text-[8px] font-mono">
            128 filters (P=1)
          </text>
          <line x1="352" y1="129" x2="366" y2="129" stroke="#0d9488" strokeWidth="1.4" />

          {/* Branch 3: 1x1 (16) -> 5x5 Conv (32) */}
          <line x1="98" y1="175" x2="112" y2="175" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-inc-slate)" />
          <rect x="114" y="157" width="108" height="36" rx="5" fill="#ecfeff" stroke="#0891b2" strokeWidth="1.3" />
          <text x="168" y="173" textAnchor="middle" className="fill-cyan-950 text-[9px] font-semibold">
            1×1 Bottleneck
          </text>
          <text x="168" y="186" textAnchor="middle" className="fill-cyan-800 text-[8px] font-mono">
            192 → 16 ch
          </text>
          <line x1="222" y1="175" x2="236" y2="175" stroke="#0891b2" strokeWidth="1.4" markerEnd="url(#arrow-inc-slate)" />
          <rect x="238" y="157" width="114" height="36" rx="5" fill="#cffafe" stroke="#0891b2" strokeWidth="1.5" />
          <text x="295" y="173" textAnchor="middle" className="fill-cyan-950 text-[9.5px] font-semibold">
            5×5 Conv
          </text>
          <text x="295" y="186" textAnchor="middle" className="fill-cyan-900 text-[8px] font-mono">
            32 filters (P=2)
          </text>
          <line x1="352" y1="175" x2="366" y2="175" stroke="#0891b2" strokeWidth="1.4" />

          {/* Branch 4: 3x3 MaxPool -> 1x1 Conv (32) */}
          <line x1="98" y1="221" x2="112" y2="221" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-inc-slate)" />
          <rect x="114" y="203" width="108" height="36" rx="5" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.3" />
          <text x="168" y="219" textAnchor="middle" className="fill-indigo-950 text-[9px] font-semibold">
            3×3 MaxPool
          </text>
          <text x="168" y="232" textAnchor="middle" className="fill-indigo-800 text-[8px] font-mono">
            S=1, P=1 (192 ch)
          </text>
          <line x1="222" y1="221" x2="236" y2="221" stroke="#4f46e5" strokeWidth="1.4" markerEnd="url(#arrow-inc-slate)" />
          <rect x="238" y="203" width="114" height="36" rx="5" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.5" />
          <text x="295" y="219" textAnchor="middle" className="fill-indigo-950 text-[9.5px] font-semibold">
            1×1 Projection
          </text>
          <text x="295" y="232" textAnchor="middle" className="fill-indigo-900 text-[8px] font-mono">
            32 filters
          </text>
          <line x1="352" y1="221" x2="366" y2="221" stroke="#4f46e5" strokeWidth="1.4" />

          {/* Merge Bus -> Channel Concatenation */}
          <line x1="366" y1="83" x2="366" y2="221" stroke="#059669" strokeWidth="1.5" />
          <line x1="366" y1="152" x2="379" y2="152" stroke="#059669" strokeWidth="1.6" markerEnd="url(#arrow-inc-emerald)" />

          <rect x="382" y="65" width="66" height="174" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="1.6" />
          <text x="415" y="83" textAnchor="middle" className="fill-emerald-950 text-[9.5px] font-bold">
            Concat
          </text>
          {[
            { y: 92, h: 28, fill: '#bfdbfe', lbl: '64' },
            { y: 123, h: 50, fill: '#99f6e4', lbl: '128' },
            { y: 176, h: 18, fill: '#a5f3fc', lbl: '32' },
            { y: 197, h: 18, fill: '#c7d2fe', lbl: '32' },
          ].map((seg, i) => (
            <g key={`cseg-${i}`}>
              <rect x="392" y={seg.y} width="46" height={seg.h} rx="2.5" fill={seg.fill} stroke="#059669" strokeWidth="0.7" />
              <text x="415" y={seg.y + seg.h / 2 + 3} textAnchor="middle" className="fill-slate-900 text-[8px] font-mono font-semibold">
                {seg.lbl}
              </text>
            </g>
          ))}
          <text x="415" y="230" textAnchor="middle" className="fill-emerald-950 text-[8px] font-mono font-bold">
            28×28×256
          </text>

          <text x="238" y="272" textAnchor="middle" className="fill-slate-600 text-[9.5px]">
            All branches keep spatial (28×28) identical and concatenate along the channel axis
          </text>

          {/* Right Panel: 1x1 Bottleneck Cost Comparison + GoogLeNet Efficiency */}
          <rect x="474" y="34" width="250" height="252" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="599" y="53" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-bold">
            2. 1×1 Bottleneck FLOP Savings
          </text>

          {/* Direct 5x5 Card */}
          <rect x="486" y="65" width="226" height="72" rx="6" fill="#fffbeb" stroke="#fcd34d" strokeWidth="1" />
          <text x="496" y="82" className="fill-amber-950 text-[9.5px] font-bold">
            Direct 5×5 Conv (192 → 32 ch)
          </text>
          <text x="496" y="98" className="fill-slate-700 text-[8.5px] font-mono">
            28² × (5² × 192 × 32) = 120.4M MACs
          </text>
          <rect x="496" y="109" width="204" height="14" rx="3" fill="#d97706" opacity="0.86" />

          {/* With 1x1 Bottleneck Card */}
          <rect x="486" y="145" width="226" height="82" rx="6" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="1" />
          <text x="496" y="162" className="fill-teal-950 text-[9.5px] font-bold">
            1×1 Bottleneck (192 → 16 → 32)
          </text>
          <text x="496" y="178" className="fill-slate-700 text-[8.5px] font-mono">
            2.4M + 10.0M = 12.4M MACs
          </text>
          <rect x="496" y="188" width="204" height="14" rx="3" fill="#e2e8f0" />
          <rect x="496" y="188" width="21" height="14" rx="2.5" fill="#0d9488" />
          <text x="524" y="199" className="fill-teal-950 text-[9px] font-mono font-bold">
            9.7× fewer ops
          </text>
          <text x="496" y="218" className="fill-teal-900 text-[8.5px]">
            Compresses channels before 5×5 spatial filter
          </text>

          {/* GoogLeNet Efficiency Card */}
          <rect x="486" y="235" width="226" height="40" rx="6" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
          <text x="599" y="251" textAnchor="middle" className="fill-blue-950 text-[9px] font-semibold">
            GoogLeNet Total: 6.8M params (20× &lt; VGG-16)
          </text>
          <text x="599" y="266" textAnchor="middle" className="fill-slate-600 text-[8.5px]">
            GAP classifier + 2 auxiliary gradient towers
          </text>
        </svg>
      );

    case 'resnet-residual-block':
      return (
        <svg viewBox="0 0 740 300" className="w-full h-full">
          <defs>
            <marker id="arrow-res-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#2563eb" />
            </marker>
            <marker id="arrow-res-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0d9488" />
            </marker>
            <marker id="arrow-res-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706" />
            </marker>
            <marker id="arrow-res-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#059669" />
            </marker>
          </defs>

          <text x="370" y="21" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            ResNet (2015): Residual Learning &amp; Unimpeded Gradient Highway
          </text>

          {/* Left Panel: Residual Block Forward + Backward Highway */}
          <rect x="16" y="34" width="388" height="252" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="210" y="53" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-bold">
            1. Residual Block: Forward Skip &amp; Backward +I Path
          </text>

          {/* Input x */}
          <rect x="78" y="64" width="140" height="26" rx="5" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.3" />
          <text x="148" y="81" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[11px] font-semibold">
            Input <tspan fontStyle="italic">x</tspan>
          </text>

          <line x1="148" y1="90" x2="148" y2="103" stroke="#2563eb" strokeWidth="1.6" markerEnd="url(#arrow-res-blue)" />

          {/* Conv1 */}
          <rect x="68" y="105" width="160" height="32" rx="5" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.4" />
          <text x="148" y="125" textAnchor="middle" className="fill-blue-950 text-[10px] font-semibold">
            3×3 Conv + BN + ReLU
          </text>

          <line x1="148" y1="137" x2="148" y2="149" stroke="#2563eb" strokeWidth="1.6" markerEnd="url(#arrow-res-blue)" />

          {/* Conv2 -> F(x) */}
          <rect x="68" y="151" width="160" height="32" rx="5" fill="#f0fdfa" stroke="#0d9488" strokeWidth="1.4" />
          <text x="148" y="171" textAnchor="middle" className="fill-teal-950 text-[10px] font-semibold">
            3×3 Conv + BN →{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">F</tspan>(
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">x</tspan>)
          </text>

          <line x1="148" y1="183" x2="148" y2="194" stroke="#0d9488" strokeWidth="1.6" markerEnd="url(#arrow-res-teal)" />

          {/* Addition Node (+) */}
          <circle cx="148" cy="208" r="12" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
          <text x="148" y="213" textAnchor="middle" className="fill-amber-950 text-[14px] font-bold">
            +
          </text>

          <line x1="148" y1="220" x2="148" y2="231" stroke="#059669" strokeWidth="1.6" markerEnd="url(#arrow-res-emerald)" />

          {/* Output ReLU(F(x) + x) */}
          <rect x="68" y="233" width="160" height="28" rx="5" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
          <text x="148" y="251" textAnchor="middle" className="fill-emerald-950 text-[10px] font-semibold">
            ReLU(
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">F</tspan>(
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">x</tspan>) +{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">x</tspan>)
          </text>

          {/* Identity Skip Connection (Forward) */}
          <path d="M 218 77 L 266 77 L 266 208 L 163 208" fill="none" stroke="#d97706" strokeWidth="2" markerEnd="url(#arrow-res-amber)" />
          <text x="272" y="138" className="fill-amber-900 text-[9px] font-semibold">
            Identity
          </text>
          <text x="272" y="151" className="fill-amber-800 text-[9px] font-mono">
            Skip (+x)
          </text>

          {/* Backward Gradient Highway (+I) */}
          <line x1="326" y1="247" x2="326" y2="79" stroke="#059669" strokeWidth="1.8" strokeDasharray="4 2.5" markerEnd="url(#arrow-res-emerald)" />
          <text x="333" y="130" className="fill-emerald-950 text-[9px] font-bold">
            Backprop
          </text>
          <text x="333" y="144" className="fill-emerald-800 text-[9px] font-mono font-semibold">
            +I highway
          </text>
          <text x="333" y="158" className="fill-slate-600 text-[8px]">
            Direct to x
          </text>

          <text x="210" y="277" textAnchor="middle" className="fill-slate-600 text-[9px]">
            When identity <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">H</tspan>(<tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">x</tspan>)=<tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">x</tspan> is optimal, pushing <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">W</tspan> → 0 yields <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">F</tspan>(<tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">x</tspan>)=0
          </text>

          {/* Right Panel: Deep Degradation Plot + Chain Rule Equations */}
          <rect x="418" y="34" width="306" height="252" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="571" y="53" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-bold">
            2. Solving Deep Degradation &amp; Gradient Math
          </text>

          {/* Degradation Mini-Chart */}
          <rect x="430" y="64" width="282" height="88" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <text x="440" y="79" className="fill-slate-800 text-[9px] font-semibold">
            Training Error (20 vs. 56 Layers)
          </text>
          <line x1="452" y1="88" x2="452" y2="138" stroke="#94a3b8" strokeWidth="1" />
          <line x1="452" y1="138" x2="610" y2="138" stroke="#94a3b8" strokeWidth="1" />
          <text x="446" y="114" textAnchor="middle" className="fill-slate-500 text-[7.5px]" transform="rotate(-90 446 114)">
            Train Err
          </text>

          <path d="M 456 93 Q 502 102 540 105 T 606 107" fill="none" stroke="#d97706" strokeWidth="1.7" />
          <text x="613" y="109" className="fill-amber-800 text-[8.5px] font-semibold">
            56-Plain (degrades)
          </text>

          <path d="M 456 97 Q 502 110 540 116 T 606 119" fill="none" stroke="#64748b" strokeWidth="1.3" strokeDasharray="3 2" />
          <text x="613" y="122" className="fill-slate-600 text-[8.5px]">
            20-Plain
          </text>

          <path d="M 456 101 Q 502 120 540 128 T 606 132" fill="none" stroke="#059669" strokeWidth="2" />
          <text x="613" y="135" className="fill-emerald-900 text-[8.5px] font-bold">
            56-ResNet (lowest)
          </text>

          {/* Math Equation Card */}
          <rect x="430" y="160" width="282" height="72" rx="6" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
          <text x="571" y="179" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[10.5px]">
            <tspan fontStyle="italic">y</tspan> = <tspan fontStyle="italic">F</tspan>(<tspan fontStyle="italic">x</tspan>, <tspan fontStyle="italic">W</tspan>) + <tspan fontStyle="italic">x</tspan>
            <tspan className="fill-slate-600 font-sans text-[8.5px]">  (residual perturbation)</tspan>
          </text>

          {/* Stacked Chain Rule Gradient */}
          <text x="466" y="200" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[9.5px]">
            ∂<tspan fontStyle="italic">L</tspan>
          </text>
          <line x1="455" y1="204" x2="477" y2="204" stroke="#0f172a" strokeWidth="0.95" />
          <text x="466" y="215" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[9.5px]">
            ∂<tspan fontStyle="italic">x</tspan>
          </text>

          <text x="486" y="208" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[11px]">
            = (
          </text>

          <text x="506" y="200" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[9.5px]">
            ∂<tspan fontStyle="italic">L</tspan>
          </text>
          <line x1="495" y1="204" x2="517" y2="204" stroke="#0f172a" strokeWidth="0.95" />
          <text x="506" y="215" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[9.5px]">
            ∂<tspan fontStyle="italic">y</tspan>
          </text>

          <text x="525" y="208" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[11px]">
            )(
          </text>

          <text x="546" y="200" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[9.5px]">
            ∂<tspan fontStyle="italic">F</tspan>
          </text>
          <line x1="535" y1="204" x2="557" y2="204" stroke="#0f172a" strokeWidth="0.95" />
          <text x="546" y="215" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[9.5px]">
            ∂<tspan fontStyle="italic">x</tspan>
          </text>

          <text x="563" y="208" textAnchor="start" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[11px]">
            <tspan className="fill-emerald-800 font-bold"> + I</tspan>)
          </text>

          <text x="606" y="208" textAnchor="start" className="fill-emerald-900 text-[8.5px] font-semibold">
            ← prevents vanishing ∇
          </text>

          {/* ResNet-50+ Bottleneck Note */}
          <rect x="430" y="240" width="282" height="36" rx="6" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="1" />
          <text x="571" y="255" textAnchor="middle" className="fill-teal-950 text-[9px] font-semibold">
            ResNet-50+: 1×1 → 3×3 → 1×1 bottleneck + pre-activation
          </text>
          <text x="571" y="269" textAnchor="middle" className="fill-slate-700 text-[8.5px]">
            Dimension changes use 1×1 projection shortcut <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">W</tspan><tspan dy="2" fontSize="6.5" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">s</tspan><tspan dy="-2" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">x</tspan>
          </text>
        </svg>
      );

    case 'efficientnet-scaling':
      return (
        <svg viewBox="0 0 740 300" className="w-full h-full">
          <defs>
            <marker id="arrow-eff-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
            <marker id="arrow-eff-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#059669" />
            </marker>
          </defs>

          <text x="370" y="19" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            EfficientNet: Compound Scaling (d, w, r) &amp; MBConv + SE Efficiency
          </text>

          {/* Left Panel: Single-Axis vs Compound Scaling */}
          <rect x="12" y="30" width="448" height="260" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="236" y="47" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-semibold">
            1. Single-Axis Saturation vs. Balanced Compound Scaling
          </text>

          {[
            {
              key: 'base',
              x: 24,
              title: 'Baseline',
              layers: 3,
              layerW: 22,
              layerH: 10,
              gap: 6,
              gridCols: 0,
              fill: '#f8fafc',
              stroke: '#64748b',
              blockFill: '#cbd5e1',
              blockStroke: '#475569',
              sub1: <>L, C, H×W</>,
              sub2: '1× network',
              subColor: 'fill-slate-700',
            },
            {
              key: 'depth',
              x: 110.5,
              title: 'Depth (d)',
              layers: 5,
              layerW: 22,
              layerH: 10,
              gap: 4,
              gridCols: 0,
              fill: '#eff6ff',
              stroke: '#2563eb',
              blockFill: '#93c5fd',
              blockStroke: '#1d4ed8',
              sub1: (
                <>
                  <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">d</tspan> = <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">α</tspan>
                  <tspan dy="-3" fontSize="6.5" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">φ</tspan>
                  <tspan dy="3" />
                </>
              ),
              sub2: 'more layers',
              subColor: 'fill-blue-800',
            },
            {
              key: 'width',
              x: 197,
              title: 'Width (w)',
              layers: 3,
              layerW: 44,
              layerH: 10,
              gap: 6,
              gridCols: 0,
              fill: '#f0fdfa',
              stroke: '#0d9488',
              blockFill: '#5eead4',
              blockStroke: '#0f766e',
              sub1: (
                <>
                  <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">w</tspan> = <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">β</tspan>
                  <tspan dy="-3" fontSize="6.5" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">φ</tspan>
                  <tspan dy="3" />
                </>
              ),
              sub2: 'more channels',
              subColor: 'fill-teal-800',
            },
            {
              key: 'res',
              x: 283.5,
              title: 'Res. (r)',
              layers: 3,
              layerW: 32,
              layerH: 16,
              gap: 5,
              gridCols: 4,
              fill: '#eef2ff',
              stroke: '#4f46e5',
              blockFill: '#a5b4fc',
              blockStroke: '#4338ca',
              sub1: (
                <>
                  <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">r</tspan> = <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">γ</tspan>
                  <tspan dy="-3" fontSize="6.5" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">φ</tspan>
                  <tspan dy="3" />
                </>
              ),
              sub2: 'finer H×W',
              subColor: 'fill-indigo-800',
            },
            {
              key: 'compound',
              x: 370,
              title: 'Compound',
              layers: 5,
              layerW: 46,
              layerH: 12,
              gap: 3.5,
              gridCols: 4,
              fill: '#ecfdf5',
              stroke: '#059669',
              blockFill: '#6ee7b7',
              blockStroke: '#047857',
              sub1: (
                <>
                  (<tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">d, w, r</tspan>)<tspan dy="-3" fontSize="6.5" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">φ</tspan>
                  <tspan dy="3" />
                </>
              ),
              sub2: 'all 3 scaled',
              subColor: 'fill-emerald-800',
            },
          ].map((col) => {
            const cx = col.x + 39;
            const totalH = col.layers * col.layerH + (col.layers - 1) * col.gap;
            const startY = 119 - totalH / 2;
            const leftEdge = cx - col.layerW / 2;
            return (
              <g key={col.key}>
                <rect x={col.x} y="56" width="78" height="132" rx="6" fill={col.fill} stroke={col.stroke} strokeWidth={col.key === 'compound' ? 1.8 : 1.2} />
                <text x={cx} y="71" textAnchor="middle" className="fill-slate-900 text-[9.5px] font-semibold">
                  {col.title}
                </text>
                {Array.from({ length: col.layers }).map((_, idx) => {
                  const by = startY + idx * (col.layerH + col.gap);
                  return (
                    <g key={idx}>
                      <rect
                        x={leftEdge}
                        y={by}
                        width={col.layerW}
                        height={col.layerH}
                        rx="2"
                        fill={col.blockFill}
                        stroke={col.blockStroke}
                        strokeWidth="1"
                      />
                      {col.gridCols > 0 &&
                        Array.from({ length: col.gridCols - 1 }).map((__, gi) => {
                          const gx = leftEdge + ((gi + 1) * col.layerW) / col.gridCols;
                          return (
                            <line
                              key={gi}
                              x1={gx}
                              y1={by + 1}
                              x2={gx}
                              y2={by + col.layerH - 1}
                              stroke={col.blockStroke}
                              strokeWidth="0.6"
                              opacity="0.55"
                            />
                          );
                        })}
                    </g>
                  );
                })}
                <text x={cx} y="170" textAnchor="middle" className={`${col.subColor} text-[9px] font-semibold`}>
                  {col.sub1}
                </text>
                <text x={cx} y="182" textAnchor="middle" className="fill-slate-600 text-[8px]">
                  {col.sub2}
                </text>
              </g>
            );
          })}

          {/* Compound Scaling Constraint Card */}
          <rect x="24" y="196" width="424" height="84" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
          <text x="236" y="216" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[11px]">
            <tspan fontStyle="italic">d</tspan> = <tspan fontStyle="italic">α</tspan><tspan dy="-4" fontSize="7.5" fontStyle="italic">φ</tspan><tspan dy="4">,   </tspan>
            <tspan fontStyle="italic">w</tspan> = <tspan fontStyle="italic">β</tspan><tspan dy="-4" fontSize="7.5" fontStyle="italic">φ</tspan><tspan dy="4">,   </tspan>
            <tspan fontStyle="italic">r</tspan> = <tspan fontStyle="italic">γ</tspan><tspan dy="-4" fontSize="7.5" fontStyle="italic">φ</tspan><tspan dy="4">    s.t.   </tspan>
            <tspan className="fill-emerald-800 font-bold">
              <tspan fontStyle="italic">α</tspan> · <tspan fontStyle="italic">β</tspan><tspan dy="-4" fontSize="7.5">2</tspan><tspan dy="4"> · </tspan>
              <tspan fontStyle="italic">γ</tspan><tspan dy="-4" fontSize="7.5">2</tspan><tspan dy="4"> ≈ 2</tspan>
            </tspan>
          </text>
          <text x="236" y="236" textAnchor="middle" className="fill-slate-700 text-[8.8px]">
            FLOPs ∝ d · w² · r² — doubling width or resolution quadruples compute (hence β², γ²)
          </text>
          <text x="236" y="254" textAnchor="middle" className="fill-emerald-800 text-[8.8px] font-semibold">
            Increasing <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">φ</tspan> by +1 doubles compute (total ~ 2<tspan dy="-3" fontSize="6.5" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">φ</tspan><tspan dy="3">) across all three axes</tspan>
          </text>
          <text x="236" y="271" textAnchor="middle" className="fill-slate-600 text-[8.3px]">
            EfficientNet-B0 → B7 scales input 224×224 → 600×600 while expanding depth &amp; channels
          </text>

          {/* Right Panel: MBConv + Squeeze-and-Excitation Building Block */}
          <rect x="472" y="30" width="256" height="260" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="600" y="47" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-semibold">
            2. MBConv + SE Efficient Block
          </text>

          {/* Input Tensor */}
          <rect x="548" y="58" width="140" height="22" rx="4" fill="#f8fafc" stroke="#64748b" strokeWidth="1.2" />
          <text x="618" y="72.5" textAnchor="middle" className="fill-slate-900 text-[9px] font-semibold font-mono">
            Input  H × W × C
          </text>
          <line x1="618" y1="80" x2="618" y2="91" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-eff-slate)" />

          {/* 1x1 Expand */}
          <rect x="526" y="94" width="184" height="26" rx="5" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.2" />
          <text x="618" y="105.5" textAnchor="middle" className="fill-blue-950 text-[9px] font-semibold">
            1×1 Expand Conv (C → 6C)
          </text>
          <text x="618" y="116" textAnchor="middle" className="fill-blue-800 text-[7.8px]">
            Inverted bottleneck + BN + SiLU
          </text>
          <line x1="618" y1="120" x2="618" y2="131" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-eff-slate)" />

          {/* 3x3 Depthwise */}
          <rect x="526" y="134" width="184" height="30" rx="5" fill="#f0fdfa" stroke="#0d9488" strokeWidth="1.3" />
          <text x="618" y="146.5" textAnchor="middle" className="fill-teal-950 text-[9px] font-semibold">
            3×3 Depthwise Conv (6C)
          </text>
          <text x="618" y="158" textAnchor="middle" className="fill-teal-800 text-[7.8px]">
            Spatial filter per channel (no mixing)
          </text>
          <line x1="618" y1="164" x2="618" y2="175" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-eff-slate)" />

          {/* Squeeze-and-Excitation */}
          <rect x="526" y="178" width="184" height="30" rx="5" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.3" />
          <text x="618" y="190.5" textAnchor="middle" className="fill-indigo-950 text-[9px] font-semibold">
            Squeeze-and-Excitation (SE)
          </text>
          <text x="618" y="202" textAnchor="middle" className="fill-indigo-800 text-[7.8px]">
            GAP → FC → σ(w) scales channels
          </text>
          <line x1="618" y1="208" x2="618" y2="219" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-eff-slate)" />

          {/* 1x1 Project + Skip */}
          <rect x="526" y="222" width="184" height="28" rx="5" fill="#ecfdf5" stroke="#059669" strokeWidth="1.4" />
          <text x="618" y="234.5" textAnchor="middle" className="fill-emerald-950 text-[9px] font-semibold">
            1×1 Linear Project (6C → C)
          </text>
          <text x="618" y="245.5" textAnchor="middle" className="fill-emerald-800 text-[7.8px]">
            Pointwise channel mix + identity (+x)
          </text>

          {/* Residual Skip Shortcut */}
          <path
            d="M 548 69 L 498 69 L 498 236 L 522 236"
            fill="none"
            stroke="#059669"
            strokeWidth="1.5"
            strokeDasharray="4 3"
            markerEnd="url(#arrow-eff-emerald)"
          />
          <text x="486" y="156" textAnchor="middle" className="fill-emerald-700 text-[9.5px] font-bold">
            +x
          </text>

          {/* Efficiency Summary Banner */}
          <rect x="484" y="258" width="232" height="22" rx="4" fill="#fffbeb" stroke="#fcd34d" strokeWidth="1" />
          <text x="600" y="272" textAnchor="middle" className="fill-amber-950 text-[8.3px] font-semibold">
            Depthwise + 1×1 cuts 3×3 FLOPs by ~8–9×
          </text>
        </svg>
      );

    case 'classification-pipeline':
      return (
        <svg viewBox="0 0 740 300" className="w-full h-full">
          <defs>
            <marker id="arrow-cls-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
            <clipPath id="clip-cls-cat">
              <rect x="25" y="60" width="88" height="88" rx="5" />
            </clipPath>
            <clipPath id="clip-cls-edges">
              <rect x="154" y="64" width="50" height="50" rx="4" />
            </clipPath>
            <clipPath id="clip-cls-texture">
              <rect x="224" y="64" width="50" height="50" rx="4" />
            </clipPath>
            <clipPath id="clip-cls-parts">
              <rect x="294" y="64" width="50" height="50" rx="4" />
            </clipPath>

            {/* Real 3x3 Laplacian Edge Filter on Input Image */}
            <filter id="cat-edges-filter" colorInterpolationFilters="sRGB">
              <feColorMatrix type="saturate" values="0" result="gray" />
              <feConvolveMatrix
                in="gray"
                order="3"
                kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1"
                preserveAlpha="true"
                edgeMode="duplicate"
                result="lap"
              />
              <feColorMatrix
                in="lap"
                type="matrix"
                values="0.35 0.35 0.35 0 0.03  2.1 2.1 2.1 0 0.09  2.4 2.4 2.4 0 0.14  0 0 0 1 0"
              />
            </filter>

            {/* Real High-Pass Directional Texture Enhancement on Fur Stripes */}
            <filter id="cat-texture-filter" colorInterpolationFilters="sRGB">
              <feConvolveMatrix
                order="3"
                kernelMatrix="0 -1.5 0 -1.5 7 -1.5 0 -1.5 0"
                preserveAlpha="true"
                edgeMode="duplicate"
                result="sharp"
              />
              <feColorMatrix
                in="sharp"
                type="matrix"
                values="0.25 0.65 0.1 0 -0.04  0.3 1.15 0.35 0 0.04  0.1 0.55 0.9 0 0.08  0 0 0 1 0"
              />
            </filter>

            {/* Coarse 7x7 Semantic Parts Heatmap Accent */}
            <filter id="cat-parts-filter" colorInterpolationFilters="sRGB">
              <feGaussianBlur stdDeviation="0.85" result="blur" />
              <feColorMatrix
                in="blur"
                type="matrix"
                values="0.55 0.45 0.0 0 0.04  0.15 0.95 0.25 0 0.05  0.1 0.4 0.85 0 0.06  0 0 0 1 0"
              />
            </filter>
          </defs>

          <text x="370" y="19" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            CNN Image Classification: End-to-End Inference, Calibration &amp; Top-k
          </text>

          {/* Stage 1: Real Input Image */}
          <rect x="12" y="30" width="114" height="176" rx="8" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.3" />
          <text x="69" y="47" textAnchor="middle" className="fill-blue-950 text-[10px] font-semibold">
            1. Input Image
          </text>
          <image
            href="/src/assets/images/cv_sample_cat_1796134725936.jpg"
            x="25"
            y="60"
            width="88"
            height="88"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#clip-cls-cat)"
          />
          <rect x="25" y="60" width="88" height="88" rx="5" fill="none" stroke="#1d4ed8" strokeWidth="1.2" />
          <text x="69" y="166" textAnchor="middle" className="fill-blue-950 text-[8.8px] font-mono font-semibold">
            224 × 224 × 3
          </text>
          <text x="69" y="181" textAnchor="middle" className="fill-slate-600 text-[7.8px]">
            RGB normalized [0, 1]
          </text>

          {/* Flow Arrow 1 -> 2 */}
          <line x1="128" y1="106" x2="144" y2="106" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-cls-slate)" />
          <text x="136" y="97" textAnchor="middle" className="fill-slate-600 text-[7.3px] font-semibold">
            Conv
          </text>

          {/* Stage 2: CNN Feature Backbone (with real filtered image features) */}
          <rect x="146" y="30" width="210" height="176" rx="8" fill="#f0fdfa" stroke="#0d9488" strokeWidth="1.3" />
          <text x="251" y="47" textAnchor="middle" className="fill-teal-950 text-[10px] font-semibold">
            2. CNN Backbone (Feature Hierarchy)
          </text>

          {/* Substage 2a: Edges (Conv1-2) */}
          <rect x="157" y="61" width="50" height="50" rx="4" fill="#99f6e4" stroke="#0f766e" strokeWidth="0.9" />
          <rect x="154" y="64" width="50" height="50" rx="4" fill="#042f2e" />
          <image
            href="/src/assets/images/cv_sample_cat_1796134725936.jpg"
            x="154"
            y="64"
            width="50"
            height="50"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#clip-cls-edges)"
            filter="url(#cat-edges-filter)"
          />
          <rect x="154" y="64" width="50" height="50" rx="4" fill="none" stroke="#0d9488" strokeWidth="1.2" />
          <text x="179" y="128" textAnchor="middle" className="fill-teal-950 text-[8.3px] font-semibold">
            Edges
          </text>
          <text x="179" y="139" textAnchor="middle" className="fill-teal-800 text-[7.3px] font-mono">
            56×56×64
          </text>

          <line x1="208" y1="89" x2="221" y2="89" stroke="#0f766e" strokeWidth="1.2" markerEnd="url(#arrow-cls-slate)" />

          {/* Substage 2b: Textures (Conv3-4 - zoomed forehead/cheek tabby stripes) */}
          <rect x="228" y="60" width="50" height="50" rx="4" fill="#5eead4" stroke="#0f766e" strokeWidth="0.85" />
          <rect x="226" y="62" width="50" height="50" rx="4" fill="#99f6e4" stroke="#0f766e" strokeWidth="0.85" />
          <rect x="224" y="64" width="50" height="50" rx="4" fill="#0f172a" />
          <g clipPath="url(#clip-cls-texture)">
            <image
              href="/src/assets/images/cv_sample_cat_1796134725936.jpg"
              x="189"
              y="38"
              width="120"
              height="120"
              preserveAspectRatio="xMidYMid slice"
              filter="url(#cat-texture-filter)"
            />
          </g>
          <rect x="224" y="64" width="50" height="50" rx="4" fill="none" stroke="#0d9488" strokeWidth="1.2" />
          <text x="249" y="128" textAnchor="middle" className="fill-teal-950 text-[8.3px] font-semibold">
            Textures
          </text>
          <text x="249" y="139" textAnchor="middle" className="fill-teal-800 text-[7.3px] font-mono">
            28×28×256
          </text>

          <line x1="278" y1="89" x2="291" y2="89" stroke="#0f766e" strokeWidth="1.2" markerEnd="url(#arrow-cls-slate)" />

          {/* Substage 2c: Object Parts (Conv5 - semantic ear/eye activations on 7x7 grid) */}
          <rect x="298" y="60" width="50" height="50" rx="4" fill="#2dd4bf" stroke="#0f766e" strokeWidth="0.85" />
          <rect x="296" y="62" width="50" height="50" rx="4" fill="#5eead4" stroke="#0f766e" strokeWidth="0.85" />
          <rect x="294" y="64" width="50" height="50" rx="4" fill="#0f172a" />
          <g clipPath="url(#clip-cls-parts)">
            <image
              href="/src/assets/images/cv_sample_cat_1796134725936.jpg"
              x="294"
              y="64"
              width="50"
              height="50"
              preserveAspectRatio="xMidYMid slice"
              filter="url(#cat-parts-filter)"
            />
            {/* Coarse spatial grid lines representing 7x7 feature map cells */}
            {[1, 2, 3, 4].map((g) => (
              <g key={g}>
                <line x1={294 + g * 10} y1="64" x2={294 + g * 10} y2="114" stroke="#ccfbf1" strokeWidth="0.45" opacity="0.45" />
                <line x1="294" y1={64 + g * 10} x2="344" y2={64 + g * 10} stroke="#ccfbf1" strokeWidth="0.45" opacity="0.45" />
              </g>
            ))}
            {/* Highlighted semantic part hotspots: Left Ear, Right Ear, Eyes/Face */}
            <rect x="301" y="67" width="11" height="12" rx="2" fill="none" stroke="#fde047" strokeWidth="1.15" />
            <rect x="326" y="67" width="11" height="12" rx="2" fill="none" stroke="#fde047" strokeWidth="1.15" />
            <rect x="307" y="82" width="24" height="14" rx="2" fill="none" stroke="#34d399" strokeWidth="1.2" />
          </g>
          <rect x="294" y="64" width="50" height="50" rx="4" fill="none" stroke="#0f766e" strokeWidth="1.2" />
          <text x="319" y="128" textAnchor="middle" className="fill-teal-950 text-[8.3px] font-semibold">
            Parts
          </text>
          <text x="319" y="139" textAnchor="middle" className="fill-teal-800 text-[7.3px] font-mono">
            7×7×512
          </text>

          <rect x="156" y="150" width="190" height="22" rx="4" fill="#ffffff" stroke="#5eead4" strokeWidth="1" />
          <text x="251" y="164" textAnchor="middle" className="fill-teal-950 text-[8.3px] font-mono font-semibold">
            Output Tensor: 7 × 7 × 512
          </text>
          <text x="251" y="191" textAnchor="middle" className="fill-slate-600 text-[7.8px]">
            Extracted from input: edges → fur stripes → ears/eyes
          </text>

          {/* Flow Arrow 2 -> 3 */}
          <line x1="358" y1="106" x2="373" y2="106" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-cls-slate)" />
          <text x="365.5" y="97" textAnchor="middle" className="fill-slate-600 text-[7px] font-semibold">
            GAP
          </text>

          {/* Stage 3: GAP + Linear Logits */}
          <rect x="375" y="30" width="113" height="176" rx="8" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.3" />
          <text x="431.5" y="47" textAnchor="middle" className="fill-indigo-950 text-[10px] font-semibold">
            3. GAP + Logits
          </text>

          <rect x="382" y="56" width="99" height="34" rx="5" fill="#ffffff" stroke="#818cf8" strokeWidth="1" />
          <text x="431.5" y="70" textAnchor="middle" className="fill-indigo-950 text-[8.2px] font-semibold">
            GAP Vector (512-d)
          </text>
          <text x="431.5" y="83" textAnchor="middle" className="fill-slate-600 text-[7.6px] font-mono">
            1 × 1 × 512
          </text>

          <line x1="431.5" y1="90" x2="431.5" y2="101" stroke="#4f46e5" strokeWidth="1.3" markerEnd="url(#arrow-cls-slate)" />

          <rect x="382" y="103" width="99" height="28" rx="5" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.1" />
          <text x="431.5" y="116" textAnchor="middle" className="fill-indigo-950 text-[7.9px] font-semibold">
            Linear(512, 1000)
          </text>
          <text x="431.5" y="126" textAnchor="middle" className="fill-indigo-800 text-[7.4px] font-mono">
            z = Wv + b
          </text>

          <line x1="431.5" y1="131" x2="431.5" y2="142" stroke="#4f46e5" strokeWidth="1.3" markerEnd="url(#arrow-cls-slate)" />

          <rect x="382" y="144" width="99" height="48" rx="5" fill="#ffffff" stroke="#a5b4fc" strokeWidth="1" />
          <text x="431.5" y="157" textAnchor="middle" className="fill-slate-800 text-[7.7px] font-semibold">
            Logits z (1000-d)
          </text>
          <text x="431.5" y="170" textAnchor="middle" className="fill-emerald-700 text-[7.7px] font-mono font-semibold">
            z[tabby] = +6.4
          </text>
          <text x="431.5" y="182" textAnchor="middle" className="fill-slate-600 text-[7.4px] font-mono">
            z[tiger] = +4.1
          </text>

          {/* Flow Arrow 3 -> 4 */}
          <line x1="490" y1="106" x2="511" y2="106" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-cls-slate)" />
          <text
            x="501"
            y="96"
            textAnchor="middle"
            fontFamily="Georgia, 'Times New Roman', serif"
            className="fill-slate-700 text-[5.8px] font-semibold"
          >
            <tspan fontStyle="italic">σ</tspan>(<tspan fontStyle="italic">z</tspan>/<tspan fontStyle="italic">T</tspan>)
          </text>

          {/* Stage 4: Softmax + Top-k Ranking */}
          <rect x="514" y="30" width="214" height="176" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.3" />
          <text x="621" y="47" textAnchor="middle" className="fill-slate-900 text-[10px] font-semibold">
            4. Softmax &amp; Top-k
          </text>

          <rect x="523" y="55" width="196" height="24" rx="4" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
          <text x="621" y="70" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-800 text-[9px]">
            <tspan fontStyle="italic">p</tspan><tspan dy="2" fontSize="6" fontStyle="italic">i</tspan><tspan dy="-2"> = exp(</tspan>
            <tspan fontStyle="italic">z</tspan><tspan dy="2" fontSize="6" fontStyle="italic">i</tspan><tspan dy="-2">/</tspan><tspan fontStyle="italic">T</tspan><tspan dy="0">) / Σ</tspan>
            <tspan dy="2" fontSize="6" fontStyle="italic">j</tspan><tspan dy="-2"> exp(</tspan>
            <tspan fontStyle="italic">z</tspan><tspan dy="2" fontSize="6" fontStyle="italic">j</tspan><tspan dy="-2">/</tspan><tspan fontStyle="italic">T</tspan><tspan dy="0">)</tspan>
          </text>

          {[
            { rank: '#1 Tabby Cat', w: 58, bar: '#059669', tag: '87% ✓ Top-1', tagClr: 'fill-emerald-700 font-semibold' },
            { rank: '#2 Tiger Cat', w: 12, bar: '#2563eb', tag: '9%', tagClr: 'fill-slate-700' },
            { rank: '#3 Egyptian Mau', w: 6, bar: '#0d9488', tag: '2%', tagClr: 'fill-slate-700' },
            { rank: '#4 Lynx', w: 4, bar: '#64748b', tag: '1%', tagClr: 'fill-slate-600' },
          ].map((row, idx) => {
            const ry = 96 + idx * 21;
            return (
              <g key={row.rank}>
                <text x="523" y={ry} className="fill-slate-800 text-[8.2px] font-medium">
                  {row.rank}
                </text>
                <rect x="591" y={ry - 7} width="66" height="8" rx="2" fill="#f1f5f9" />
                <rect x="591" y={ry - 7} width={row.w} height="8" rx="2" fill={row.bar} />
                <text x="662" y={ry} className={`${row.tagClr} text-[8px] font-mono`}>
                  {row.tag}
                </text>
              </g>
            );
          })}

          <rect x="523" y="176" width="196" height="20" rx="4" fill="#ecfdf5" stroke="#a7f3d0" strokeWidth="1" />
          <text x="621" y="189" textAnchor="middle" className="fill-emerald-900 text-[8px] font-semibold">
            ✓ Top-1 Hit (Tabby)  •  ✓ Top-5 (99%)
          </text>

          {/* Bottom Left: Top-1 vs Top-5 */}
          <rect x="12" y="216" width="352" height="74" rx="7" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.1" />
          <text x="24" y="234" className="fill-slate-900 text-[9.8px] font-semibold">
            Top-1 vs. Top-5 Accuracy Evaluation
          </text>
          <text x="24" y="251" className="fill-slate-700 text-[8.5px]">
            • Top-1: checks argmax(p) == y_true (strictest single-label match)
          </text>
          <text x="24" y="266" className="fill-slate-700 text-[8.5px]">
            • Top-5: checks y_true ∈ top 5 ranked classes (tolerates fine-grained overlap)
          </text>
          <text x="24" y="281" className="fill-slate-600 text-[8.2px]">
            • Standard ImageNet benchmark metrics across 1,000 object classes
          </text>

          {/* Bottom Right: Calibration & Temperature Scaling */}
          <rect x="376" y="216" width="352" height="74" rx="7" fill="#ecfdf5" stroke="#6ee7b7" strokeWidth="1.1" />
          <text x="388" y="234" className="fill-emerald-950 text-[9.8px] font-semibold">
            Confidence Calibration &amp; Temperature Scaling (T)
          </text>
          <text x="388" y="251" className="fill-slate-800 text-[8.5px]">
            • Raw Softmax (T = 1) often yields overconfident probabilities
          </text>
          <text x="388" y="266" className="fill-slate-800 text-[8.5px]">
            • Scaling z / T (T &gt; 1) calibrates confidence without altering argmax ranking
          </text>
          <text x="388" y="281" className="fill-emerald-900 text-[8.2px] font-medium">
            • Calibration quality is quantified via Expected Calibration Error (ECE)
          </text>
        </svg>
      );

    case 'evaluation-confusion-matrix':
      return (
        <svg viewBox="0 0 740 300" className="w-full h-full">
          <defs>
            <marker id="arrow-eval-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
            <marker id="arrow-eval-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#2563eb" />
            </marker>
            <clipPath id="clip-eval-cat">
              <rect x="24" y="56" width="44" height="44" rx="4" />
            </clipPath>
            <clipPath id="clip-eval-arch">
              <rect x="76" y="56" width="44" height="44" rx="4" />
            </clipPath>
            <clipPath id="clip-eval-pcb">
              <rect x="24" y="108" width="44" height="44" rx="4" />
            </clipPath>
            <clipPath id="clip-eval-xray">
              <rect x="76" y="108" width="44" height="44" rx="4" />
            </clipPath>
          </defs>

          <text x="370" y="19" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Training &amp; Evaluating a CNN: Validation Context, Confusion Matrix Cᵢⱼ &amp; Checkpointing
          </text>

          {/* Stage 1: Real Validation Mini-Batch */}
          <rect x="12" y="30" width="124" height="178" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="74" y="47" textAnchor="middle" className="fill-slate-900 text-[9.5px] font-semibold">
            1. val_loader Batch
          </text>

          <image
            href="/src/assets/images/cv_sample_cat_1796134725936.jpg"
            x="24"
            y="56"
            width="44"
            height="44"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#clip-eval-cat)"
          />
          <rect x="24" y="56" width="44" height="44" rx="4" fill="none" stroke="#64748b" strokeWidth="0.9" />

          <image
            href="/src/assets/images/cv_sample_architecture_1796134725609.jpg"
            x="76"
            y="56"
            width="44"
            height="44"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#clip-eval-arch)"
          />
          <rect x="76" y="56" width="44" height="44" rx="4" fill="none" stroke="#64748b" strokeWidth="0.9" />

          <image
            href="/src/assets/images/cv_sample_pcb_1796134726722.jpg"
            x="24"
            y="108"
            width="44"
            height="44"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#clip-eval-pcb)"
          />
          <rect x="24" y="108" width="44" height="44" rx="4" fill="none" stroke="#64748b" strokeWidth="0.9" />

          <image
            href="/src/assets/images/cv_sample_xray_1796134726403.jpg"
            x="76"
            y="108"
            width="44"
            height="44"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#clip-eval-xray)"
          />
          <rect x="76" y="108" width="44" height="44" rx="4" fill="none" stroke="#64748b" strokeWidth="0.9" />

          <text x="74" y="167" textAnchor="middle" className="fill-slate-900 text-[7.8px] font-semibold">
            Multi-Class Val Batch
          </text>
          <text x="74" y="180" textAnchor="middle" className="fill-slate-600 text-[7.2px] font-mono">
            images.to(device)
          </text>
          <text x="74" y="194" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-800 text-[7.8px]">
            <tspan fontStyle="italic">y</tspan><tspan dy="2" fontSize="5.4">true</tspan>
            <tspan dy="-2"> ∈ &#123;0, 1, 2, 3&#125;</tspan>
          </text>

          {/* Arrow 1 -> 2 */}
          <line x1="138" y1="106" x2="155" y2="106" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-eval-slate)" />
          <text x="146.5" y="97" textAnchor="middle" className="fill-slate-600 text-[6.8px] font-mono font-semibold">
            eval()
          </text>

          {/* Stage 2: model.eval() + no_grad + Best Checkpointing */}
          <rect x="158" y="30" width="164" height="178" rx="8" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.3" />
          <text x="240" y="47" textAnchor="middle" className="fill-blue-950 text-[9.5px] font-semibold">
            2. Inference &amp; Checkpoint
          </text>

          <rect x="167" y="55" width="146" height="56" rx="5" fill="#ffffff" stroke="#93c5fd" strokeWidth="1" />
          <text x="174" y="69" className="fill-slate-500 text-[7.2px] font-mono">
            train(): BN batch · Drop ON
          </text>
          <text x="174" y="84" className="fill-blue-800 text-[7.3px] font-mono font-semibold">
            eval():  BN fixed · Drop OFF
          </text>
          <text x="174" y="99" className="fill-teal-800 text-[7.3px] font-mono font-semibold">
            @torch.no_grad(): −50% RAM
          </text>

          <line x1="240" y1="111" x2="240" y2="124" stroke="#2563eb" strokeWidth="1.3" markerEnd="url(#arrow-eval-blue)" />
          <text x="275" y="121" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-blue-900 text-[7.6px]">
            min <tspan fontStyle="italic">L</tspan><tspan dy="2" fontSize="5.2">val</tspan>
          </text>

          {/* Best Checkpoint Mini Loss Curve */}
          <rect x="167" y="127" width="146" height="71" rx="5" fill="#dbeafe" stroke="#60a5fa" strokeWidth="1" />
          <text x="240" y="140" textAnchor="middle" className="fill-blue-950 text-[7.7px] font-semibold">
            Checkpoint Best Weights
          </text>
          <rect x="174" y="146" width="66" height="44" rx="3" fill="#ffffff" stroke="#93c5fd" strokeWidth="0.8" />
          <line x1="180" y1="184" x2="234" y2="184" stroke="#94a3b8" strokeWidth="0.7" />
          <line x1="180" y1="150" x2="180" y2="184" stroke="#94a3b8" strokeWidth="0.7" />
          {/* Train loss smoothly dropping */}
          <path d="M 182 154 Q 204 169 232 181" fill="none" stroke="#64748b" strokeWidth="1.1" strokeDasharray="2.5 1.5" />
          {/* Val loss U-curve with optimal min star */}
          <path d="M 182 157 Q 203 176 212 173 T 233 163" fill="none" stroke="#2563eb" strokeWidth="1.4" />
          <circle cx="211" cy="173" r="2.6" fill="#059669" stroke="#ffffff" strokeWidth="0.7" />
          <text x="211" y="167" textAnchor="middle" className="fill-emerald-700 text-[6.5px] font-bold">
            ★
          </text>

          <text x="246" y="159" className="fill-slate-800 text-[7px] font-mono">
            if L_val &lt; min:
          </text>
          <text x="246" y="172" className="fill-blue-950 text-[7px] font-mono font-semibold">
            save state_dict
          </text>
          <text x="246" y="185" className="fill-emerald-800 text-[7.2px] font-semibold">
            ✓ Best Epoch ★
          </text>

          {/* Arrow 2 -> 3 */}
          <line x1="324" y1="106" x2="343" y2="106" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-eval-slate)" />
          <text x="333.5" y="97" textAnchor="middle" className="fill-slate-600 text-[6.8px] font-mono font-semibold">
            argmax
          </text>

          {/* Stage 3: 3x3 Confusion Matrix C_ij */}
          <rect x="346" y="30" width="190" height="178" rx="8" fill="#f0fdfa" stroke="#0d9488" strokeWidth="1.3" />
          <text x="441" y="47" textAnchor="middle" className="fill-teal-950 text-[9.5px] font-semibold">
            3. Confusion Matrix{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">C</tspan>
            <tspan dy="2" fontSize="6.4" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">i,j</tspan>
          </text>

          <text x="462" y="61" textAnchor="middle" className="fill-slate-600 text-[7.1px] font-semibold">
            Predicted Class (j)
          </text>
          {['Cat', 'PCB', 'X-Ray'].map((lbl, c) => (
            <text key={lbl} x={414 + c * 39} y="73" textAnchor="middle" className="fill-teal-950 text-[7.4px] font-semibold">
              {lbl}
            </text>
          ))}
          {['Cat', 'PCB', 'X-Ray'].map((lbl, r) => (
            <text key={lbl} x="389" y={95 + r * 29} textAnchor="end" className="fill-teal-950 text-[7.4px] font-semibold">
              {lbl}
            </text>
          ))}
          <text
            x="357"
            y="122"
            textAnchor="middle"
            transform="rotate(-90 357 122)"
            className="fill-slate-600 text-[7.1px] font-semibold"
          >
            True Class (i)
          </text>

          {[
            [47, 2, 1],
            [1, 45, 4],
            [0, 3, 47],
          ].map((row, r) =>
            row.map((val, c) => {
              const diag = r === c;
              const fill = diag ? '#059669' : val === 0 ? '#ffffff' : val >= 3 ? '#fecdd3' : '#fef3c7';
              const stroke = diag ? '#047857' : '#cbd5e1';
              return (
                <g key={`${r}-${c}`}>
                  <rect
                    x={396 + c * 39}
                    y={78 + r * 29}
                    width="36"
                    height="25"
                    rx="4"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth="1"
                  />
                  <text
                    x={414 + c * 39}
                    y={94 + r * 29}
                    textAnchor="middle"
                    className={`${diag ? 'fill-white font-bold' : 'fill-slate-800 font-semibold'} text-[9px] font-mono`}
                  >
                    {val}
                  </text>
                </g>
              );
            })
          )}

          <rect x="357" y="168" width="168" height="30" rx="4" fill="#ffffff" stroke="#5eead4" strokeWidth="0.9" />
          <text x="441" y="180" textAnchor="middle" className="fill-emerald-900 text-[7.4px] font-semibold">
            Diagonal = Correct Hits (TP)
          </text>
          <text x="441" y="192" textAnchor="middle" className="fill-slate-600 text-[7.1px]">
            Off-diagonal{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">C</tspan>
            <tspan dy="2" fontSize="5.2" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">i,j</tspan>
            <tspan dy="-2"> exposes error pairs</tspan>
          </text>

          {/* Arrow 3 -> 4 */}
          <line x1="538" y1="106" x2="555" y2="106" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-eval-slate)" />
          <text x="546.5" y="97" textAnchor="middle" className="fill-slate-600 text-[6.8px] font-semibold">
            metrics
          </text>

          {/* Stage 4: F1, Precision/Recall & AUROC */}
          <rect x="558" y="30" width="170" height="178" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="1.3" />
          <text x="643" y="47" textAnchor="middle" className="fill-emerald-950 text-[9.5px] font-semibold">
            4. F₁, Recall &amp; AUROC
          </text>

          <rect x="567" y="55" width="152" height="43" rx="4" fill="#ffffff" stroke="#34d399" strokeWidth="1" />
          <text x="643" y="69" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-800 text-[7.3px]">
            <tspan fontStyle="italic">P</tspan> = TP/(TP+FP),  <tspan fontStyle="italic">R</tspan> = TP/(TP+FN)
          </text>
          <text x="643" y="87" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-emerald-950 text-[8.4px] font-semibold">
            <tspan fontStyle="italic">F</tspan><tspan dy="2" fontSize="5.4">1</tspan>
            <tspan dy="-2"> = 2 · </tspan><tspan fontStyle="italic">P</tspan> · <tspan fontStyle="italic">R</tspan>
            <tspan> / (</tspan><tspan fontStyle="italic">P</tspan> + <tspan fontStyle="italic">R</tspan>)
          </text>

          {/* Mini ROC Curve & Summary Scores */}
          <rect x="567" y="104" width="152" height="63" rx="4" fill="#ffffff" stroke="#6ee7b7" strokeWidth="1" />
          <line x1="576" y1="157" x2="626" y2="157" stroke="#94a3b8" strokeWidth="0.8" />
          <line x1="576" y1="112" x2="576" y2="157" stroke="#94a3b8" strokeWidth="0.8" />
          <line x1="576" y1="157" x2="624" y2="114" stroke="#cbd5e1" strokeWidth="0.9" strokeDasharray="2.5 2" />
          <path d="M 576 157 Q 579 117 624 114 L 624 157 Z" fill="#10b981" fillOpacity="0.16" />
          <path d="M 576 157 Q 579 117 624 114" fill="none" stroke="#059669" strokeWidth="1.6" />
          <text x="601" y="164" textAnchor="middle" className="fill-slate-500 text-[6.2px]">
            FPR (ROC)
          </text>

          <text x="634" y="121" className="fill-emerald-900 text-[7.8px] font-semibold">
            Macro F₁: 0.93
          </text>
          <text x="634" y="136" className="fill-teal-900 text-[7.8px] font-semibold">
            AUROC: 0.98
          </text>
          <text x="634" y="151" className="fill-slate-700 text-[7.3px] font-mono">
            Acc: 92.7%
          </text>

          <rect x="567" y="173" width="152" height="25" rx="4" fill="#d1fae5" stroke="#059669" strokeWidth="0.9" />
          <text x="643" y="188.5" textAnchor="middle" className="fill-emerald-950 text-[7.4px] font-semibold">
            ✓ Guards rare-class recall
          </text>

          {/* Bottom Left Card: Evaluation Context & Best Weights */}
          <rect x="12" y="218" width="352" height="72" rx="7" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.1" />
          <text x="24" y="235" className="fill-blue-950 text-[9.6px] font-semibold">
            Safe Validation Protocol: eval(), no_grad() &amp; Checkpointing
          </text>
          <text x="24" y="251" className="fill-slate-800 text-[8.3px]">
            • <tspan className="font-mono text-[7.7px]">model.eval()</tspan> freezes BatchNorm statistics and turns off Dropout randomness
          </text>
          <text x="24" y="266" className="fill-slate-800 text-[8.3px]">
            • <tspan className="font-mono text-[7.7px]">@torch.no_grad()</tspan> skips gradient graph memory during validation sweeps
          </text>
          <text x="24" y="281" className="fill-blue-900 text-[8.1px] font-medium">
            • Save <tspan className="font-mono text-[7.6px]">model.state_dict()</tspan> at minimum{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">L</tspan>
            <tspan dy="2" fontSize="5.8">val</tspan><tspan dy="-2"> instead of last epoch</tspan>
          </text>

          {/* Bottom Right Card: Imbalance-Aware Metrics */}
          <rect x="376" y="218" width="352" height="72" rx="7" fill="#f0fdfa" stroke="#5eead4" strokeWidth="1.1" />
          <text x="388" y="235" className="fill-teal-950 text-[9.6px] font-semibold">
            Diagnostic Metrics Beyond Overall Accuracy
          </text>
          <text x="388" y="251" className="fill-slate-800 text-[8.3px]">
            • Overall accuracy can mask rare-class failure under class imbalance
          </text>
          <text x="388" y="266" className="fill-slate-800 text-[8.3px]">
            • Confusion matrix{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">C</tspan>
            <tspan dy="2" fontSize="5.8" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">i,j</tspan>
            <tspan dy="-2"> pinpoints systematic false positives &amp; negatives</tspan>
          </text>
          <text x="388" y="281" className="fill-teal-900 text-[8.1px] font-medium">
            • Macro-<tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">F</tspan>
            <tspan dy="2" fontSize="5.8">1</tspan>
            <tspan dy="-2"> and AUROC verify balanced sensitivity across all classes</tspan>
          </text>
        </svg>
      );

    case 'object-detection-heads':
      return (
        <svg viewBox="0 0 740 300" className="w-full h-full">
          <defs>
            <marker id="arrow-det-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
            <marker id="arrow-det-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#2563eb" />
            </marker>
            <marker id="arrow-det-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0d9488" />
            </marker>
            <clipPath id="clip-det-scene">
              <rect x="23" y="56" width="144" height="144" rx="5" />
            </clipPath>
            <clipPath id="clip-det-rpn">
              <rect x="243" y="73" width="54" height="32" rx="2.5" />
            </clipPath>
            <clipPath id="clip-det-roi">
              <rect x="365" y="72" width="34" height="34" rx="2.5" />
            </clipPath>
            <clipPath id="clip-det-yolo">
              <rect x="243" y="209" width="54" height="34" rx="2.5" />
            </clipPath>
            <clipPath id="clip-det-fpn3">
              <rect x="350" y="211" width="28" height="22" rx="2" />
            </clipPath>
            <clipPath id="clip-det-fpn5">
              <rect x="386" y="211" width="28" height="22" rx="2" />
            </clipPath>
            <clipPath id="clip-det-iou">
              <rect x="592" y="75" width="48" height="36" rx="2.5" />
            </clipPath>
            <clipPath id="clip-det-nms">
              <rect x="592" y="182" width="48" height="36" rx="2.5" />
            </clipPath>
          </defs>

          <text x="370" y="19" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Object Detection: Two-Stage vs. Single-Stage Pipelines, FPN &amp; IoU / NMS
          </text>

          {/* Column 1: Real Input Scene & Shared Backbone + FPN */}
          <rect x="12" y="30" width="166" height="260" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="95" y="47" textAnchor="middle" className="fill-slate-900 text-[10px] font-semibold">
            1. Real Scene &amp; Backbone
          </text>

          <g clipPath="url(#clip-det-scene)">
            <image
              href="/src/assets/images/cv_sample_architecture_1796134725609.jpg"
              x="-1"
              y="-94"
              width="300"
              height="300"
              preserveAspectRatio="xMidYMid slice"
            />
            {/* Tree Bounding Box */}
            <rect x="33" y="95" width="49" height="78" fill="none" stroke="#0d9488" strokeWidth="1.8" />
            <rect x="33" y="84" width="46" height="11" rx="2" fill="#0d9488" />
            <text x="56" y="92" textAnchor="middle" className="fill-white text-[7.3px] font-mono font-bold">
              Tree 0.96
            </text>

            {/* Pedestrian Bounding Box */}
            <rect x="84" y="151" width="28" height="26" fill="none" stroke="#2563eb" strokeWidth="1.8" />
            <rect x="84" y="140" width="52" height="11" rx="2" fill="#2563eb" />
            <text x="110" y="148" textAnchor="middle" className="fill-white text-[7.3px] font-mono font-bold">
              Person 0.91
            </text>
          </g>
          <rect x="23" y="56" width="144" height="144" rx="5" fill="none" stroke="#64748b" strokeWidth="1.1" />

          {/* Shared Backbone + FPN */}
          <rect x="23" y="208" width="144" height="36" rx="5" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.2" />
          <text x="95" y="223" textAnchor="middle" className="fill-indigo-950 text-[8.8px] font-semibold">
            CNN Backbone + FPN
          </text>
          <text x="95" y="236" textAnchor="middle" className="fill-indigo-800 text-[7.6px] font-mono">
            Multi-scale maps (P3–P5)
          </text>

          <text x="95" y="262" textAnchor="middle" className="fill-slate-700 text-[8px] font-medium">
            Predicts class c + (x, y, w, h)
          </text>
          <text x="95" y="275" textAnchor="middle" className="fill-slate-600 text-[7.8px]">
            for multiple objects per frame
          </text>

          {/* Symmetric Blue (1 -> 2A) & Green/Teal (1 -> 2B) Orthogonal Arrows */}
          <path
            d="M 178 146 L 188 146 Q 194 146 194 140 L 194 98 Q 194 92 200 92 L 207 92"
            fill="none"
            stroke="#2563eb"
            strokeWidth="1.7"
            markerEnd="url(#arrow-det-blue)"
          />
          <text x="194" y="163" textAnchor="middle" className="fill-indigo-900 text-[7.5px] font-semibold">
            FPN
          </text>
          <path
            d="M 178 174 L 188 174 Q 194 174 194 180 L 194 222 Q 194 228 200 228 L 207 228"
            fill="none"
            stroke="#0d9488"
            strokeWidth="1.7"
            markerEnd="url(#arrow-det-teal)"
          />

          {/* Column 2A: Two-Stage Detector (Faster R-CNN) */}
          <rect x="210" y="30" width="344" height="124" rx="8" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.3" />
          <text x="223" y="47" className="fill-blue-950 text-[10px] font-semibold">
            2A. Two-Stage (Faster R-CNN) — Coarse Proposal → Fine Refine
          </text>

          {/* Step 1: RPN with Real Image + Candidate Anchor Boxes */}
          <rect x="223" y="56" width="94" height="74" rx="5" fill="#ffffff" stroke="#60a5fa" strokeWidth="1.1" />
          <text x="270" y="68" textAnchor="middle" className="fill-blue-950 text-[8.5px] font-semibold">
            1. RPN
          </text>
          <g clipPath="url(#clip-det-rpn)">
            <image
              href="/src/assets/images/cv_sample_architecture_1796134725609.jpg"
              x="234"
              y="4"
              width="112"
              height="112"
              preserveAspectRatio="xMidYMid slice"
            />
            {/* Candidate RPN anchor proposals over real objects */}
            <rect x="247" y="76" width="18" height="25" fill="none" stroke="#38bdf8" strokeWidth="1" strokeDasharray="2 1.2" />
            <rect x="250" y="79" width="16" height="22" fill="none" stroke="#fbbf24" strokeWidth="1" strokeDasharray="2 1.2" />
            <rect x="266" y="92" width="13" height="11" fill="none" stroke="#60a5fa" strokeWidth="1" strokeDasharray="2 1.2" />
          </g>
          <rect x="243" y="73" width="54" height="32" rx="2.5" fill="none" stroke="#64748b" strokeWidth="0.8" />
          <text x="270" y="115" textAnchor="middle" className="fill-slate-700 text-[7.3px]">
            Anchor proposals
          </text>
          <text x="270" y="125" textAnchor="middle" className="fill-blue-800 text-[7.2px] font-mono">
            ~2,000 RoIs
          </text>

          <line x1="319" y1="93" x2="333" y2="93" stroke="#2563eb" strokeWidth="1.3" markerEnd="url(#arrow-det-blue)" />

          {/* Step 2: RoIAlign with Real Cropped Tree inside 3x3 Grid */}
          <rect x="335" y="56" width="94" height="74" rx="5" fill="#ffffff" stroke="#60a5fa" strokeWidth="1.1" />
          <text x="382" y="68" textAnchor="middle" className="fill-blue-950 text-[8.5px] font-semibold">
            2. RoIAlign
          </text>
          <g clipPath="url(#clip-det-roi)">
            <image
              href="/src/assets/images/cv_sample_architecture_1796134725609.jpg"
              x="356"
              y="-5"
              width="124"
              height="124"
              preserveAspectRatio="xMidYMid slice"
            />
            {/* 3x3 RoIAlign grid lines & bilinear sample dots */}
            {[1, 2].map((i) => (
              <g key={i}>
                <line x1={365 + i * 11.3} y1="72" x2={365 + i * 11.3} y2="106" stroke="#ffffff" strokeWidth="0.85" opacity="0.85" />
                <line x1="365" y1={72 + i * 11.3} x2="399" y2={72 + i * 11.3} stroke="#ffffff" strokeWidth="0.85" opacity="0.85" />
              </g>
            ))}
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => (
                <circle
                  key={`${r}-${c}`}
                  cx={370.6 + c * 11.3}
                  cy={77.6 + r * 11.3}
                  r="1.3"
                  fill="#93c5fd"
                  stroke="#1e3a8a"
                  strokeWidth="0.5"
                />
              ))
            )}
          </g>
          <rect x="365" y="72" width="34" height="34" rx="2.5" fill="none" stroke="#2563eb" strokeWidth="1.1" />
          <text x="382" y="115" textAnchor="middle" className="fill-slate-700 text-[7.3px]">
            Pools each RoI
          </text>
          <text x="382" y="125" textAnchor="middle" className="fill-blue-800 text-[7.2px] font-mono">
            fixed 7×7 grid
          </text>

          <line x1="431" y1="93" x2="445" y2="93" stroke="#2563eb" strokeWidth="1.3" markerEnd="url(#arrow-det-blue)" />

          {/* Step 3: Box + Class Heads */}
          <rect x="447" y="56" width="94" height="74" rx="5" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.2" />
          <text x="494" y="72" textAnchor="middle" className="fill-blue-950 text-[8.5px] font-semibold">
            3. Dual Heads
          </text>
          <text x="494" y="89" textAnchor="middle" className="fill-slate-800 text-[7.6px]">
            Class Softmax
          </text>
          <text x="494" y="102" textAnchor="middle" className="fill-slate-800 text-[7.6px]">
            Box Δ(x, y, w, h)
          </text>
          <text x="494" y="121" textAnchor="middle" className="fill-blue-900 text-[7.3px] font-mono font-semibold">
            Per-RoI refine
          </text>

          <text x="382" y="145" textAnchor="middle" className="fill-blue-900 text-[8px] font-semibold">
            High localization precision (excels on small &amp; overlapping objects)
          </text>

          {/* Column 2B: Single-Stage Detector (YOLO / SSD) */}
          <rect x="210" y="166" width="344" height="124" rx="8" fill="#f0fdfa" stroke="#0d9488" strokeWidth="1.3" />
          <text x="223" y="183" className="fill-teal-950 text-[10px] font-semibold">
            2B. Single-Stage (YOLO / FPN) — Direct Dense Grid Regression
          </text>

          {/* Step 1: S x S Grid over Real Image */}
          <rect x="223" y="192" width="94" height="74" rx="5" fill="#ffffff" stroke="#5eead4" strokeWidth="1.1" />
          <text x="270" y="204" textAnchor="middle" className="fill-teal-950 text-[8.5px] font-semibold">
            1. S × S Grid
          </text>
          <g clipPath="url(#clip-det-yolo)">
            <image
              href="/src/assets/images/cv_sample_architecture_1796134725609.jpg"
              x="234"
              y="140"
              width="112"
              height="112"
              preserveAspectRatio="xMidYMid slice"
            />
            {/* Highlight active object-center cells */}
            <rect x="256.5" y="220.3" width="13.5" height="11.3" fill="#14b8a6" fillOpacity="0.38" />
            <rect x="270" y="231.6" width="13.5" height="11.3" fill="#3b82f6" fillOpacity="0.4" />
            {/* 4x3 grid overlay */}
            {[1, 2, 3].map((c) => (
              <line key={`yc-${c}`} x1={243 + c * 13.5} y1="209" x2={243 + c * 13.5} y2="243" stroke="#ffffff" strokeWidth="0.7" opacity="0.85" />
            ))}
            {[1, 2].map((r) => (
              <line key={`yr-${r}`} x1="243" y1={209 + r * 11.33} x2="297" y2={209 + r * 11.33} stroke="#ffffff" strokeWidth="0.7" opacity="0.85" />
            ))}
            {/* Center dots */}
            <circle cx="263.2" cy="226" r="1.9" fill="#5eead4" stroke="#042f2e" strokeWidth="0.6" />
            <circle cx="276.7" cy="237.2" r="1.9" fill="#93c5fd" stroke="#1e3a8a" strokeWidth="0.6" />
          </g>
          <rect x="243" y="209" width="54" height="34" rx="2.5" fill="none" stroke="#0d9488" strokeWidth="1" />
          <text x="270" y="252" textAnchor="middle" className="fill-slate-700 text-[7.3px]">
            Cell owns center
          </text>
          <text x="270" y="261.5" textAnchor="middle" className="fill-teal-800 text-[7.2px] font-mono">
            no RPN stage
          </text>

          <line x1="319" y1="229" x2="333" y2="229" stroke="#0d9488" strokeWidth="1.3" markerEnd="url(#arrow-det-teal)" />

          {/* Step 2: Dense Conv Heads with FPN P3/P5 Image Grids */}
          <rect x="335" y="192" width="94" height="74" rx="5" fill="#ffffff" stroke="#5eead4" strokeWidth="1.1" />
          <text x="382" y="204" textAnchor="middle" className="fill-teal-950 text-[8.5px] font-semibold">
            2. FPN Heads
          </text>
          {/* P3 Fine Grid over Image */}
          <g clipPath="url(#clip-det-fpn3)">
            <image
              href="/src/assets/images/cv_sample_architecture_1796134725609.jpg"
              x="345"
              y="175"
              width="62"
              height="62"
              preserveAspectRatio="xMidYMid slice"
            />
            {[1, 2, 3].map((i) => (
              <g key={i}>
                <line x1={350 + i * 7} y1="211" x2={350 + i * 7} y2="233" stroke="#ffffff" strokeWidth="0.55" opacity="0.8" />
                <line x1="350" y1={211 + i * 5.5} x2="378" y2={211 + i * 5.5} stroke="#ffffff" strokeWidth="0.55" opacity="0.8" />
              </g>
            ))}
          </g>
          <rect x="350" y="211" width="28" height="22" rx="2" fill="none" stroke="#0d9488" strokeWidth="0.9" />

          {/* P5 Coarse Grid over Image */}
          <g clipPath="url(#clip-det-fpn5)">
            <image
              href="/src/assets/images/cv_sample_architecture_1796134725609.jpg"
              x="381"
              y="175"
              width="62"
              height="62"
              preserveAspectRatio="xMidYMid slice"
            />
            <line x1="400" y1="211" x2="400" y2="233" stroke="#ffffff" strokeWidth="0.7" opacity="0.85" />
            <line x1="386" y1="222" x2="414" y2="222" stroke="#ffffff" strokeWidth="0.7" opacity="0.85" />
          </g>
          <rect x="386" y="211" width="28" height="22" rx="2" fill="none" stroke="#0d9488" strokeWidth="0.9" />

          <text x="364" y="242" textAnchor="middle" className="fill-teal-900 text-[7px] font-mono">P3</text>
          <text x="400" y="242" textAnchor="middle" className="fill-teal-900 text-[7px] font-mono">P5</text>
          <text x="382" y="253" textAnchor="middle" className="fill-slate-700 text-[7.2px]">
            3×3 + 1×1 convs
          </text>
          <text x="382" y="262" textAnchor="middle" className="fill-teal-800 text-[7.1px] font-mono">
            small → large
          </text>

          <line x1="431" y1="229" x2="445" y2="229" stroke="#0d9488" strokeWidth="1.3" markerEnd="url(#arrow-det-teal)" />

          {/* Step 3: Direct Tensor Output */}
          <rect x="447" y="192" width="94" height="74" rx="5" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.2" />
          <text x="494" y="208" textAnchor="middle" className="fill-teal-950 text-[8.5px] font-semibold">
            3. 1-Pass Out
          </text>
          <text x="494" y="225" textAnchor="middle" className="fill-slate-800 text-[7.6px] font-mono">
            (x, y, w, h)
          </text>
          <text x="494" y="238" textAnchor="middle" className="fill-slate-800 text-[7.6px] font-mono">
            + obj conf
          </text>
          <text x="494" y="255" textAnchor="middle" className="fill-teal-900 text-[7.3px] font-mono font-semibold">
            + K class probs
          </text>

          <text x="382" y="281" textAnchor="middle" className="fill-teal-900 text-[8px] font-semibold">
            Real-time single forward pass (&gt; 60 FPS on modern GPUs / edge)
          </text>

          {/* Arrows into Stage 3 */}
          <line x1="555" y1="93" x2="572" y2="93" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-det-slate)" />
          <line x1="555" y1="229" x2="572" y2="229" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-det-slate)" />

          {/* Column 3: IoU & NMS Post-Processing */}
          <rect x="574" y="30" width="154" height="260" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="651" y="47" textAnchor="middle" className="fill-slate-900 text-[10px] font-semibold">
            3. IoU &amp; NMS Output
          </text>

          {/* IoU Visual Box over Real Tree */}
          <rect x="584" y="56" width="134" height="92" rx="6" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1" />
          <text x="651" y="69" textAnchor="middle" className="fill-amber-950 text-[8.8px] font-semibold">
            IoU Overlap Metric
          </text>

          <g clipPath="url(#clip-det-iou)">
            <image
              href="/src/assets/images/cv_sample_architecture_1796134725609.jpg"
              x="583"
              y="-6"
              width="130"
              height="130"
              preserveAspectRatio="xMidYMid slice"
            />
            {/* Shaded intersection B_p ∩ B_gt */}
            <rect x="603" y="81" width="18" height="27" fill="#34d399" fillOpacity="0.38" />
            {/* GT and Predicted boxes */}
            <rect x="598" y="77" width="23" height="31" fill="none" stroke="#10b981" strokeWidth="1.6" />
            <rect x="603" y="81" width="23" height="29" fill="none" stroke="#3b82f6" strokeWidth="1.4" strokeDasharray="2.5 1.5" />
          </g>
          <rect x="592" y="75" width="48" height="36" rx="2.5" fill="none" stroke="#d97706" strokeWidth="0.9" />

          <text x="647" y="86" className="fill-emerald-800 text-[7.4px] font-mono font-semibold">
            B_gt (GT)
          </text>
          <text x="647" y="97" className="fill-blue-700 text-[7.4px] font-mono font-semibold">
            B_p (Pred)
          </text>
          <text x="647" y="108" className="fill-slate-700 text-[7.2px]">
            TP if ≥ 0.5
          </text>

          <line x1="594" y1="118" x2="708" y2="118" stroke="#fde68a" strokeWidth="0.9" />
          <text x="651" y="131" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[8.2px]">
            IoU = <tspan fontStyle="italic">Area</tspan>(B<tspan dy="2" fontSize="6">p</tspan><tspan dy="-2">∩B</tspan><tspan dy="2" fontSize="6">gt</tspan><tspan dy="-2">) / </tspan>
            <tspan fontStyle="italic">Area</tspan>(B<tspan dy="2" fontSize="6">p</tspan><tspan dy="-2">∪B</tspan><tspan dy="2" fontSize="6">gt</tspan><tspan dy="-2">)</tspan>
          </text>
          <text x="651" y="142" textAnchor="middle" className="fill-slate-600 text-[7px]">
            0 (disjoint) → 1 (exact overlap)
          </text>

          <line x1="651" y1="148" x2="651" y2="158" stroke="#475569" strokeWidth="1.3" markerEnd="url(#arrow-det-slate)" />

          {/* NMS Box over Real Tree */}
          <rect x="584" y="160" width="134" height="120" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="1.1" />
          <text x="651" y="174" textAnchor="middle" className="fill-emerald-950 text-[8.8px] font-semibold">
            Non-Max Suppression
          </text>

          <g clipPath="url(#clip-det-nms)">
            <image
              href="/src/assets/images/cv_sample_architecture_1796134725609.jpg"
              x="583"
              y="101"
              width="130"
              height="130"
              preserveAspectRatio="xMidYMid slice"
            />
            {/* Suppressed boxes vs Winner */}
            <rect x="595" y="185" width="23" height="30" fill="none" stroke="#e2e8f0" strokeWidth="1.1" strokeDasharray="2 1.5" />
            <rect x="603" y="188" width="24" height="29" fill="none" stroke="#fbbf24" strokeWidth="1.2" strokeDasharray="2 1.5" />
            <rect x="598" y="184" width="23" height="31" fill="none" stroke="#10b981" strokeWidth="1.8" />
          </g>
          <rect x="592" y="182" width="48" height="36" rx="2.5" fill="none" stroke="#059669" strokeWidth="0.9" />

          <text x="647" y="193" className="fill-emerald-800 text-[7.6px] font-mono font-bold">
            ✓ 0.96 Keep
          </text>
          <text x="647" y="205" className="fill-amber-700 text-[7.3px] font-mono">
            ✗ 0.78 Drop
          </text>
          <text x="647" y="217" className="fill-slate-500 text-[7.3px] font-mono">
            ✗ 0.61 Drop
          </text>

          <text x="592" y="239" className="fill-slate-800 text-[7.6px]">
            1. Rank boxes by score
          </text>
          <text x="592" y="253" className="fill-slate-800 text-[7.6px]">
            2. Drop overlaps w/ IoU &gt; τ
          </text>
          <text x="592" y="267" className="fill-emerald-900 text-[7.6px] font-semibold">
            3. Score w/ mAP @ 0.5:0.95
          </text>
        </svg>
      );

    case 'unet-architecture':
      return (
        <svg viewBox="0 0 740 300" className="w-full h-full">
          <defs>
            <marker id="arrow-unet-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
            <marker id="arrow-unet-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#2563eb" />
            </marker>
            <marker id="arrow-unet-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0d9488" />
            </marker>
            <marker id="arrow-unet-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#059669" />
            </marker>
            <marker id="arrow-unet-skip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#64748b" />
            </marker>
            <marker id="arrow-unet-indigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#4f46e5" />
            </marker>
            <clipPath id="clip-seg-in">
              <rect x="23" y="56" width="114" height="114" rx="5" />
            </clipPath>
            <clipPath id="clip-seg-sem">
              <rect x="575" y="50" width="58" height="60" rx="4" />
            </clipPath>
            <clipPath id="clip-seg-inst">
              <rect x="575" y="142" width="58" height="60" rx="4" />
            </clipPath>
          </defs>

          <text x="370" y="19" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Semantic &amp; Instance Segmentation: U-Net Skip Flow &amp; Pixel Masks
          </text>

          {/* Column 1: Real Input Image */}
          <rect x="12" y="30" width="136" height="178" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="80" y="47" textAnchor="middle" className="fill-slate-900 text-[10px] font-semibold">
            1. Input Image
          </text>
          <image
            href="/src/assets/images/cv_sample_architecture_1796134725609.jpg"
            x="4"
            y="-66"
            width="240"
            height="240"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#clip-seg-in)"
          />
          <rect x="23" y="56" width="114" height="114" rx="5" fill="none" stroke="#64748b" strokeWidth="1.1" />
          <text x="80" y="185" textAnchor="middle" className="fill-slate-900 text-[8.8px] font-mono font-semibold">
            H × W × 3 (RGB)
          </text>
          <text x="80" y="198" textAnchor="middle" className="fill-slate-600 text-[7.8px]">
            Classify every pixel (i, j)
          </text>

          {/* Arrow 1 -> 2 */}
          <line x1="150" y1="76" x2="164" y2="76" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-unet-slate)" />

          {/* Column 2: U-Net Encoder–Decoder Architecture */}
          <rect x="166" y="30" width="368" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="350" y="47" textAnchor="middle" className="fill-slate-900 text-[10px] font-semibold">
            2. U-Net Encoder–Decoder (Context &quot;What&quot; + Skips &quot;Where&quot;)
          </text>

          {/* Enc 1 */}
          <rect x="175" y="60" width="88" height="32" rx="5" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.3" />
          <text x="219" y="74" textAnchor="middle" className="fill-blue-950 text-[8.8px] font-semibold">
            Enc 1 (64)
          </text>
          <text x="219" y="86" textAnchor="middle" className="fill-blue-800 text-[7.4px] font-mono">
            H×W Conv 3×3 ×2
          </text>

          {/* Dec 1 */}
          <rect x="437" y="60" width="88" height="32" rx="5" fill="#ecfdf5" stroke="#059669" strokeWidth="1.3" />
          <text x="481" y="74" textAnchor="middle" className="fill-emerald-950 text-[8.8px] font-semibold">
            Dec 1 (64 → K)
          </text>
          <text x="481" y="86" textAnchor="middle" className="fill-emerald-800 text-[7.4px] font-mono">
            H×W + 1×1 Mask
          </text>

          {/* Skip 1 */}
          <line x1="263" y1="76" x2="433" y2="76" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#arrow-unet-skip)" />
          <text x="350" y="70" textAnchor="middle" className="fill-slate-700 text-[8px] font-semibold">
            Skip Concat ⊕ (Fine Edges)
          </text>

          {/* Enc 2 */}
          <rect x="209" y="110" width="88" height="32" rx="5" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.3" />
          <text x="253" y="124" textAnchor="middle" className="fill-blue-950 text-[8.8px] font-semibold">
            Enc 2 (128)
          </text>
          <text x="253" y="136" textAnchor="middle" className="fill-blue-800 text-[7.4px] font-mono">
            (H/2)×(W/2) Pool↓
          </text>

          {/* Dec 2 */}
          <rect x="403" y="110" width="88" height="32" rx="5" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.3" />
          <text x="447" y="124" textAnchor="middle" className="fill-teal-950 text-[8.8px] font-semibold">
            Dec 2 (128)
          </text>
          <text x="447" y="136" textAnchor="middle" className="fill-teal-800 text-[7.4px] font-mono">
            (H/2) UpConv↑
          </text>

          {/* Skip 2 */}
          <line x1="297" y1="126" x2="399" y2="126" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#arrow-unet-skip)" />
          <text x="350" y="120" textAnchor="middle" className="fill-slate-700 text-[7.8px] font-semibold">
            Skip Concat ⊕
          </text>

          {/* Bottleneck */}
          <rect x="290" y="160" width="120" height="34" rx="5" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
          <text x="350" y="175" textAnchor="middle" className="fill-amber-950 text-[9px] font-semibold">
            Bottleneck (512)
          </text>
          <text x="350" y="187" textAnchor="middle" className="fill-amber-800 text-[7.4px] font-mono">
            (H/8)×(W/8) Semantic &quot;What&quot;
          </text>

          {/* Downsampling & Upsampling U-Path Arrows */}
          <line x1="219" y1="92" x2="234" y2="108" stroke="#2563eb" strokeWidth="1.6" markerEnd="url(#arrow-unet-blue)" />
          <line x1="253" y1="142" x2="287" y2="169" stroke="#2563eb" strokeWidth="1.6" markerEnd="url(#arrow-unet-blue)" />
          <line x1="413" y1="169" x2="445" y2="144" stroke="#0d9488" strokeWidth="1.6" markerEnd="url(#arrow-unet-teal)" />
          <line x1="464" y1="110" x2="479" y2="94" stroke="#059669" strokeWidth="1.6" markerEnd="url(#arrow-unet-emerald)" />

          {/* Two Separate Color-Coded Arrows from Stage 2 -> 3A (Teal) & 3B (Indigo) */}
          <path
            d="M 534 70 L 563 70"
            fill="none"
            stroke="#0d9488"
            strokeWidth="1.7"
            markerEnd="url(#arrow-unet-teal)"
          />
          <path
            d="M 534 86 L 544 86 Q 550 86 550 92 L 550 159 Q 550 165 556 165 L 563 165"
            fill="none"
            stroke="#4f46e5"
            strokeWidth="1.7"
            markerEnd="url(#arrow-unet-indigo)"
          />

          {/* Column 3A: Semantic Segmentation Output */}
          <rect x="566" y="30" width="162" height="84" rx="8" fill="#f0fdfa" stroke="#0d9488" strokeWidth="1.2" />
          <text x="647" y="44" textAnchor="middle" className="fill-teal-950 text-[9.2px] font-semibold">
            3A. Semantic Mask (Class/px)
          </text>
          <g clipPath="url(#clip-seg-sem)">
            <image
              href="/src/assets/images/cv_sample_architecture_1796134725609.jpg"
              x="565"
              y="-14"
              width="126"
              height="126"
              preserveAspectRatio="xMidYMid slice"
            />
            {/* Semantic Tree Mask (emerald/teal) */}
            <ellipse cx="589" cy="79" rx="9.5" ry="12.5" fill="#14b8a6" fillOpacity="0.62" stroke="#0f766e" strokeWidth="0.9" />
            <rect x="588" y="90" width="2.2" height="9" fill="#14b8a6" fillOpacity="0.7" />
            {/* Semantic Person Mask — ALL instances share SAME blue class */}
            <rect x="600" y="88" width="13" height="12" rx="2.5" fill="#2563eb" fillOpacity="0.68" stroke="#1d4ed8" strokeWidth="0.8" />
            <rect x="577.5" y="89.5" width="6.5" height="9.5" rx="2" fill="#2563eb" fillOpacity="0.68" stroke="#1d4ed8" strokeWidth="0.8" />
          </g>
          <rect x="575" y="50" width="58" height="60" rx="4" fill="none" stroke="#0d9488" strokeWidth="1.1" />
          <text x="640" y="62" className="fill-slate-800 text-[7.6px]">
            • Same class =
          </text>
          <text x="640" y="72" className="fill-slate-800 text-[7.6px]">
            {'  same mask color'}
          </text>
          <text x="640" y="85" className="fill-blue-800 text-[7.6px] font-semibold">
            • All people share
          </text>
          <text x="640" y="95" className="fill-blue-800 text-[7.6px] font-semibold">
            {'  "Person" label'}
          </text>
          <text x="640" y="107" className="fill-teal-900 text-[7.3px] font-mono">
            Out: H×W×K
          </text>

          {/* Column 3B: Instance Segmentation Output */}
          <rect x="566" y="122" width="162" height="86" rx="8" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.2" />
          <text x="647" y="136" textAnchor="middle" className="fill-indigo-950 text-[9.2px] font-semibold">
            3B. Instance Mask (Obj + px)
          </text>
          <g clipPath="url(#clip-seg-inst)">
            <image
              href="/src/assets/images/cv_sample_architecture_1796134725609.jpg"
              x="565"
              y="78"
              width="126"
              height="126"
              preserveAspectRatio="xMidYMid slice"
            />
            {/* Instance Tree Mask */}
            <ellipse cx="589" cy="171" rx="9.5" ry="12.5" fill="#10b981" fillOpacity="0.6" stroke="#059669" strokeWidth="0.9" />
            {/* Distinct Instance Colors for Individual People */}
            <rect x="577.5" y="181" width="6" height="9.5" rx="1.5" fill="#8b5cf6" fillOpacity="0.72" stroke="#ffffff" strokeWidth="0.5" />
            <rect x="600" y="181" width="4.2" height="10" rx="1.2" fill="#ef4444" fillOpacity="0.78" stroke="#ffffff" strokeWidth="0.5" />
            <rect x="604.3" y="180" width="4.2" height="11" rx="1.2" fill="#f59e0b" fillOpacity="0.78" stroke="#ffffff" strokeWidth="0.5" />
            <rect x="609" y="181.5" width="4" height="9.5" rx="1.2" fill="#3b82f6" fillOpacity="0.78" stroke="#ffffff" strokeWidth="0.5" />
          </g>
          <rect x="575" y="142" width="58" height="60" rx="4" fill="none" stroke="#4f46e5" strokeWidth="1.1" />
          <text x="640" y="154" className="fill-slate-800 text-[7.6px]">
            • Separates each
          </text>
          <text x="640" y="164" className="fill-slate-800 text-[7.6px]">
            {'  object instance'}
          </text>
          <text x="640" y="177" className="fill-indigo-900 text-[7.6px] font-semibold">
            • P1, P2, P3 get
          </text>
          <text x="640" y="187" className="fill-indigo-900 text-[7.6px] font-semibold">
            {'  unique IDs'}
          </text>
          <text x="640" y="199" className="fill-slate-700 text-[7.3px] font-mono">
            Mask R-CNN
          </text>

          {/* Bottom Left Card: Skip Connections & Boundary Precision */}
          <rect x="12" y="218" width="352" height="72" rx="7" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.1" />
          <text x="24" y="235" className="fill-slate-900 text-[9.6px] font-semibold">
            Why Skip Concatenations (⊕) Are Essential
          </text>
          <text x="24" y="252" className="fill-slate-700 text-[8.4px]">
            • Encoder pooling captures global context (&quot;what&quot;) but blurs edges
          </text>
          <text x="24" y="266" className="fill-slate-700 text-[8.4px]">
            • Skip concatenation injects high-res encoder features (&quot;where&quot;) into decoder
          </text>
          <text x="24" y="280" className="fill-slate-600 text-[8.1px]">
            • Recovers crisp 1-pixel boundaries on thin structures &amp; foreground silhouettes
          </text>

          {/* Bottom Right Card: Dice + Cross-Entropy Region Loss */}
          <rect x="376" y="218" width="352" height="72" rx="7" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.1" />
          <text x="388" y="235" className="fill-amber-950 text-[9.6px] font-semibold">
            Pixel-Level Loss: Cross-Entropy + Dice Overlap
          </text>
          <text x="552" y="255" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[9.8px]">
            <tspan fontStyle="italic">L</tspan><tspan dy="2" fontSize="6.5">Dice</tspan><tspan dy="-2"> = 1 − (2 Σ </tspan>
            <tspan fontStyle="italic">p</tspan><tspan dy="2" fontSize="6.5">ij</tspan><tspan dy="-2"> </tspan>
            <tspan fontStyle="italic">y</tspan><tspan dy="2" fontSize="6.5">ij</tspan><tspan dy="-2"> + ε) / (Σ </tspan>
            <tspan fontStyle="italic">p</tspan><tspan dy="2" fontSize="6.5">ij</tspan><tspan dy="-2"> + Σ </tspan>
            <tspan fontStyle="italic">y</tspan><tspan dy="2" fontSize="6.5">ij</tspan><tspan dy="-2"> + ε)</tspan>
          </text>
          <text x="388" y="271" className="fill-slate-800 text-[8.3px]">
            • Optimizes F₁ mask overlap directly (L_Seg = L_CE + L_Dice)
          </text>
          <text x="388" y="283" className="fill-amber-900 text-[8px] font-medium">
            • Prevents background dominance when foreground objects occupy small areas
          </text>
        </svg>
      );

    case 'grad-cam-pipeline':
      return (
        <svg viewBox="0 0 740 300" className="w-full h-full">
          <defs>
            <marker id="arrow-gcam-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
            <marker id="arrow-gcam-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#d97706" />
            </marker>
            <clipPath id="clip-gcam-in">
              <rect x="25" y="54" width="88" height="88" rx="5" />
            </clipPath>
            <clipPath id="clip-gcam-ak">
              <rect x="158" y="66" width="56" height="56" rx="4" />
            </clipPath>
            <clipPath id="clip-gcam-out">
              <rect x="554" y="86" width="92" height="92" rx="5" />
            </clipPath>

            {/* Real spatial conv activation filter accent for A^k */}
            <filter id="gcam-conv-ak" colorInterpolationFilters="sRGB">
              <feConvolveMatrix
                order="3"
                kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1"
                preserveAlpha="true"
                edgeMode="duplicate"
                result="edges"
              />
              <feColorMatrix
                in="edges"
                type="matrix"
                values="0.25 0.25 0.25 0 0.04  0.85 1.35 0.65 0 0.08  1.45 1.85 1.25 0 0.16  0 0 0 1 0"
              />
            </filter>

            {/* Grad-CAM Thermal Overlay Gradients */}
            <radialGradient id="gcam-heat-face" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.86" />
              <stop offset="36%" stopColor="#f97316" stopOpacity="0.72" />
              <stop offset="68%" stopColor="#facc15" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="gcam-heat-ear" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#facc15" stopOpacity="0.58" />
              <stop offset="60%" stopColor="#4ade80" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="gcam-colorbar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="28%" stopColor="#f97316" />
              <stop offset="55%" stopColor="#facc15" />
              <stop offset="80%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>

          <text x="370" y="19" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Visualization &amp; Interpretation of CNNs: Grad-CAM Saliency Flow
          </text>

          {/* Stage 1: Real Input Image & Target Logit y^c */}
          <rect x="12" y="30" width="114" height="178" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="69" y="47" textAnchor="middle" className="fill-slate-900 text-[9.6px] font-semibold">
            1. Input &amp; Logit{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">y</tspan>
            <tspan dy="-3" fontSize="6.8" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">c</tspan>
          </text>
          <image
            href="/src/assets/images/cv_sample_cat_1796134725936.jpg"
            x="25"
            y="54"
            width="88"
            height="88"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#clip-gcam-in)"
          />
          <rect x="25" y="54" width="88" height="88" rx="5" fill="none" stroke="#64748b" strokeWidth="1.1" />
          <text x="69" y="157" textAnchor="middle" className="fill-slate-900 text-[8.4px] font-mono font-semibold">
            224 × 224 × 3
          </text>
          <text x="69" y="171" textAnchor="middle" className="fill-slate-600 text-[7.5px]">
            Forward CNN Pass
          </text>
          <rect x="22" y="178" width="94" height="20" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.9" />
          <text x="69" y="191" textAnchor="middle" className="fill-emerald-800 text-[7.8px] font-semibold">
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">y</tspan>
            <tspan dy="-2.5" fontSize="5.8" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">c</tspan>
            <tspan dy="2.5"> (tabby) = +6.4</tspan>
          </text>

          {/* Flow Arrow 1 -> 2 */}
          <line x1="128" y1="106" x2="145" y2="106" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-gcam-slate)" />
          <text x="136.5" y="97" textAnchor="middle" className="fill-slate-600 text-[7px] font-semibold">
            Conv
          </text>

          {/* Stage 2: Final Conv Feature Maps A^k */}
          <rect x="148" y="30" width="170" height="178" rx="8" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.3" />
          <text x="233" y="47" textAnchor="middle" className="fill-blue-950 text-[9.6px] font-semibold">
            2. Final Conv Maps{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">A</tspan>
            <tspan dy="-3" fontSize="6.8" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">k</tspan>
          </text>

          {/* Stacked spatial feature slices */}
          <rect x="166" y="58" width="56" height="56" rx="4" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="0.9" />
          <rect x="162" y="62" width="56" height="56" rx="4" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="0.9" />
          <rect x="158" y="66" width="56" height="56" rx="4" fill="#0f172a" />
          <g clipPath="url(#clip-gcam-ak)">
            <image
              href="/src/assets/images/cv_sample_cat_1796134725936.jpg"
              x="158"
              y="66"
              width="56"
              height="56"
              preserveAspectRatio="xMidYMid slice"
              filter="url(#gcam-conv-ak)"
            />
            {[1, 2, 3, 4, 5, 6].map((g) => (
              <g key={g}>
                <line x1={158 + g * 8} y1="66" x2={158 + g * 8} y2="122" stroke="#dbeafe" strokeWidth="0.4" opacity="0.45" />
                <line x1="158" y1={66 + g * 8} x2="214" y2={66 + g * 8} stroke="#dbeafe" strokeWidth="0.4" opacity="0.45" />
              </g>
            ))}
            {/* Active channel k=4 face region */}
            <rect x="171" y="83" width="30" height="22" rx="2" fill="none" stroke="#facc15" strokeWidth="1.2" />
          </g>
          <rect x="158" y="66" width="56" height="56" rx="4" fill="none" stroke="#2563eb" strokeWidth="1.2" />
          <text x="186" y="135" textAnchor="middle" className="fill-blue-950 text-[8px] font-mono font-semibold">
            7 × 7 × K
          </text>

          {/* Channel descriptors beside stack */}
          <text x="226" y="75" className="fill-blue-900 text-[7.6px] font-semibold">
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">k</tspan>=4: face/eyes ✓
          </text>
          <text x="226" y="89" className="fill-slate-700 text-[7.5px]">
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">k</tspan>=2: fur stripes
          </text>
          <text x="226" y="103" className="fill-slate-600 text-[7.5px]">
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">k</tspan>=1: background
          </text>
          <rect x="226" y="113" width="84" height="32" rx="4" fill="#ffffff" stroke="#93c5fd" strokeWidth="0.9" />
          <text x="268" y="126" textAnchor="middle" className="fill-blue-950 text-[7.6px] font-semibold">
            Spatial &quot;where&quot;
          </text>
          <text x="268" y="138" textAnchor="middle" className="fill-slate-600 text-[7.3px] font-mono">
            7 × 7 grid cells
          </text>

          <rect x="158" y="154" width="152" height="42" rx="5" fill="#ffffff" stroke="#93c5fd" strokeWidth="1" />
          <text x="234" y="170" textAnchor="middle" className="fill-slate-800 text-[8px] font-semibold">
            Retains spatial layout before GAP
          </text>
          <text x="234" y="185" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-blue-900 text-[8.4px]">
            <tspan fontStyle="italic">A</tspan><tspan dy="-3" fontSize="6" fontStyle="italic">k</tspan>
            <tspan dy="3"> ∈ ℝ</tspan><tspan dy="-3" fontSize="6">7×7</tspan>
            <tspan dy="3"> (final conv tensor)</tspan>
          </text>

          {/* Flow Arrow 2 -> 3 */}
          <line x1="320" y1="106" x2="341" y2="106" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-gcam-slate)" />
          <text
            x="331"
            y="96"
            textAnchor="middle"
            fontFamily="Georgia, 'Times New Roman', serif"
            className="fill-slate-700 text-[6px] font-semibold"
          >
            ∂<tspan fontStyle="italic">y</tspan><tspan dy="-2" fontSize="4.5" fontStyle="italic">c</tspan>
            <tspan dy="2">/∂<tspan fontStyle="italic">A</tspan></tspan><tspan dy="-2" fontSize="4.5" fontStyle="italic">k</tspan>
          </text>

          {/* Stage 3: Class Gradient Weights α_k^c */}
          <rect x="344" y="30" width="174" height="178" rx="8" fill="#fff7ed" stroke="#d97706" strokeWidth="1.3" />
          <text x="431" y="47" textAnchor="middle" className="fill-amber-950 text-[9.6px] font-semibold">
            3. Class Gradients{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">α</tspan>
            <tspan dy="2" fontSize="6.8" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">k</tspan>
            <tspan dy="-5" fontSize="6.8" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">c</tspan>
          </text>

          <rect x="354" y="55" width="154" height="27" rx="4" fill="#ffffff" stroke="#f59e0b" strokeWidth="1" />
          <text x="431" y="72" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[8.3px]">
            <tspan fontStyle="italic">α</tspan><tspan dy="2" fontSize="5.8" fontStyle="italic">k</tspan>
            <tspan dy="-5" fontSize="5.8" fontStyle="italic">c</tspan>
            <tspan dy="3"> = (1/</tspan><tspan fontStyle="italic">Z</tspan><tspan>) Σ</tspan>
            <tspan dy="2" fontSize="5.8" fontStyle="italic">i,j</tspan>
            <tspan dy="-2"> (∂<tspan fontStyle="italic">y</tspan></tspan><tspan dy="-3" fontSize="5.8" fontStyle="italic">c</tspan>
            <tspan dy="3">/∂<tspan fontStyle="italic">A</tspan></tspan><tspan dy="2" fontSize="5.6" fontStyle="italic">i,j</tspan>
            <tspan dy="-5" fontSize="5.6" fontStyle="italic">k</tspan><tspan dy="3">)</tspan>
          </text>

          <line x1="431" y1="82" x2="431" y2="95" stroke="#d97706" strokeWidth="1.3" markerEnd="url(#arrow-gcam-amber)" />
          <text x="466" y="92" textAnchor="middle" className="fill-amber-800 text-[7px] font-semibold">
            GAP (7×7)
          </text>

          {/* Channel gradient weight bars */}
          {[
            { ch: '4', desc: '(face)', w: 60, clr: '#d97706', val: '+0.80', vClr: 'fill-amber-900 font-semibold' },
            { ch: '2', desc: '(fur)', w: 28, clr: '#f59e0b', val: '+0.35', vClr: 'fill-slate-700' },
            { ch: '3', desc: '(ears)', w: 18, clr: '#fbbf24', val: '+0.22', vClr: 'fill-slate-700' },
            { ch: '1', desc: '(bg)', w: 11, clr: '#94a3b8', val: '−0.14', vClr: 'fill-slate-500' },
          ].map((row, idx) => {
            const ry = 109 + idx * 16;
            return (
              <g key={row.ch}>
                <text x="354" y={ry} className="fill-slate-800 text-[7.6px] font-medium">
                  <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">k</tspan>={row.ch} {row.desc}
                </text>
                <rect x="406" y={ry - 6.5} width="64" height="7.5" rx="2" fill="#fef3c7" />
                <rect x="406" y={ry - 6.5} width={row.w} height="7.5" rx="2" fill={row.clr} />
                <text x="475" y={ry} className={`${row.vClr} text-[7.6px] font-mono`}>
                  {row.val}
                </text>
              </g>
            );
          })}

          <rect x="354" y="168" width="154" height="28" rx="4" fill="#fef3c7" stroke="#f59e0b" strokeWidth="0.9" />
          <text x="431" y="180" textAnchor="middle" className="fill-amber-950 text-[7.6px] font-semibold">
            Weighted Channel Importance
          </text>
          <text x="431" y="191" textAnchor="middle" className="fill-amber-900 text-[7.3px]">
            Negative weights suppressed by ReLU
          </text>

          {/* Flow Arrow 3 -> 4 */}
          <line x1="520" y1="106" x2="541" y2="106" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-gcam-slate)" />
          <text
            x="531"
            y="96"
            textAnchor="middle"
            fontFamily="Georgia, 'Times New Roman', serif"
            className="fill-slate-700 text-[5.8px] font-semibold"
          >
            ReLU(Σ)
          </text>

          {/* Stage 4: Grad-CAM Saliency Heatmap Overlay */}
          <rect x="544" y="30" width="184" height="178" rx="8" fill="#f0fdfa" stroke="#0d9488" strokeWidth="1.3" />
          <text x="636" y="47" textAnchor="middle" className="fill-teal-950 text-[9.6px] font-semibold">
            4. Saliency Heatmap
          </text>

          <rect x="554" y="55" width="164" height="25" rx="4" fill="#ffffff" stroke="#14b8a6" strokeWidth="1" />
          <text x="636" y="71" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[8.4px]">
            <tspan fontStyle="italic">L</tspan><tspan dy="2" fontSize="5.4">Grad-CAM</tspan>
            <tspan dy="-5" fontSize="5.8" fontStyle="italic">c</tspan>
            <tspan dy="3"> = ReLU( Σ</tspan><tspan dy="2" fontSize="5.6" fontStyle="italic">k</tspan>
            <tspan dy="-2"> </tspan><tspan fontStyle="italic">α</tspan>
            <tspan dy="2" fontSize="5.6" fontStyle="italic">k</tspan>
            <tspan dy="-5" fontSize="5.6" fontStyle="italic">c</tspan>
            <tspan dy="3"> </tspan><tspan fontStyle="italic">A</tspan>
            <tspan dy="-3" fontSize="5.6" fontStyle="italic">k</tspan><tspan dy="3"> )</tspan>
          </text>

          {/* Real cat photo + smooth Grad-CAM thermal overlay */}
          <g clipPath="url(#clip-gcam-out)">
            <image
              href="/src/assets/images/cv_sample_cat_1796134725936.jpg"
              x="554"
              y="86"
              width="92"
              height="92"
              preserveAspectRatio="xMidYMid slice"
            />
            {/* Cool blue low-activation tint across background */}
            <rect x="554" y="86" width="92" height="92" fill="#1d4ed8" fillOpacity="0.22" />
            {/* Ear secondary heat activations */}
            <circle cx="576" cy="105" r="15" fill="url(#gcam-heat-ear)" />
            <circle cx="622" cy="105" r="15" fill="url(#gcam-heat-ear)" />
            {/* Primary strong thermal activation on cat face & eyes */}
            <ellipse cx="600" cy="133" rx="33" ry="29" fill="url(#gcam-heat-face)" />
          </g>
          <rect x="554" y="86" width="92" height="92" rx="5" fill="none" stroke="#0d9488" strokeWidth="1.2" />

          {/* Jet Colorbar & Readout */}
          <text x="659" y="92" textAnchor="middle" className="fill-red-700 text-[6.7px] font-semibold">
            High
          </text>
          <rect x="655" y="96" width="8" height="70" rx="2" fill="url(#gcam-colorbar)" stroke="#94a3b8" strokeWidth="0.6" />
          <text x="659" y="176" textAnchor="middle" className="fill-blue-800 text-[6.7px] font-semibold">
            Low
          </text>

          <text x="670" y="106" className="fill-teal-950 text-[7.8px] font-semibold">
            Peak Focus:
          </text>
          <text x="670" y="118" className="fill-slate-800 text-[7.5px]">
            • Cat face
          </text>
          <text x="670" y="129" className="fill-slate-800 text-[7.5px]">
            • Eyes &amp; nose
          </text>
          <text x="670" y="140" className="fill-slate-800 text-[7.5px]">
            • Ear ridges
          </text>
          <text x="670" y="156" className="fill-teal-900 text-[7.2px] font-mono">
            Upsampled
          </text>
          <text x="670" y="167" className="fill-teal-900 text-[7.2px] font-mono">
            7×7 → 224²
          </text>

          <rect x="554" y="183" width="164" height="17" rx="4" fill="#ccfbf1" stroke="#5eead4" strokeWidth="0.9" />
          <text x="636" y="194.5" textAnchor="middle" className="fill-teal-950 text-[7.5px] font-semibold">
            ✓ Grounded on true tabby cues
          </text>

          {/* Bottom Left Card: Grad-CAM Mathematical Principle */}
          <rect x="12" y="218" width="352" height="72" rx="7" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.1" />
          <text x="24" y="235" className="fill-slate-900 text-[9.6px] font-semibold">
            How Grad-CAM Opens the Black Box
          </text>
          <text x="24" y="251" className="fill-slate-700 text-[8.3px]">
            • Forward pass extracts spatial maps{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">A</tspan>
            <tspan dy="-2.5" fontSize="6" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">k</tspan>
            <tspan dy="2.5"> (7×7×K) preserving object location</tspan>
          </text>
          <text x="24" y="266" className="fill-slate-700 text-[8.3px]">
            • Backward gradients{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">∂y</tspan>
            <tspan dy="-2.5" fontSize="6" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">c</tspan>
            <tspan dy="2.5" fontFamily="Georgia, 'Times New Roman', serif">/∂A</tspan>
            <tspan dy="-2.5" fontSize="6" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">k</tspan>
            <tspan dy="2.5"> are pooled via GAP into channel weights </tspan>
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">α</tspan>
            <tspan dy="2" fontSize="6" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">k</tspan>
            <tspan dy="-4.5" fontSize="6" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">c</tspan>
          </text>
          <text x="24" y="281" className="fill-slate-600 text-[8.1px]">
            • ReLU retains positive class evidence without retraining or altering layers
          </text>

          {/* Bottom Right Card: Debugging Spurious Correlations */}
          <rect x="376" y="218" width="352" height="72" rx="7" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.1" />
          <text x="388" y="235" className="fill-amber-950 text-[9.6px] font-semibold">
            Model Auditing: True Evidence vs. Spurious Shortcuts
          </text>
          <text x="388" y="251" className="fill-emerald-800 text-[8.3px] font-semibold">
            ✓ Reliable CNN: heatmap highlights foreground anatomy (cat face, lesion, defect)
          </text>
          <text x="388" y="266" className="fill-rose-800 text-[8.3px] font-semibold">
            ✗ Spurious Shortcut: heatmap locks onto hospital tags, borders, or watermarks
          </text>
          <text x="388" y="281" className="fill-amber-900 text-[8.1px]">
            • Essential diagnostic check before deploying clinical or industrial vision models
          </text>
        </svg>
      );

    case 'medical-industrial-cv':
      return (
        <svg viewBox="0 0 560 340" className="w-full h-full">
          <text x="280" y="24" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            High-Impact CNN Domains: Medical Diagnostics &amp; Industrial Inspection
          </text>
          <rect x="16" y="42" width="256" height="278" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
          <text x="144" y="66" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold">Medical Imaging (Chest X-Ray)</text>
          <image href="/src/assets/images/cv_sample_xray_1796134726403.jpg" x="28" y="78" width="232" height="206" preserveAspectRatio="xMidYMid slice" />
          <text x="144" y="306" textAnchor="middle" className="fill-teal-800 text-[11px] font-medium">Classification + U-Net Segmentation</text>

          <rect x="288" y="42" width="256" height="278" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
          <text x="416" y="66" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold">Industrial PCB Defect Inspection</text>
          <image href="/src/assets/images/cv_sample_pcb_1796134726722.jpg" x="300" y="78" width="232" height="206" preserveAspectRatio="xMidYMid slice" />
          <text x="416" y="306" textAnchor="middle" className="fill-blue-800 text-[11px] font-medium">Solder &amp; Trace Anomaly Detection</text>
        </svg>
      );

    case 'cnn-vs-vit':
      return (
        <svg viewBox="0 0 740 300" className="w-full h-full">
          <defs>
            <marker id="arrow-lim-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#2563eb" />
            </marker>
            <marker id="arrow-lim-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0d9488" />
            </marker>
            <marker id="arrow-lim-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
            <clipPath id="clip-lim-in">
              <rect x="26" y="56" width="88" height="88" rx="5" />
            </clipPath>
            <clipPath id="clip-lim-cnn">
              <rect x="164" y="52" width="54" height="54" rx="4" />
            </clipPath>
            <clipPath id="clip-lim-vit">
              <rect x="164" y="144" width="54" height="54" rx="4" />
            </clipPath>
            <clipPath id="clip-lim-adv">
              <rect x="554" y="82" width="54" height="54" rx="4" />
            </clipPath>
            <pattern id="adv-noise-pattern" width="6" height="6" patternUnits="userSpaceOnUse">
              <rect x="0" y="0" width="1.4" height="1.4" fill="#f59e0b" fillOpacity="0.45" />
              <rect x="3" y="2" width="1.4" height="1.4" fill="#06b6d4" fillOpacity="0.4" />
              <rect x="1" y="4" width="1.4" height="1.4" fill="#ef4444" fillOpacity="0.38" />
            </pattern>
          </defs>

          <text x="370" y="19" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Limitations &amp; Challenges of CNNs: Locality, Fragility &amp; ViT Global Attention
          </text>

          {/* Stage 1: Real Input Image */}
          <rect x="12" y="30" width="116" height="178" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="70" y="47" textAnchor="middle" className="fill-slate-900 text-[9.8px] font-semibold">
            1. Input Image
          </text>
          <image
            href="/src/assets/images/cv_sample_cat_1796134725936.jpg"
            x="26"
            y="56"
            width="88"
            height="88"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#clip-lim-in)"
          />
          <rect x="26" y="56" width="88" height="88" rx="5" fill="none" stroke="#64748b" strokeWidth="1.1" />
          <text x="70" y="160" textAnchor="middle" className="fill-slate-900 text-[8.4px] font-mono font-semibold">
            224 × 224 × 3
          </text>
          <text x="70" y="175" textAnchor="middle" className="fill-slate-600 text-[7.5px]">
            Distant parts &amp; global
          </text>
          <text x="70" y="187" textAnchor="middle" className="fill-slate-600 text-[7.5px]">
            shape test
          </text>

          {/* Forking Arrows: Stage 1 -> 2A (Blue) & 2B (Teal) */}
          <path
            d="M 128 102 L 136 102 Q 141 102 141 97 L 141 78 Q 141 73 146 73 L 151 73"
            fill="none"
            stroke="#2563eb"
            strokeWidth="1.7"
            markerEnd="url(#arrow-lim-blue)"
          />
          <path
            d="M 128 134 L 136 134 Q 141 134 141 139 L 141 160 Q 141 165 146 165 L 151 165"
            fill="none"
            stroke="#0d9488"
            strokeWidth="1.7"
            markerEnd="url(#arrow-lim-teal)"
          />

          {/* Stage 2A: CNN Local 3x3 Kernels */}
          <rect x="154" y="30" width="366" height="86" rx="8" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.3" />
          <text x="164" y="44" className="fill-blue-950 text-[9.5px] font-semibold">
            2A. CNN: Local 3×3 Receptive Field — Slow Long-Range Context
          </text>

          <g clipPath="url(#clip-lim-cnn)">
            <image
              href="/src/assets/images/cv_sample_cat_1796134725936.jpg"
              x="164"
              y="52"
              width="54"
              height="54"
              preserveAspectRatio="xMidYMid slice"
            />
            {/* Two distant 3x3 local windows */}
            <rect x="171" y="57" width="12" height="12" rx="1.5" fill="#2563eb" fillOpacity="0.25" stroke="#60a5fa" strokeWidth="1.1" />
            <rect x="197" y="85" width="12" height="12" rx="1.5" fill="#2563eb" fillOpacity="0.25" stroke="#60a5fa" strokeWidth="1.1" />
            <line x1="183" y1="66" x2="197" y2="85" stroke="#ef4444" strokeWidth="1.1" strokeDasharray="2.5 2" />
          </g>
          <rect x="164" y="52" width="54" height="54" rx="4" fill="none" stroke="#2563eb" strokeWidth="1.1" />

          <line x1="221" y1="79" x2="234" y2="79" stroke="#2563eb" strokeWidth="1.3" markerEnd="url(#arrow-lim-blue)" />

          {/* Stacked Layer Depth Expansion */}
          <rect x="237" y="53" width="35" height="52" rx="4" fill="#ffffff" stroke="#93c5fd" strokeWidth="1" />
          <text x="254.5" y="69" textAnchor="middle" className="fill-blue-950 text-[7.6px] font-semibold">L1</text>
          <text x="254.5" y="81" textAnchor="middle" className="fill-blue-800 text-[7.3px] font-mono">3×3</text>
          <text x="254.5" y="94" textAnchor="middle" className="fill-slate-600 text-[6.8px]">local</text>

          <line x1="273" y1="79" x2="280" y2="79" stroke="#475569" strokeWidth="1.1" markerEnd="url(#arrow-lim-slate)" />

          <rect x="282" y="53" width="35" height="52" rx="4" fill="#dbeafe" stroke="#60a5fa" strokeWidth="1" />
          <text x="299.5" y="69" textAnchor="middle" className="fill-blue-950 text-[7.6px] font-semibold">L3</text>
          <text x="299.5" y="81" textAnchor="middle" className="fill-blue-800 text-[7.3px] font-mono">7×7</text>
          <text x="299.5" y="94" textAnchor="middle" className="fill-slate-600 text-[6.8px]">parts</text>

          <line x1="318" y1="79" x2="325" y2="79" stroke="#475569" strokeWidth="1.1" markerEnd="url(#arrow-lim-slate)" />

          <rect x="327" y="53" width="36" height="52" rx="4" fill="#bfdbfe" stroke="#2563eb" strokeWidth="1" />
          <text x="345" y="69" textAnchor="middle" className="fill-blue-950 text-[7.6px] font-semibold">L5+</text>
          <text x="345" y="81" textAnchor="middle" className="fill-blue-900 text-[7.2px] font-semibold">scene</text>
          <text x="345" y="94" textAnchor="middle" className="fill-rose-700 text-[6.6px] font-semibold">delayed</text>

          <line x1="365" y1="79" x2="375" y2="79" stroke="#2563eb" strokeWidth="1.3" markerEnd="url(#arrow-lim-blue)" />

          {/* CNN Properties Box */}
          <rect x="377" y="52" width="134" height="54" rx="5" fill="#ffffff" stroke="#93c5fd" strokeWidth="1" />
          <text x="384" y="65" className="fill-slate-800 text-[7.7px]">
            • Cost:{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">O</tspan>(
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">N</tspan>) linear in pixels
          </text>
          <text x="384" y="79" className="fill-slate-800 text-[7.7px]">
            • Strong shift/local bias
          </text>
          <text x="384" y="93" className="fill-blue-900 text-[7.7px] font-semibold">
            • High data efficiency
          </text>

          {/* Stage 2B: Vision Transformer Global Self-Attention */}
          <rect x="154" y="122" width="366" height="86" rx="8" fill="#f0fdfa" stroke="#0d9488" strokeWidth="1.3" />
          <text x="164" y="136" className="fill-teal-950 text-[9.5px] font-semibold">
            2B. Vision Transformer (ViT): Global Patch Self-Attention from Layer 1
          </text>

          <g clipPath="url(#clip-lim-vit)">
            <image
              href="/src/assets/images/cv_sample_cat_1796134725936.jpg"
              x="164"
              y="144"
              width="54"
              height="54"
              preserveAspectRatio="xMidYMid slice"
            />
            {/* 4x4 patch grid */}
            {[1, 2, 3].map((i) => (
              <g key={i}>
                <line x1={164 + i * 13.5} y1="144" x2={164 + i * 13.5} y2="198" stroke="#99f6e4" strokeWidth="0.6" opacity="0.7" />
                <line x1="164" y1={144 + i * 13.5} x2="218" y2={144 + i * 13.5} stroke="#99f6e4" strokeWidth="0.6" opacity="0.7" />
              </g>
            ))}
            {/* Global all-to-all attention links across distant patches */}
            <line x1="177" y1="157" x2="205" y2="157" stroke="#2dd4bf" strokeWidth="1.1" />
            <line x1="177" y1="157" x2="204" y2="185" stroke="#2dd4bf" strokeWidth="1.1" />
            <line x1="205" y1="157" x2="177" y2="185" stroke="#2dd4bf" strokeWidth="1.1" />
            <line x1="191" y1="171" x2="205" y2="157" stroke="#fde047" strokeWidth="1.1" />
            <circle cx="177" cy="157" r="1.7" fill="#fde047" />
            <circle cx="205" cy="157" r="1.7" fill="#fde047" />
            <circle cx="204" cy="185" r="1.7" fill="#2dd4bf" />
          </g>
          <rect x="164" y="144" width="54" height="54" rx="4" fill="none" stroke="#0d9488" strokeWidth="1.1" />

          <line x1="221" y1="171" x2="234" y2="171" stroke="#0d9488" strokeWidth="1.3" markerEnd="url(#arrow-lim-teal)" />

          {/* Self-Attention Card */}
          <rect x="237" y="144" width="126" height="54" rx="5" fill="#ffffff" stroke="#5eead4" strokeWidth="1" />
          <text x="300" y="157" textAnchor="middle" className="fill-teal-950 text-[7.8px] font-semibold">
            16×16 Patch Tokens (Layer 1)
          </text>
          <text x="300" y="173" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[8.2px]">
            Softmax(<tspan fontStyle="italic">QK</tspan><tspan dy="-3" fontSize="5.5">T</tspan>
            <tspan dy="3">/√</tspan><tspan fontStyle="italic">d</tspan>)<tspan fontStyle="italic">V</tspan>
          </text>
          <text x="300" y="189" textAnchor="middle" className="fill-teal-800 text-[7.3px]">
            Every patch attends to all patches
          </text>

          <line x1="365" y1="171" x2="375" y2="171" stroke="#0d9488" strokeWidth="1.3" markerEnd="url(#arrow-lim-teal)" />

          {/* ViT Properties Box */}
          <rect x="377" y="144" width="134" height="54" rx="5" fill="#ffffff" stroke="#5eead4" strokeWidth="1" />
          <text x="384" y="157" className="fill-slate-800 text-[7.7px]">
            • Cost:{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">O</tspan>(
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">N</tspan>
            <tspan dy="-2.5" fontSize="5.5">2</tspan><tspan dy="2.5">) quadratic tokens</tspan>
          </text>
          <text x="384" y="171" className="fill-slate-800 text-[7.7px]">
            • Instant global shape link
          </text>
          <text x="384" y="185" className="fill-teal-900 text-[7.7px] font-semibold">
            • Needs massive scale data
          </text>

          {/* Arrows 2A & 2B -> Stage 3 */}
          <line x1="520" y1="73" x2="541" y2="73" stroke="#2563eb" strokeWidth="1.6" markerEnd="url(#arrow-lim-blue)" />
          <line x1="520" y1="165" x2="541" y2="165" stroke="#0d9488" strokeWidth="1.6" markerEnd="url(#arrow-lim-teal)" />

          {/* Stage 3: Adversarial Fragility & Hybrid Resolution */}
          <rect x="544" y="30" width="184" height="178" rx="8" fill="#fff7ed" stroke="#d97706" strokeWidth="1.3" />
          <text x="636" y="46" textAnchor="middle" className="fill-amber-950 text-[9.6px] font-semibold">
            3. Fragility &amp; Hybrid Design
          </text>

          <rect x="554" y="53" width="164" height="23" rx="4" fill="#ffffff" stroke="#f59e0b" strokeWidth="1" />
          <text x="636" y="68" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[8.4px]">
            <tspan fontStyle="italic">x</tspan><tspan dy="2" fontSize="5.6" fontStyle="italic">adv</tspan>
            <tspan dy="-2"> = </tspan><tspan fontStyle="italic">x</tspan>
            <tspan> + </tspan><tspan fontStyle="italic">δ</tspan>
            <tspan>,   ‖</tspan><tspan fontStyle="italic">δ</tspan>
            <tspan>‖</tspan><tspan dy="2" fontSize="5.6">∞</tspan><tspan dy="-2"> ≤ </tspan>
            <tspan fontStyle="italic">ε</tspan>
          </text>

          {/* Real image + adversarial noise overlay */}
          <g clipPath="url(#clip-lim-adv)">
            <image
              href="/src/assets/images/cv_sample_cat_1796134725936.jpg"
              x="554"
              y="82"
              width="54"
              height="54"
              preserveAspectRatio="xMidYMid slice"
            />
            <rect x="554" y="82" width="54" height="54" fill="url(#adv-noise-pattern)" />
          </g>
          <rect x="554" y="82" width="54" height="54" rx="4" fill="none" stroke="#d97706" strokeWidth="1.1" />
          <text x="581" y="147" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-amber-950 text-[8.2px] font-semibold">
            <tspan fontStyle="italic">x</tspan> + <tspan fontStyle="italic">δ</tspan>
          </text>

          <text x="615" y="94" className="fill-slate-800 text-[7.5px] font-semibold">
            Human: &quot;Tabby Cat&quot;
          </text>
          <text x="615" y="109" className="fill-rose-700 text-[7.6px] font-semibold">
            ✗ CNN: &quot;Guacamole&quot;
          </text>
          <text x="615" y="121" className="fill-rose-600 text-[7px] font-mono">
            (94% false confidence)
          </text>
          <text x="615" y="137" className="fill-amber-900 text-[7.2px]">
            Texture bias &gt; shape
          </text>

          <rect x="554" y="155" width="164" height="44" rx="5" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" />
          <text x="636" y="169" textAnchor="middle" className="fill-amber-950 text-[7.8px] font-semibold">
            Modern Hybrid Mitigation
          </text>
          <text x="636" y="181" textAnchor="middle" className="fill-slate-800 text-[7.3px]">
            ConvNeXt &amp; CNN–ViT models blend
          </text>
          <text x="636" y="192" textAnchor="middle" className="fill-slate-800 text-[7.3px]">
            local efficiency + global attention
          </text>

          {/* Bottom Left Card: Core CNN Limitations */}
          <rect x="12" y="218" width="352" height="72" rx="7" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.1" />
          <text x="24" y="235" className="fill-blue-950 text-[9.6px] font-semibold">
            Core Architectural Limitations of Standard CNNs
          </text>
          <text x="24" y="251" className="fill-slate-800 text-[8.3px]">
            • Locality bottleneck: small kernels delay distant object-to-object reasoning
          </text>
          <text x="24" y="266" className="fill-slate-800 text-[8.3px]">
            • Adversarial &amp; domain fragility: tiny{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">x</tspan> +{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">δ</tspan>{' '}
            noise flips texture-biased predictions
          </text>
          <text x="24" y="281" className="fill-slate-700 text-[8.1px]">
            • Static filter weights lack input-dependent dynamic global routing
          </text>

          {/* Bottom Right Card: CNN vs. ViT Engineering Tradeoffs */}
          <rect x="376" y="218" width="352" height="72" rx="7" fill="#f0fdfa" stroke="#5eead4" strokeWidth="1.1" />
          <text x="388" y="235" className="fill-teal-950 text-[9.6px] font-semibold">
            Engineering Tradeoffs: CNN vs. Vision Transformer (ViT)
          </text>
          <text x="388" y="251" className="fill-slate-800 text-[8.3px]">
            • Scaling: CNNs run in linear{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">O</tspan>(
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">N</tspan>) vs. ViT quadratic{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">O</tspan>(
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">N</tspan>
            <tspan dy="-2.5" fontSize="5.8">2</tspan><tspan dy="2.5">) attention</tspan>
          </text>
          <text x="388" y="266" className="fill-slate-800 text-[8.3px]">
            • Sample efficiency: CNNs excel on small/medium data; ViTs thrive at huge scale
          </text>
          <text x="388" y="281" className="fill-teal-900 text-[8.1px] font-medium">
            • Modern vision systems combine convolutional stems with attention stages
          </text>
        </svg>
      );

    case 'pytorch-tensor-layout':
      return (
        <svg viewBox="0 0 740 300" className="w-full h-full">
          <defs>
            <marker id="arrow-py-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
            <marker id="arrow-py-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0d9488" />
            </marker>
            <clipPath id="clip-py-in">
              <rect x="27" y="54" width="92" height="92" rx="5" />
            </clipPath>
            <clipPath id="clip-py-patch">
              <rect x="168" y="88" width="54" height="54" rx="4" />
            </clipPath>
            <clipPath id="clip-py-out">
              <rect x="621" y="54" width="84" height="84" rx="5" />
            </clipPath>

            {/* Real 3x3 Sobel-X Vertical Edge Convolution on Image */}
            <filter id="py-sobel-x-filter" colorInterpolationFilters="sRGB">
              <feConvolveMatrix
                order="3"
                kernelMatrix="-1 0 1 -2 0 2 -1 0 1"
                preserveAlpha="true"
                edgeMode="duplicate"
                result="sobelx"
              />
              <feColorMatrix
                in="sobelx"
                type="matrix"
                values="0.25 0.25 0.25 0 0.03  1.65 1.85 1.45 0 0.09  1.25 1.45 1.15 0 0.07  0 0 0 1 0"
              />
            </filter>
          </defs>

          <text x="370" y="19" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Building a CNN Using Python: Real Image → NumPy Verification → PyTorch (N, C, H, W)
          </text>

          {/* Stage 1: Real Image Input */}
          <rect x="12" y="30" width="122" height="178" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="73" y="47" textAnchor="middle" className="fill-slate-900 text-[9.6px] font-semibold">
            1. Image Array
          </text>
          <image
            href="/src/assets/images/cv_sample_cat_1796134725936.jpg"
            x="27"
            y="54"
            width="92"
            height="92"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#clip-py-in)"
          />
          <rect x="27" y="54" width="92" height="92" rx="5" fill="none" stroke="#64748b" strokeWidth="1.1" />
          <text x="73" y="160" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[8.5px] font-semibold">
            <tspan fontStyle="italic">X</tspan> ∈ ℝ<tspan dy="-3" fontSize="5.8">H×W×3</tspan>
          </text>
          <text x="73" y="174" textAnchor="middle" className="fill-slate-600 text-[7.3px] font-mono">
            NumPy: (H, W, C)
          </text>
          <text x="73" y="187" textAnchor="middle" className="fill-blue-800 text-[7.3px] font-mono font-semibold">
            Torch: (N, C, H, W)
          </text>

          {/* Arrow 1 -> 2 */}
          <line x1="136" y1="106" x2="155" y2="106" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-py-slate)" />
          <text x="145.5" y="97" textAnchor="middle" className="fill-slate-600 text-[7px] font-semibold">
            array
          </text>

          {/* Stage 2: NumPy 2D Loop Verification */}
          <rect x="158" y="30" width="182" height="178" rx="8" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.3" />
          <text x="249" y="47" textAnchor="middle" className="fill-blue-950 text-[9.6px] font-semibold">
            2. NumPy 2D Loop (Verify)
          </text>

          <rect x="167" y="55" width="164" height="26" rx="4" fill="#ffffff" stroke="#93c5fd" strokeWidth="1" />
          <text x="249" y="71" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[8px]">
            <tspan fontStyle="italic">Y</tspan><tspan dy="2" fontSize="5.4">np</tspan>
            <tspan dy="-2">[</tspan><tspan fontStyle="italic">i,j</tspan><tspan>] = Σ</tspan>
            <tspan dy="2" fontSize="5.4" fontStyle="italic">u,v</tspan>
            <tspan dy="-2"> </tspan><tspan fontStyle="italic">X</tspan><tspan>[</tspan>
            <tspan fontStyle="italic">i+u, j+v</tspan><tspan>]·</tspan>
            <tspan fontStyle="italic">W</tspan><tspan>[</tspan><tspan fontStyle="italic">u,v</tspan><tspan>]</tspan>
          </text>

          {/* Patch crop with 3x3 sliding window */}
          <g clipPath="url(#clip-py-patch)">
            <image
              href="/src/assets/images/cv_sample_cat_1796134725936.jpg"
              x="148"
              y="66"
              width="98"
              height="98"
              preserveAspectRatio="xMidYMid slice"
            />
            <rect x="183" y="103" width="24" height="24" rx="2" fill="#2563eb" fillOpacity="0.22" stroke="#fde047" strokeWidth="1.3" />
          </g>
          <rect x="168" y="88" width="54" height="54" rx="4" fill="none" stroke="#2563eb" strokeWidth="1.1" />
          <text x="195" y="153" textAnchor="middle" className="fill-blue-900 text-[7px] font-mono">
            X[i:i+3, j:j+3]
          </text>

          <text x="232" y="118" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-blue-900 text-[10px] font-semibold">
            ⊙
          </text>

          {/* 3x3 Sobel-X Kernel Grid W */}
          {[
            [-1, 0, 1],
            [-2, 0, 2],
            [-1, 0, 1],
          ].map((row, r) =>
            row.map((val, c) => (
              <g key={`${r}-${c}`}>
                <rect
                  x={242 + c * 30}
                  y={88 + r * 18}
                  width="28"
                  height="16.5"
                  rx="2.5"
                  fill={val === 0 ? '#f8fafc' : val > 0 ? '#dbeafe' : '#fee2e2'}
                  stroke="#93c5fd"
                  strokeWidth="0.9"
                />
                <text
                  x={256 + c * 30}
                  y={99 + r * 18}
                  textAnchor="middle"
                  className="fill-slate-900 text-[7.6px] font-mono font-semibold"
                >
                  {val > 0 ? `+${val}` : val}
                </text>
              </g>
            ))
          )}
          <text x="286" y="153" textAnchor="middle" className="fill-blue-900 text-[7px] font-mono">
            Kernel W (3×3)
          </text>

          <rect x="167" y="162" width="164" height="36" rx="4" fill="#dbeafe" stroke="#60a5fa" strokeWidth="0.9" />
          <text x="249" y="176" textAnchor="middle" className="fill-blue-950 text-[7.8px] font-semibold">
            Transparent 4-Line Python Loop
          </text>
          <text x="249" y="189" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-blue-900 text-[7.8px]">
            Output shape: (<tspan fontStyle="italic">H</tspan><tspan dy="2" fontSize="5.4">out</tspan>
            <tspan dy="-2">, </tspan><tspan fontStyle="italic">W</tspan><tspan dy="2" fontSize="5.4">out</tspan>
            <tspan dy="-2">) = (3, 3)</tspan>
          </text>

          {/* Arrow 2 -> 3 */}
          <line x1="342" y1="106" x2="363" y2="106" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-py-slate)" />
          <text x="352.5" y="97" textAnchor="middle" className="fill-slate-600 text-[6.8px] font-mono font-semibold">
            NCHW
          </text>

          {/* Stage 3: PyTorch Rank-4 (N, C, H, W) + Conv2d */}
          <rect x="366" y="30" width="206" height="178" rx="8" fill="#f0fdfa" stroke="#0d9488" strokeWidth="1.3" />
          <text x="469" y="47" textAnchor="middle" className="fill-teal-950 text-[9.6px] font-semibold">
            3. PyTorch (N, C, H, W) &amp; Conv2d
          </text>

          {[
            { x: 375, k: 'N', title: 'Batch', v: '32', bg: '#f8fafc', br: '#64748b', txt: 'fill-slate-900' },
            { x: 423, k: 'C', title: 'Ch.', v: '3→64', bg: '#eff6ff', br: '#2563eb', txt: 'fill-blue-900' },
            { x: 471, k: 'H', title: 'Height', v: '224', bg: '#ccfbf1', br: '#0d9488', txt: 'fill-teal-900' },
            { x: 519, k: 'W', title: 'Width', v: '224', bg: '#ecfdf5', br: '#059669', txt: 'fill-emerald-900' },
          ].map((ax) => (
            <g key={ax.k}>
              <rect x={ax.x} y="56" width="44" height="52" rx="5" fill={ax.bg} stroke={ax.br} strokeWidth="1.15" />
              <text
                x={ax.x + 22}
                y="69"
                textAnchor="middle"
                fontFamily="Georgia, 'Times New Roman', serif"
                fontStyle="italic"
                className={`${ax.txt} text-[9.5px] font-bold`}
              >
                {ax.k}
              </text>
              <text x={ax.x + 22} y="81" textAnchor="middle" className="fill-slate-600 text-[6.8px]">
                {ax.title}
              </text>
              <text x={ax.x + 22} y="98" textAnchor="middle" className={`${ax.txt} text-[9px] font-mono font-bold`}>
                {ax.v}
              </text>
            </g>
          ))}

          <line x1="469" y1="108" x2="469" y2="122" stroke="#0d9488" strokeWidth="1.3" markerEnd="url(#arrow-py-teal)" />
          <text x="524" y="119" textAnchor="middle" className="fill-teal-800 text-[7px] font-mono font-semibold">
            F.conv2d(X_t, W_t)
          </text>

          <rect x="375" y="125" width="188" height="73" rx="5" fill="#ffffff" stroke="#5eead4" strokeWidth="1" />
          <text x="469" y="139" textAnchor="middle" className="fill-slate-900 text-[7.3px] font-mono font-semibold">
            nn.Conv2d(3, 64, kernel_size=3, pad=1)
          </text>
          <text x="469" y="155" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-blue-900 text-[8px]">
            <tspan fontStyle="italic">W</tspan> ∈ ℝ<tspan dy="-2.5" fontSize="5.4">64×3×3×3</tspan>
            <tspan dy="2.5">  (C</tspan><tspan dy="2" fontSize="5.2">out</tspan>
            <tspan dy="-2">, C</tspan><tspan dy="2" fontSize="5.2">in</tspan>
            <tspan dy="-2">, K</tspan><tspan dy="2" fontSize="5.2">h</tspan>
            <tspan dy="-2">, K</tspan><tspan dy="2" fontSize="5.2">w</tspan><tspan dy="-2">)</tspan>
          </text>
          <text x="469" y="172" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-800 text-[8px]">
            <tspan fontStyle="italic">H</tspan><tspan dy="2" fontSize="5.4">out</tspan>
            <tspan dy="-2"> = ⌊(</tspan><tspan fontStyle="italic">H</tspan>
            <tspan> + 2</tspan><tspan fontStyle="italic">P</tspan>
            <tspan> − </tspan><tspan fontStyle="italic">K</tspan>
            <tspan>) / </tspan><tspan fontStyle="italic">S</tspan><tspan>⌋ + 1</tspan>
          </text>
          <text x="469" y="188" textAnchor="middle" className="fill-teal-800 text-[7.2px] font-medium">
            Vectorized GPU / cuDNN tensor execution
          </text>

          {/* Arrow 3 -> 4 */}
          <line x1="574" y1="106" x2="595" y2="106" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-py-slate)" />
          <text x="584.5" y="97" textAnchor="middle" className="fill-slate-600 text-[6.8px] font-mono font-semibold">
            assert
          </text>

          {/* Stage 4: Verified Feature Map Output */}
          <rect x="598" y="30" width="130" height="178" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="1.3" />
          <text x="663" y="47" textAnchor="middle" className="fill-emerald-950 text-[9.6px] font-semibold">
            4. Verified Output
          </text>
          <rect x="621" y="54" width="84" height="84" rx="5" fill="#042f2e" />
          <image
            href="/src/assets/images/cv_sample_cat_1796134725936.jpg"
            x="621"
            y="54"
            width="84"
            height="84"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#clip-py-out)"
            filter="url(#py-sobel-x-filter)"
          />
          <rect x="621" y="54" width="84" height="84" rx="5" fill="none" stroke="#059669" strokeWidth="1.2" />

          <rect x="607" y="145" width="112" height="53" rx="5" fill="#ffffff" stroke="#34d399" strokeWidth="1" />
          <text x="663" y="159" textAnchor="middle" className="fill-emerald-900 text-[7.2px] font-mono font-semibold">
            np.allclose(Y_np, Y_pt)
          </text>
          <text x="663" y="174" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[8px]">
            ‖<tspan fontStyle="italic">Y</tspan><tspan dy="2" fontSize="5.2">np</tspan>
            <tspan dy="-2"> − </tspan><tspan fontStyle="italic">Y</tspan>
            <tspan dy="2" fontSize="5.2">pt</tspan><tspan dy="-2">‖</tspan>
            <tspan dy="2" fontSize="5.4">∞</tspan><tspan dy="-2"> &lt; 10</tspan>
            <tspan dy="-2.5" fontSize="5.4">−6</tspan>
          </text>
          <text x="663" y="189" textAnchor="middle" className="fill-emerald-800 text-[7.3px] font-semibold">
            ✓ Out: (32, 64, H, W)
          </text>

          {/* Bottom Left Card: NumPy vs PyTorch Equivalence */}
          <rect x="12" y="218" width="352" height="72" rx="7" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.1" />
          <text x="24" y="235" className="fill-blue-950 text-[9.6px] font-semibold">
            Numerical Verification: NumPy Loop vs. PyTorch Conv2d
          </text>
          <text x="24" y="251" className="fill-slate-800 text-[8.3px]">
            • Explicit NumPy slicing{' '}
            <tspan className="font-mono text-[7.7px]">X[i:i+3, j:j+3] * W</tspan>{' '}
            verifies stride &amp; border math
          </text>
          <text x="24" y="266" className="fill-slate-800 text-[8.3px]">
            • PyTorch{' '}
            <tspan className="font-mono text-[7.7px]">F.conv2d</tspan>{' '}
            runs vectorized C++/cuDNN kernels with automatic differentiation
          </text>
          <text x="24" y="281" className="fill-blue-900 text-[8.1px] font-medium">
            • Running{' '}
            <tspan className="font-mono text-[7.6px]">np.allclose</tspan>{' '}
            guarantees zero indexing or channel-order bugs
          </text>

          {/* Bottom Right Card: Shape & Axis Alignment */}
          <rect x="376" y="218" width="352" height="72" rx="7" fill="#f0fdfa" stroke="#5eead4" strokeWidth="1.1" />
          <text x="388" y="235" className="fill-teal-950 text-[9.6px] font-semibold">
            Python Vision Tensor Layout &amp; Shape Assertions
          </text>
          <text x="388" y="251" className="fill-slate-800 text-[8.3px]">
            • Image loaders output{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">(H, W, C)</tspan>;
            PyTorch Conv layers require{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">(N, C, H, W)</tspan>
          </text>
          <text x="388" y="266" className="fill-slate-800 text-[8.3px]">
            • Weight kernels follow{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">
              (C<tspan dy="2" fontSize="5.8">out</tspan><tspan dy="-2">, C</tspan>
              <tspan dy="2" fontSize="5.8">in</tspan><tspan dy="-2">, K</tspan>
              <tspan dy="2" fontSize="5.8">h</tspan><tspan dy="-2">, K</tspan>
              <tspan dy="2" fontSize="5.8">w</tspan><tspan dy="-2">)</tspan>
            </tspan>{' '}
            across channel depth
          </text>
          <text x="388" y="281" className="fill-teal-900 text-[8.1px] font-medium">
            • Assert spatial &amp; channel shapes before flattening into linear classifier heads
          </text>
        </svg>
      );

    case 'pytorch-cnn-module':
      return (
        <svg viewBox="0 0 740 300" className="w-full h-full">
          <defs>
            <marker id="arrow-mod-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
            <marker id="arrow-mod-indigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#4f46e5" />
            </marker>
            <marker id="arrow-mod-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#059669" />
            </marker>
            <clipPath id="clip-mod-in">
              <rect x="25" y="54" width="80" height="80" rx="5" />
            </clipPath>
            <clipPath id="clip-mod-feat">
              <rect x="310" y="156" width="36" height="36" rx="3.5" />
            </clipPath>
            <filter id="mod-feat-filter" colorInterpolationFilters="sRGB">
              <feConvolveMatrix
                order="3"
                kernelMatrix="0 -1 0 -1 5 -1 0 -1 0"
                preserveAlpha="true"
                edgeMode="duplicate"
                result="sharp"
              />
              <feColorMatrix
                in="sharp"
                type="matrix"
                values="0.2 0.35 0.1 0 0.02  0.4 1.25 0.85 0 0.06  0.2 0.9 1.15 0 0.05  0 0 0 1 0"
              />
            </filter>
          </defs>

          <text x="370" y="19" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Implementing a Complete CNN: CompactCNN(nn.Module) Architecture &amp; Tensor Flow
          </text>

          {/* Stage 1: Input Batch */}
          <rect x="12" y="30" width="106" height="178" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="65" y="47" textAnchor="middle" className="fill-slate-900 text-[9.5px] font-semibold">
            1. Input Tensor
          </text>
          <image
            href="/src/assets/images/cv_sample_architecture_1796134725609.jpg"
            x="25"
            y="54"
            width="80"
            height="80"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#clip-mod-in)"
          />
          <rect x="25" y="54" width="80" height="80" rx="5" fill="none" stroke="#64748b" strokeWidth="1.1" />
          <text x="65" y="150" textAnchor="middle" className="fill-slate-900 text-[8px] font-mono font-bold">
            (B, 3, 64, 64)
          </text>
          <text x="65" y="165" textAnchor="middle" className="fill-slate-600 text-[7.3px]">
            Batch B = 4 · RGB
          </text>
          <text x="65" y="179" textAnchor="middle" className="fill-slate-600 text-[7.2px]">
            Any (H, W) size
          </text>
          <text x="65" y="193" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-700 text-[7.5px]">
            <tspan fontStyle="italic">x</tspan> ∈ ℝ<tspan dy="-2.5" fontSize="5.2">B×3×H×W</tspan>
          </text>

          {/* Arrow 1 -> 2 */}
          <line x1="120" y1="106" x2="133" y2="106" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-mod-slate)" />

          {/* Stage 2: conv_block(3 -> 32, pool=True) */}
          <rect x="136" y="30" width="142" height="178" rx="8" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.3" />
          <text x="207" y="47" textAnchor="middle" className="fill-blue-950 text-[9.4px] font-semibold">
            2. conv_block(3, 32)
          </text>

          <rect x="145" y="56" width="124" height="22" rx="4" fill="#ffffff" stroke="#93c5fd" strokeWidth="1" />
          <text x="207" y="70" textAnchor="middle" className="fill-blue-950 text-[7.3px] font-mono font-semibold">
            Conv2d(3, 32, k=3, p=1)
          </text>

          <rect x="145" y="82" width="124" height="20" rx="4" fill="#dbeafe" stroke="#60a5fa" strokeWidth="1" />
          <text x="207" y="95" textAnchor="middle" className="fill-blue-900 text-[7.3px] font-mono font-medium">
            BatchNorm2d(32)
          </text>

          <rect x="145" y="106" width="124" height="20" rx="4" fill="#ffffff" stroke="#93c5fd" strokeWidth="1" />
          <text x="207" y="119" textAnchor="middle" className="fill-slate-800 text-[7.3px] font-mono font-medium">
            ReLU(inplace=True)
          </text>

          <rect x="145" y="130" width="124" height="22" rx="4" fill="#bfdbfe" stroke="#2563eb" strokeWidth="1" />
          <text x="207" y="144" textAnchor="middle" className="fill-blue-950 text-[7.3px] font-mono font-semibold">
            MaxPool2d(2)  [÷2]
          </text>

          <rect x="145" y="158" width="124" height="40" rx="4" fill="#ffffff" stroke="#60a5fa" strokeWidth="1" />
          <text x="207" y="173" textAnchor="middle" className="fill-blue-900 text-[7.8px] font-mono font-bold">
            Out: (B, 32, 32, 32)
          </text>
          <text x="207" y="188" textAnchor="middle" className="fill-slate-600 text-[7.2px]">
            bias=False · 928 params
          </text>

          {/* Arrow 2 -> 3 */}
          <line x1="280" y1="106" x2="293" y2="106" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-mod-slate)" />

          {/* Stage 3: conv_block(32 -> 64, pool=False) */}
          <rect x="296" y="30" width="142" height="178" rx="8" fill="#f0fdfa" stroke="#0d9488" strokeWidth="1.3" />
          <text x="367" y="47" textAnchor="middle" className="fill-teal-950 text-[9.4px] font-semibold">
            3. conv_block(32, 64)
          </text>

          <rect x="305" y="56" width="124" height="22" rx="4" fill="#ffffff" stroke="#5eead4" strokeWidth="1" />
          <text x="367" y="70" textAnchor="middle" className="fill-teal-950 text-[7.3px] font-mono font-semibold">
            Conv2d(32, 64, k=3, p=1)
          </text>

          <rect x="305" y="82" width="124" height="20" rx="4" fill="#ccfbf1" stroke="#14b8a6" strokeWidth="1" />
          <text x="367" y="95" textAnchor="middle" className="fill-teal-900 text-[7.3px] font-mono font-medium">
            BatchNorm2d(64)
          </text>

          <rect x="305" y="106" width="124" height="20" rx="4" fill="#ffffff" stroke="#5eead4" strokeWidth="1" />
          <text x="367" y="119" textAnchor="middle" className="fill-slate-800 text-[7.3px] font-mono font-medium">
            ReLU(inplace=True)
          </text>

          <text x="367" y="140" textAnchor="middle" className="fill-teal-800 text-[7.1px] font-mono">
            pool=False (keeps 32×32)
          </text>

          {/* Filtered Feature Preview + Shape Card */}
          <rect x="305" y="150" width="124" height="48" rx="4" fill="#ffffff" stroke="#14b8a6" strokeWidth="1" />
          <g clipPath="url(#clip-mod-feat)">
            <image
              href="/src/assets/images/cv_sample_architecture_1796134725609.jpg"
              x="310"
              y="156"
              width="36"
              height="36"
              preserveAspectRatio="xMidYMid slice"
              filter="url(#mod-feat-filter)"
            />
          </g>
          <rect x="310" y="156" width="36" height="36" rx="3.5" fill="none" stroke="#0d9488" strokeWidth="0.9" />
          <text x="387" y="168" textAnchor="middle" className="fill-teal-900 text-[7.2px] font-mono font-bold">
            (B, 64, 32, 32)
          </text>
          <text x="387" y="181" textAnchor="middle" className="fill-slate-600 text-[7px]">
            64 feature maps
          </text>
          <text x="387" y="192" textAnchor="middle" className="fill-teal-800 text-[7px] font-semibold">
            18,560 params
          </text>

          {/* Arrow 3 -> 4 */}
          <line x1="440" y1="106" x2="453" y2="106" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-mod-slate)" />

          {/* Stage 4: AdaptiveAvgPool2d & Flatten */}
          <rect x="456" y="30" width="136" height="178" rx="8" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.3" />
          <text x="524" y="47" textAnchor="middle" className="fill-indigo-950 text-[9.4px] font-semibold">
            4. Adaptive GAP &amp; Flatten
          </text>

          <rect x="465" y="56" width="118" height="48" rx="5" fill="#ffffff" stroke="#818cf8" strokeWidth="1" />
          <text x="524" y="69" textAnchor="middle" className="fill-indigo-950 text-[7.1px] font-mono font-semibold">
            AdaptiveAvgPool2d((1,1))
          </text>
          <text x="524" y="83" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-800 text-[7.7px]">
            <tspan fontStyle="italic">v</tspan><tspan dy="2" fontSize="5.2" fontStyle="italic">c</tspan>
            <tspan dy="-2"> = (1/</tspan><tspan fontStyle="italic">HW</tspan><tspan>) Σ </tspan>
            <tspan fontStyle="italic">A</tspan><tspan dy="2" fontSize="5.2" fontStyle="italic">c</tspan>
          </text>
          <text x="524" y="97" textAnchor="middle" className="fill-indigo-800 text-[7.4px] font-mono font-semibold">
            → (B, 64, 1, 1)
          </text>

          <line x1="524" y1="104" x2="524" y2="117" stroke="#4f46e5" strokeWidth="1.3" markerEnd="url(#arrow-mod-indigo)" />

          <rect x="465" y="119" width="118" height="34" rx="5" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.1" />
          <text x="524" y="133" textAnchor="middle" className="fill-indigo-950 text-[7.4px] font-mono font-semibold">
            torch.flatten(x, 1)
          </text>
          <text x="524" y="146" textAnchor="middle" className="fill-indigo-800 text-[7.3px] font-mono">
            → (B, 64) · 0 params
          </text>

          <rect x="465" y="159" width="118" height="39" rx="4" fill="#ffffff" stroke="#a5b4fc" strokeWidth="1" />
          <text x="524" y="174" textAnchor="middle" className="fill-indigo-950 text-[7.4px] font-semibold">
            Resolution-Agnostic
          </text>
          <text x="524" y="187" textAnchor="middle" className="fill-slate-600 text-[7.1px]">
            32² or 224² → 64-d vector
          </text>

          {/* Arrow 4 -> 5 */}
          <line x1="594" y1="106" x2="607" y2="106" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-mod-slate)" />

          {/* Stage 5: Linear Classifier Head */}
          <rect x="610" y="30" width="118" height="178" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="1.3" />
          <text x="669" y="47" textAnchor="middle" className="fill-emerald-950 text-[9.4px] font-semibold">
            5. Classifier Head
          </text>

          <rect x="619" y="56" width="100" height="44" rx="5" fill="#ffffff" stroke="#34d399" strokeWidth="1" />
          <text x="669" y="70" textAnchor="middle" className="fill-emerald-950 text-[7.5px] font-mono font-semibold">
            nn.Linear(64, 10)
          </text>
          <text x="669" y="84" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-800 text-[8.2px]">
            <tspan fontStyle="italic">z</tspan> = <tspan fontStyle="italic">W x</tspan> + <tspan fontStyle="italic">b</tspan>
          </text>
          <text x="669" y="95" textAnchor="middle" className="fill-slate-600 text-[6.9px]">
            650 params
          </text>

          <line x1="669" y1="100" x2="669" y2="112" stroke="#059669" strokeWidth="1.3" markerEnd="url(#arrow-mod-emerald)" />

          <rect x="619" y="114" width="100" height="84" rx="5" fill="#d1fae5" stroke="#059669" strokeWidth="1.1" />
          <text x="669" y="129" textAnchor="middle" className="fill-emerald-950 text-[8px] font-semibold">
            Logits Output
          </text>
          <text x="669" y="143" textAnchor="middle" className="fill-emerald-900 text-[7.5px] font-mono">
            (B, num_classes)
          </text>
          <text x="669" y="157" textAnchor="middle" className="fill-emerald-950 text-[8.3px] font-mono font-bold">
            = (4, 10)
          </text>
          <text x="669" y="174" textAnchor="middle" className="fill-slate-700 text-[7.1px]">
            Ready for Softmax / CE
          </text>
          <text x="669" y="189" textAnchor="middle" className="fill-emerald-900 text-[7.2px] font-semibold">
            Total: 20,138 params
          </text>

          {/* Bottom Left Card: Modular nn.Module Engineering */}
          <rect x="12" y="218" width="352" height="72" rx="7" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.1" />
          <text x="24" y="235" className="fill-blue-950 text-[9.6px] font-semibold">
            Modular PyTorch Design: conv_block &amp; self.features
          </text>
          <text x="24" y="251" className="fill-slate-800 text-[8.3px]">
            • Reusable{' '}
            <tspan className="font-mono text-[7.7px]">conv_block</tspan>{' '}
            pairs{' '}
            <tspan className="font-mono text-[7.7px]">Conv2d(bias=False)</tspan>{' '}
            with BatchNorm2d &amp; ReLU
          </text>
          <text x="24" y="266" className="fill-slate-800 text-[8.3px]">
            • Separates convolutional extractor (928 + 18,560 params) from classifier (650)
          </text>
          <text x="24" y="281" className="fill-blue-900 text-[8.1px] font-medium">
            • Clean <tspan className="font-mono text-[7.6px]">nn.Sequential</tspan> composition keeps deep backbones maintainable
          </text>

          {/* Bottom Right Card: Adaptive Pooling & Dynamic Forward Graph */}
          <rect x="376" y="218" width="352" height="72" rx="7" fill="#eef2ff" stroke="#a5b4fc" strokeWidth="1.1" />
          <text x="388" y="235" className="fill-indigo-950 text-[9.6px] font-semibold">
            forward(x) Shape Integrity &amp; AdaptiveAvgPool2d
          </text>
          <text x="388" y="251" className="fill-slate-800 text-[8.3px]">
            •{' '}
            <tspan className="font-mono text-[7.7px]">AdaptiveAvgPool2d((1, 1))</tspan>{' '}
            maps arbitrary{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">H × W</tspan>{' '}
            grids into (B, 64, 1, 1)
          </text>
          <text x="388" y="266" className="fill-slate-800 text-[8.3px]">
            •{' '}
            <tspan className="font-mono text-[7.7px]">torch.flatten(x, 1)</tspan>{' '}
            preserves batch dimension B for linear projection
          </text>
          <text x="388" y="281" className="fill-indigo-900 text-[8.1px] font-medium">
            • Eliminates brittle hardcoded Flatten dimensions across image resolutions
          </text>
        </svg>
      );

    case 'interactive-cnn-demo-flow':
      return (
        <svg viewBox="0 0 740 300" className="w-full h-full">
          <defs>
            <marker id="arrow-demo-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
            <clipPath id="clip-demo-in">
              <rect x="29" y="53" width="102" height="102" rx="5" />
            </clipPath>
            <clipPath id="clip-demo-energy">
              <rect x="208" y="58" width="92" height="92" rx="5" />
            </clipPath>
            <clipPath id="clip-demo-saliency">
              <rect x="387" y="64" width="80" height="80" rx="5" />
            </clipPath>

            {/* Block 1: Multi-Filter Edge Magnitude (Laplacian / Omni-directional Gradient Energy in Cyan-Teal) */}
            <filter id="demo-omni-energy" colorInterpolationFilters="sRGB">
              <feConvolveMatrix
                in="SourceGraphic"
                order="3"
                kernelMatrix="0 -1 0 -1 4 -1 0 -1 0"
                preserveAlpha="true"
                edgeMode="duplicate"
                result="edges"
              />
              <feColorMatrix
                in="edges"
                type="matrix"
                values="0.16 0.16 0.16 0 0.04  0.76 0.76 0.76 0 0.10  0.90 0.90 0.90 0 0.16  0 0 0 1 0"
              />
            </filter>

            {/* Block 2: Pooled Spatial Saliency Heatmap Overlay */}
            <filter id="demo-spatial-saliency" colorInterpolationFilters="sRGB">
              <feColorMatrix
                in="SourceGraphic"
                type="saturate"
                values="0"
                result="grayBase"
              />
              <feConvolveMatrix
                in="SourceGraphic"
                order="3"
                kernelMatrix="0 -1 0 -1 4 -1 0 -1 0"
                preserveAlpha="true"
                edgeMode="duplicate"
                result="lap"
              />
              <feGaussianBlur in="lap" stdDeviation="2.6" result="density" />
              <feColorMatrix
                in="density"
                type="matrix"
                values="1.9 1.3 0.2 0 0.05  0.8 1.2 0.2 0 0.02  0.1 0.3 1.4 0 0.15  0 0 0 0.88 0"
                result="thermal"
              />
              <feBlend in="thermal" in2="grayBase" mode="screen" />
            </filter>
          </defs>

          <text x="370" y="19" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            End-to-End CNN Image Inference: Input Tensor → Multi-Filter Energy → Spatial Saliency → Softmax
          </text>

          {/* Stage 1: Real RGB Input Tensor */}
          <rect x="12" y="30" width="136" height="178" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="80" y="46" textAnchor="middle" className="fill-slate-900 text-[9.5px] font-semibold">
            1. Input RGB Tensor
          </text>
          <g clipPath="url(#clip-demo-in)">
            <image
              href="/src/assets/images/cv_sample_pcb_1796134726722.jpg"
              x="29"
              y="53"
              width="102"
              height="102"
              preserveAspectRatio="xMidYMid slice"
            />
          </g>
          <rect x="29" y="53" width="102" height="102" rx="5" fill="none" stroke="#64748b" strokeWidth="1.1" />
          <text x="80" y="170" textAnchor="middle" className="fill-slate-900 text-[8px] font-mono font-semibold">
            (1, 3, 256, 256)
          </text>
          <text x="80" y="185" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-700 text-[7.2px]">
            <tspan fontStyle="italic">μ</tspan><tspan dy="2" fontSize="5">RGB</tspan>
            <tspan dy="-2"> + Perturbation</tspan>
          </text>
          <text x="80" y="198" textAnchor="middle" className="fill-slate-500 text-[6.8px]">
            Flip · Contrast · Blur
          </text>

          {/* Arrow 1 -> 2 */}
          <line x1="150" y1="106" x2="170" y2="106" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-demo-slate)" />
          <text x="160" y="97" textAnchor="middle" className="fill-slate-700 text-[6.5px] font-semibold">
            Block₁
          </text>

          {/* Stage 2: Block 1 Multi-Filter Edge Energy */}
          <rect x="173" y="30" width="162" height="178" rx="8" fill="#ecfeff" stroke="#0891b2" strokeWidth="1.3" />
          <text x="254" y="46" textAnchor="middle" className="fill-cyan-950 text-[9.5px] font-semibold">
            2. Block 1 Edge Energy
          </text>
          <rect x="208" y="58" width="92" height="92" rx="5" fill="#082f49" />
          <image
            href="/src/assets/images/cv_sample_pcb_1796134726722.jpg"
            x="208"
            y="58"
            width="92"
            height="92"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#clip-demo-energy)"
            filter="url(#demo-omni-energy)"
          />
          <rect x="208" y="58" width="92" height="92" rx="5" fill="none" stroke="#0891b2" strokeWidth="1.2" />
          <text x="254" y="166" textAnchor="middle" className="fill-cyan-950 text-[8px] font-mono font-semibold">
            (1, 4, 128, 128)
          </text>
          <rect x="183" y="174" width="142" height="24" rx="4" fill="#ffffff" stroke="#67e8f9" strokeWidth="0.9" />
          <text x="254" y="189" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-cyan-950 text-[7.4px]">
            √(<tspan fontStyle="italic">G</tspan><tspan dy="2" fontSize="5">x</tspan><tspan dy="-4" fontSize="5">2</tspan>
            <tspan dy="2"> + </tspan><tspan fontStyle="italic">G</tspan><tspan dy="2" fontSize="5">y</tspan><tspan dy="-4" fontSize="5">2</tspan>
            <tspan dy="2">) · ReLU → Pool</tspan><tspan dy="2" fontSize="5">2×2</tspan>
          </text>

          {/* Arrow 2 -> 3 */}
          <line x1="337" y1="106" x2="357" y2="106" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-demo-slate)" />
          <text x="347" y="97" textAnchor="middle" className="fill-slate-700 text-[6.5px] font-semibold">
            Block₂
          </text>

          {/* Stage 3: Block 2 Spatial Saliency */}
          <rect x="360" y="30" width="134" height="178" rx="8" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.3" />
          <text x="427" y="46" textAnchor="middle" className="fill-indigo-950 text-[9.5px] font-semibold">
            3. Spatial Saliency
          </text>
          <rect x="387" y="64" width="80" height="80" rx="5" fill="#0f172a" />
          <image
            href="/src/assets/images/cv_sample_pcb_1796134726722.jpg"
            x="387"
            y="64"
            width="80"
            height="80"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#clip-demo-saliency)"
            filter="url(#demo-spatial-saliency)"
          />
          <rect x="387" y="64" width="80" height="80" rx="5" fill="none" stroke="#4f46e5" strokeWidth="1.2" />
          <text x="427" y="160" textAnchor="middle" className="fill-indigo-950 text-[8px] font-mono font-semibold">
            (1, 8, 64, 64)
          </text>
          <rect x="370" y="170" width="114" height="28" rx="4" fill="#ffffff" stroke="#a5b4fc" strokeWidth="0.9" />
          <text x="427" y="182" textAnchor="middle" className="fill-indigo-950 text-[7px] font-semibold">
            High-level trace &amp; IC map
          </text>
          <text x="427" y="193" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-700 text-[6.8px]">
            <tspan fontStyle="italic">F</tspan><tspan dy="2" fontSize="5">(2)</tspan><tspan dy="-2"> attention energy</tspan>
          </text>

          {/* Arrow 3 -> 4 */}
          <line x1="496" y1="106" x2="516" y2="106" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-demo-slate)" />
          <text x="506" y="97" textAnchor="middle" className="fill-slate-700 text-[6.5px] font-semibold">
            GAP
          </text>

          {/* Stage 4: GAP Vector + Live Softmax Predictions */}
          <rect x="519" y="30" width="209" height="178" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="1.3" />
          <text x="623.5" y="46" textAnchor="middle" className="fill-emerald-950 text-[9.5px] font-semibold">
            4. GAP ∈ ℝ⁶ → Softmax Output
          </text>

          {/* GAP Vector mini box */}
          <rect x="530" y="56" width="187" height="44" rx="5" fill="#ffffff" stroke="#6ee7b7" strokeWidth="0.9" />
          <text x="538" y="69" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-800 text-[7.3px] font-semibold">
            <tspan fontStyle="italic">g</tspan> = GAP(<tspan fontStyle="italic">F</tspan><tspan dy="2" fontSize="5">(2)</tspan><tspan dy="-2">) ∈ ℝ⁶</tspan>
          </text>
          {[
            { k: 'g₁', v: 0.78, x: 538 },
            { k: 'g₂', v: 0.54, x: 568 },
            { k: 'g₃', v: 0.62, x: 598 },
            { k: 'g₄', v: 0.71, x: 628 },
            { k: 'g₅', v: 0.14, x: 658 },
            { k: 'g₆', v: 0.34, x: 688 },
          ].map((bar) => (
            <g key={bar.k}>
              <rect x={bar.x} y="75" width="22" height="12" rx="2" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="0.6" />
              <rect x={bar.x + 1} y={76 + (1 - bar.v) * 10} width="20" height={bar.v * 10} rx="1" fill="#0d9488" />
              <text x={bar.x + 11} y="96" textAnchor="middle" className="fill-slate-600 text-[6px] font-mono">
                {bar.k}
              </text>
            </g>
          ))}

          {/* Softmax Probability Bars */}
          <rect x="530" y="106" width="187" height="92" rx="5" fill="#ffffff" stroke="#34d399" strokeWidth="0.9" />
          <text x="623.5" y="119" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-emerald-950 text-[7.5px] font-semibold">
            <tspan fontStyle="italic">ŷ</tspan> = Softmax(<tspan fontStyle="italic">Wg + b</tspan>)
          </text>
          {[
            { name: 'Circuit Board', pct: '94.2%', w: 102, y: 132, fill: '#f59e0b', bold: true },
            { name: 'Architecture', pct: '3.6%', w: 8, y: 150, fill: '#2563eb', bold: false },
            { name: 'Tabby Cat', pct: '1.7%', w: 5, y: 168, fill: '#0d9488', bold: false },
            { name: 'Chest X-Ray', pct: '0.5%', w: 3, y: 186, fill: '#4f46e5', bold: false },
          ].map((cls) => (
            <g key={cls.name}>
              <text x="538" y={cls.y} className={`text-[7.1px] ${cls.bold ? 'fill-slate-950 font-bold' : 'fill-slate-600'}`}>
                {cls.name}
              </text>
              <rect x="600" y={cls.y - 6} width="78" height="6.5" rx="2.5" fill="#e2e8f0" />
              <rect x="600" y={cls.y - 6} width={Math.min(78, cls.w * 0.76)} height="6.5" rx="2.5" fill={cls.fill} />
              <text x="711" y={cls.y} textAnchor="end" className={`font-mono text-[6.9px] ${cls.bold ? 'fill-emerald-800 font-bold' : 'fill-slate-500'}`}>
                {cls.pct}
              </text>
            </g>
          ))}

          {/* Bottom Left Card: Hierarchical Feature Extraction */}
          <rect x="12" y="218" width="352" height="72" rx="7" fill="#ecfeff" stroke="#67e8f9" strokeWidth="1.1" />
          <text x="24" y="235" className="fill-cyan-950 text-[9.6px] font-semibold">
            From Input Pixels to Hierarchical Spatial Maps
          </text>
          <text x="24" y="251" className="fill-slate-800 text-[8.3px]">
            • Block 1 combines multi-directional filters into gradient energy{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">√(Gₓ² + Gᵧ²)</tspan>
          </text>
          <text x="24" y="266" className="fill-slate-800 text-[8.3px]">
            • Block 2 pools local responses into a 64×64 spatial saliency map of high-density regions
          </text>
          <text x="24" y="281" className="fill-cyan-900 text-[8.1px] font-medium">
            • Compare Flip, Contrast, or Blur perturbations across stages in the inference demo tab
          </text>

          {/* Bottom Right Card: GAP & Calibrated Softmax */}
          <rect x="376" y="218" width="352" height="72" rx="7" fill="#ecfdf5" stroke="#6ee7b7" strokeWidth="1.1" />
          <text x="388" y="235" className="fill-emerald-950 text-[9.6px] font-semibold">
            Global Average Pooling &amp; Softmax Decision
          </text>
          <text x="388" y="251" className="fill-slate-800 text-[8.3px]">
            • GAP compresses each spatial map into one scalar, forming feature vector{' '}
            <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">g</tspan> ∈ ℝ⁶
          </text>
          <text x="388" y="266" className="fill-slate-800 text-[8.3px]">
            • Linear projection <tspan className="font-mono text-[7.7px]">z = Wg + b</tspan> maps pooled activations to domain class logits
          </text>
          <text x="388" y="281" className="fill-emerald-900 text-[8.1px] font-medium">
            • Softmax normalizes logits into probabilities summing to 100% for class prediction
          </text>
        </svg>
      );

    case 'complete-cnn-explorer-flow':
      return (
        <svg viewBox="0 0 740 300" className="w-full h-full">
          <defs>
            <marker id="arrow-arch-exp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
            <clipPath id="clip-exp-in">
              <rect x="27" y="53" width="70" height="70" rx="4" />
            </clipPath>
            <clipPath id="clip-exp-s1">
              <rect x="155" y="59" width="58" height="58" rx="4" />
            </clipPath>
            <clipPath id="clip-exp-s2">
              <rect x="278" y="65" width="46" height="46" rx="4" />
            </clipPath>
            <clipPath id="clip-exp-s3">
              <rect x="394" y="70" width="36" height="36" rx="4" />
            </clipPath>

            {/* Stage 1 Filter: Oriented Sobel Edges */}
            <filter id="exp-conv1" colorInterpolationFilters="sRGB">
              <feConvolveMatrix
                in="SourceGraphic"
                order="3"
                kernelMatrix="-1 0 1 -2 0 2 -1 0 1"
                preserveAlpha="true"
                edgeMode="duplicate"
                result="edges"
              />
              <feColorMatrix
                in="edges"
                type="matrix"
                values="0.22 0.22 0.22 0 0.05  0.65 0.65 0.65 0 0.12  0.95 0.95 0.95 0 0.22  0 0 0 1 0"
              />
            </filter>

            {/* Stage 2 Filter: Structural Multi-Edge Contours */}
            <filter id="exp-conv2" colorInterpolationFilters="sRGB">
              <feConvolveMatrix
                in="SourceGraphic"
                order="3"
                kernelMatrix="0 -1 0 -1 4 -1 0 -1 0"
                preserveAlpha="true"
                edgeMode="duplicate"
                result="lap"
              />
              <feColorMatrix
                in="lap"
                type="matrix"
                values="0.18 0.18 0.18 0 0.04  0.85 0.85 0.85 0 0.12  0.82 0.82 0.82 0 0.15  0 0 0 1 0"
              />
            </filter>

            {/* Stage 3 Filter: Deep Semantic Attention Map */}
            <filter id="exp-conv3" colorInterpolationFilters="sRGB">
              <feConvolveMatrix
                in="SourceGraphic"
                order="3"
                kernelMatrix="0 -1 0 -1 4 -1 0 -1 0"
                preserveAlpha="true"
                edgeMode="duplicate"
                result="lap"
              />
              <feGaussianBlur in="lap" stdDeviation="2.4" result="blur" />
              <feColorMatrix
                in="blur"
                type="matrix"
                values="1.6 1.2 0.3 0 0.10  0.7 1.1 0.3 0 0.06  1.3 0.6 1.8 0 0.24  0 0 0 1 0"
              />
            </filter>
          </defs>

          <text x="370" y="18" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Complete CNN Architecture Explorer: Layer Tensor Shapes, Parameter Budgets &amp; FLOPs
          </text>

          {/* Stage 1: Input Image 224x224x3 */}
          <rect x="10" y="28" width="104" height="174" rx="7" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="62" y="43" textAnchor="middle" className="fill-slate-900 text-[9.2px] font-semibold">
            1. RGB Input
          </text>
          <g clipPath="url(#clip-exp-in)">
            <image
              href="/src/assets/images/cv_sample_cat_1796134725936.jpg"
              x="27"
              y="53"
              width="70"
              height="70"
              preserveAspectRatio="xMidYMid slice"
            />
          </g>
          <rect x="27" y="53" width="70" height="70" rx="4" fill="none" stroke="#64748b" strokeWidth="1.1" />
          <text x="62" y="138" textAnchor="middle" className="fill-slate-900 text-[7.8px] font-mono font-semibold">
            224 × 224 × 3
          </text>
          <text x="62" y="152" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-700 text-[6.9px]">
            <tspan fontStyle="italic">X</tspan> ∈ ℝ<tspan dy="-2.5" fontSize="4.8">N×3×224×224</tspan>
          </text>
          <rect x="18" y="162" width="88" height="32" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.8" />
          <text x="62" y="175" textAnchor="middle" className="fill-slate-700 text-[7px] font-mono">
            Params: 0
          </text>
          <text x="62" y="187" textAnchor="middle" className="fill-slate-500 text-[6.8px] font-mono">
            FLOPs: 0
          </text>

          {/* Arrow 1 -> 2 */}
          <line x1="116" y1="88" x2="132" y2="88" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-arch-exp)" />
          <text x="124" y="80" textAnchor="middle" className="fill-slate-700 text-[6px] font-semibold">
            3×3
          </text>

          {/* Stage 2: Conv1 + ReLU + Pool1 */}
          <rect x="135" y="28" width="106" height="174" rx="7" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.2" />
          <text x="188" y="43" textAnchor="middle" className="fill-blue-950 text-[9.2px] font-semibold">
            2. Conv₁+Pool₁
          </text>
          {/* Depth stack slices */}
          <rect x="163" y="51" width="58" height="58" rx="4" fill="#bfdbfe" stroke="#60a5fa" strokeWidth="0.9" />
          <rect x="159" y="55" width="58" height="58" rx="4" fill="#93c5fd" stroke="#3b82f6" strokeWidth="0.9" />
          <rect x="155" y="59" width="58" height="58" rx="4" fill="#0f172a" />
          <image
            href="/src/assets/images/cv_sample_cat_1796134725936.jpg"
            x="155"
            y="59"
            width="58"
            height="58"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#clip-exp-s1)"
            filter="url(#exp-conv1)"
          />
          <rect x="155" y="59" width="58" height="58" rx="4" fill="none" stroke="#2563eb" strokeWidth="1.1" />
          <text x="188" y="134" textAnchor="middle" className="fill-blue-950 text-[7.8px] font-mono font-semibold">
            112 × 112 × 32
          </text>
          <text x="188" y="149" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-blue-900 text-[6.7px]">
            (<tspan fontStyle="italic">3·3·3+1</tspan>)·32 = 896
          </text>
          <rect x="143" y="162" width="90" height="32" rx="4" fill="#ffffff" stroke="#93c5fd" strokeWidth="0.8" />
          <text x="188" y="175" textAnchor="middle" className="fill-blue-950 text-[7px] font-mono">
            Params: 896
          </text>
          <text x="188" y="187" textAnchor="middle" className="fill-blue-700 text-[6.8px] font-mono">
            48.1M FLOPs
          </text>

          {/* Arrow 2 -> 3 */}
          <line x1="243" y1="88" x2="259" y2="88" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-arch-exp)" />
          <text x="251" y="80" textAnchor="middle" className="fill-slate-700 text-[6px] font-semibold">
            3×3
          </text>

          {/* Stage 3: Conv2 + ReLU + Pool2 */}
          <rect x="262" y="28" width="102" height="174" rx="7" fill="#f0fdfa" stroke="#0d9488" strokeWidth="1.2" />
          <text x="313" y="43" textAnchor="middle" className="fill-teal-950 text-[9.2px] font-semibold">
            3. Conv₂+Pool₂
          </text>
          <rect x="288" y="55" width="46" height="46" rx="4" fill="#99f6e4" stroke="#2dd4bf" strokeWidth="0.9" />
          <rect x="283" y="60" width="46" height="46" rx="4" fill="#5eead4" stroke="#14b8a6" strokeWidth="0.9" />
          <rect x="278" y="65" width="46" height="46" rx="4" fill="#0f172a" />
          <image
            href="/src/assets/images/cv_sample_cat_1796134725936.jpg"
            x="278"
            y="65"
            width="46"
            height="46"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#clip-exp-s2)"
            filter="url(#exp-conv2)"
          />
          <rect x="278" y="65" width="46" height="46" rx="4" fill="none" stroke="#0d9488" strokeWidth="1.1" />
          <text x="313" y="134" textAnchor="middle" className="fill-teal-950 text-[7.8px] font-mono font-semibold">
            56 × 56 × 64
          </text>
          <text x="313" y="149" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-teal-900 text-[6.7px]">
            (<tspan fontStyle="italic">9·32+1</tspan>)·64 = 18.5K
          </text>
          <rect x="270" y="162" width="86" height="32" rx="4" fill="#ffffff" stroke="#5eead4" strokeWidth="0.8" />
          <text x="313" y="175" textAnchor="middle" className="fill-teal-950 text-[7px] font-mono">
            Params: 18,496
          </text>
          <text x="313" y="187" textAnchor="middle" className="fill-teal-700 text-[6.8px] font-mono">
            232M FLOPs
          </text>

          {/* Arrow 3 -> 4 */}
          <line x1="366" y1="88" x2="382" y2="88" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-arch-exp)" />
          <text x="374" y="80" textAnchor="middle" className="fill-slate-700 text-[6px] font-semibold">
            3×3
          </text>

          {/* Stage 4: Conv3 + ReLU + Pool3 */}
          <rect x="385" y="28" width="102" height="174" rx="7" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.2" />
          <text x="436" y="43" textAnchor="middle" className="fill-indigo-950 text-[9.2px] font-semibold">
            4. Conv₃+Pool₃
          </text>
          <rect x="406" y="58" width="36" height="36" rx="4" fill="#c7d2fe" stroke="#818cf8" strokeWidth="0.9" />
          <rect x="400" y="64" width="36" height="36" rx="4" fill="#a5b4fc" stroke="#6366f1" strokeWidth="0.9" />
          <rect x="394" y="70" width="36" height="36" rx="4" fill="#0f172a" />
          <image
            href="/src/assets/images/cv_sample_cat_1796134725936.jpg"
            x="394"
            y="70"
            width="36"
            height="36"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#clip-exp-s3)"
            filter="url(#exp-conv3)"
          />
          <rect x="394" y="70" width="36" height="36" rx="4" fill="none" stroke="#4f46e5" strokeWidth="1.1" />
          <text x="436" y="134" textAnchor="middle" className="fill-indigo-950 text-[7.8px] font-mono font-semibold">
            28 × 28 × 128
          </text>
          <text x="436" y="149" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-indigo-900 text-[6.7px]">
            (<tspan fontStyle="italic">9·64+1</tspan>)·128 = 73.9K
          </text>
          <rect x="393" y="162" width="86" height="32" rx="4" fill="#ffffff" stroke="#a5b4fc" strokeWidth="0.8" />
          <text x="436" y="175" textAnchor="middle" className="fill-indigo-950 text-[7px] font-mono">
            Params: 73,856
          </text>
          <text x="436" y="187" textAnchor="middle" className="fill-indigo-700 text-[6.8px] font-mono">
            231M FLOPs
          </text>

          {/* Arrow 4 -> 5 */}
          <line x1="489" y1="88" x2="506" y2="88" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-arch-exp)" />
          <text x="497.5" y="80" textAnchor="middle" className="fill-slate-700 text-[6px] font-semibold">
            GAP
          </text>

          {/* Stage 5: GAP -> FC -> Softmax Classifier Head */}
          <rect x="509" y="28" width="221" height="174" rx="7" fill="#ecfdf5" stroke="#059669" strokeWidth="1.3" />
          <text x="619.5" y="43" textAnchor="middle" className="fill-emerald-950 text-[9.2px] font-semibold">
            5. Classification Head (GAP → FC → Softmax)
          </text>

          {/* GAP Column */}
          <rect x="518" y="54" width="44" height="82" rx="4" fill="#ffffff" stroke="#6ee7b7" strokeWidth="0.9" />
          <text x="540" y="67" textAnchor="middle" className="fill-emerald-950 text-[7.5px] font-semibold">
            GAP
          </text>
          {[76, 88, 100, 112, 124].map((cy) => (
            <circle key={cy} cx="540" cy={cy} r="3.2" fill="#0d9488" />
          ))}

          {/* Dense Connections */}
          {[76, 88, 100, 112, 124].map((y1) =>
            [82, 96, 110, 124].map((y2) => (
              <line key={`${y1}-${y2}`} x1="562" y1={y1} x2="584" y2={y2} stroke="#34d399" strokeWidth="0.7" opacity="0.7" />
            ))
          )}

          {/* FC Linear Box */}
          <rect x="584" y="64" width="46" height="72" rx="4" fill="#ffffff" stroke="#34d399" strokeWidth="0.9" />
          <text x="607" y="76" textAnchor="middle" className="fill-emerald-950 text-[7.5px] font-semibold">
            Linear
          </text>
          <text x="607" y="94" textAnchor="middle" className="fill-slate-700 text-[6.8px] font-mono">
            128→10
          </text>
          <text x="607" y="108" textAnchor="middle" className="fill-emerald-800 text-[6.7px] font-mono">
            1,290
          </text>
          <text x="607" y="121" textAnchor="middle" className="fill-slate-500 text-[6.3px]">
            params
          </text>

          <line x1="631" y1="100" x2="644" y2="100" stroke="#059669" strokeWidth="1.2" markerEnd="url(#arrow-arch-exp)" />

          {/* Softmax Bars */}
          <rect x="646" y="54" width="76" height="82" rx="4" fill="#ffffff" stroke="#34d399" strokeWidth="0.9" />
          <text x="684" y="66" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-emerald-950 text-[7.3px] font-semibold">
            Softmax <tspan fontStyle="italic">P</tspan>(<tspan fontStyle="italic">y|X</tspan>)
          </text>
          {[
            { lbl: 'Tabby', p: '95%', w: 54, y: 80, c: '#059669', b: true },
            { lbl: 'Tiger', p: '3%', w: 8, y: 98, c: '#34d399', b: false },
            { lbl: 'Lynx', p: '2%', w: 5, y: 116, c: '#6ee7b7', b: false },
          ].map((r) => (
            <g key={r.lbl}>
              <text x="651" y={r.y} className={`text-[6.6px] ${r.b ? 'fill-slate-900 font-bold' : 'fill-slate-500'}`}>
                {r.lbl}
              </text>
              <text x="717" y={r.y} textAnchor="end" className={`font-mono text-[6.5px] ${r.b ? 'fill-emerald-800 font-bold' : 'fill-slate-500'}`}>
                {r.p}
              </text>
              <rect x="651" y={r.y + 2.5} width="66" height="4" rx="1.5" fill="#e2e8f0" />
              <rect x="651" y={r.y + 2.5} width={r.w} height="4" rx="1.5" fill={r.c} />
            </g>
          ))}

          {/* Head equation strip */}
          <rect x="518" y="144" width="204" height="50" rx="4" fill="#ffffff" stroke="#6ee7b7" strokeWidth="0.8" />
          <text x="620" y="158" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[7.3px]">
            <tspan fontStyle="italic">H</tspan><tspan dy="2" fontSize="5">out</tspan>
            <tspan dy="-2"> = ⌊(</tspan><tspan fontStyle="italic">H</tspan><tspan dy="2" fontSize="5">in</tspan>
            <tspan dy="-2"> + 2</tspan><tspan fontStyle="italic">P</tspan>
            <tspan> − </tspan><tspan fontStyle="italic">K</tspan><tspan>) / </tspan><tspan fontStyle="italic">S</tspan>
            <tspan>⌋ + 1</tspan>
          </text>
          <text x="620" y="173" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-800 text-[7.1px]">
            <tspan fontStyle="italic">N</tspan><tspan dy="2" fontSize="5">params</tspan>
            <tspan dy="-2"> = (</tspan><tspan fontStyle="italic">K</tspan><tspan dy="2" fontSize="5">h</tspan>
            <tspan dy="-2" fontStyle="italic">K</tspan><tspan dy="2" fontSize="5">w</tspan>
            <tspan dy="-2" fontStyle="italic">C</tspan><tspan dy="2" fontSize="5">in</tspan>
            <tspan dy="-2"> + 1)</tspan><tspan fontStyle="italic">C</tspan><tspan dy="2" fontSize="5">out</tspan>
          </text>
          <text x="620" y="187" textAnchor="middle" className="fill-emerald-900 text-[7px] font-mono font-semibold">
            GAP compresses 28×28×128 (100K) → 128-D
          </text>

          {/* Bottom Left Card: Architectural Scale Comparison */}
          <rect x="10" y="212" width="356" height="78" rx="7" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.1" />
          <text x="22" y="229" className="fill-blue-950 text-[9.6px] font-semibold">
            Architectural Scale Comparison: ImageNet (224×224) vs. CIFAR-10 (32×32)
          </text>
          <text x="22" y="246" className="fill-slate-800 text-[8.2px]">
            • <tspan className="font-semibold">ImageNet-Style (224×224×3)</tspan>: 94.5K params · 511M FLOPs across 3 Conv-Pool stages
          </text>
          <text x="22" y="261" className="fill-slate-800 text-[8.2px]">
            • <tspan className="font-semibold">Compact CIFAR-10 (32×32×3)</tspan>: 24.8K params · 8.4M FLOPs (60× lower compute)
          </text>
          <text x="22" y="278" className="fill-blue-900 text-[8px] font-medium">
            • Replacing Flatten (100,352×10 = 1.0M params) with GAP saves 99.8% of classifier weights
          </text>

          {/* Bottom Right Card: Spatial-to-Channel Tradeoff */}
          <rect x="376" y="212" width="354" height="78" rx="7" fill="#ecfdf5" stroke="#6ee7b7" strokeWidth="1.1" />
          <text x="388" y="229" className="fill-emerald-950 text-[9.6px] font-semibold">
            Balanced Compute: Spatial Compression vs. Channel Expansion
          </text>
          <text x="388" y="246" className="fill-slate-800 text-[8.2px]">
            • Halving (<tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">H, W</tspan>) shrinks spatial area 4× while doubling channels <tspan fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">C</tspan> keeps FLOPs balanced
          </text>
          <text x="388" y="261" className="fill-slate-800 text-[8.2px]">
            • Stage 2 (56×56, 32→64) and Stage 3 (28×28, 64→128) both execute ~231M FLOPs
          </text>
          <text x="388" y="278" className="fill-emerald-900 text-[8px] font-medium">
            • Every block transition strictly obeys Chapters 2–4 output geometry &amp; parameter laws
          </text>
        </svg>
      );

    case 'final-synthesis-map':
      return (
        <svg viewBox="0 0 740 300" className="w-full h-full">
          <defs>
            <marker id="arrow-syn-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
            </marker>
          </defs>

          <text x="370" y="19" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
            Course Summary: Six CNN Foundations &amp; Governing Equations
          </text>

          {/* Row 1 Card 1: Image Tensors */}
          <rect x="12" y="30" width="228" height="92" rx="7" fill="#f8fafc" stroke="#64748b" strokeWidth="1.2" />
          <text x="24" y="47" className="fill-slate-900 text-[9.8px] font-semibold">
            1. Image Tensors &amp; Normalization
          </text>
          <text x="24" y="63" className="fill-slate-700 text-[8.2px]">
            • Rank-4 NCHW layout preserves 2D locality
          </text>
          <rect x="24" y="72" width="204" height="40" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.9" />
          <text x="126" y="88" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-900 text-[8.4px]">
            <tspan fontStyle="italic">X</tspan> ∈ ℝ<tspan dy="-2.5" fontSize="5.6">N×C×H×W</tspan>
          </text>
          <text x="126" y="103" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-700 text-[8px]">
            <tspan fontStyle="italic">x̂</tspan> = (<tspan fontStyle="italic">x</tspan> − <tspan fontStyle="italic">μ</tspan>) / <tspan fontStyle="italic">σ</tspan>
          </text>

          <line x1="242" y1="76" x2="254" y2="76" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-syn-slate)" />

          {/* Row 1 Card 2: 2D Convolution & Geometry */}
          <rect x="256" y="30" width="228" height="92" rx="7" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.2" />
          <text x="268" y="47" className="fill-blue-950 text-[9.8px] font-semibold">
            2. 2D Convolution &amp; Geometry
          </text>
          <text x="268" y="63" className="fill-slate-700 text-[8.2px]">
            • Shared filters compute local cross-correlation
          </text>
          <rect x="268" y="72" width="204" height="40" rx="4" fill="#ffffff" stroke="#93c5fd" strokeWidth="0.9" />
          <text x="370" y="88" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-blue-950 text-[8.2px]">
            <tspan fontStyle="italic">Y</tspan><tspan dy="2" fontSize="5.4">k</tspan><tspan dy="-2"> = </tspan>
            <tspan fontStyle="italic">b</tspan><tspan dy="2" fontSize="5.4">k</tspan><tspan dy="-2"> + Σ</tspan><tspan dy="2" fontSize="5.4">c</tspan>
            <tspan dy="-2"> </tspan><tspan fontStyle="italic">X</tspan><tspan dy="2" fontSize="5.4">c</tspan><tspan dy="-2"> ∗ </tspan>
            <tspan fontStyle="italic">W</tspan><tspan dy="2" fontSize="5.4">k,c</tspan>
          </text>
          <text x="370" y="103" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-blue-900 text-[7.8px]">
            <tspan fontStyle="italic">H</tspan><tspan dy="2" fontSize="5.2">out</tspan><tspan dy="-2"> = ⌊(</tspan>
            <tspan fontStyle="italic">H</tspan><tspan dy="2" fontSize="5.2">in</tspan><tspan dy="-2">+2</tspan>
            <tspan fontStyle="italic">P</tspan><tspan>−</tspan><tspan fontStyle="italic">K</tspan><tspan>)/</tspan>
            <tspan fontStyle="italic">S</tspan><tspan>⌋+1 · (</tspan><tspan fontStyle="italic">K</tspan><tspan dy="-2" fontSize="5.2">2</tspan>
            <tspan dy="2" fontStyle="italic">C</tspan><tspan dy="2" fontSize="5.2">in</tspan><tspan dy="-2">+1)</tspan>
            <tspan fontStyle="italic">C</tspan><tspan dy="2" fontSize="5.2">out</tspan>
          </text>

          <line x1="486" y1="76" x2="498" y2="76" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-syn-slate)" />

          {/* Row 1 Card 3: Nonlinearity & Pooling */}
          <rect x="500" y="30" width="228" height="92" rx="7" fill="#f0fdfa" stroke="#0d9488" strokeWidth="1.2" />
          <text x="512" y="47" className="fill-teal-950 text-[9.8px] font-semibold">
            3. Nonlinearity &amp; Pooling
          </text>
          <text x="512" y="63" className="fill-slate-700 text-[8.2px]">
            • Sparse activations + spatial compression
          </text>
          <rect x="512" y="72" width="204" height="40" rx="4" fill="#ffffff" stroke="#5eead4" strokeWidth="0.9" />
          <text x="614" y="88" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-teal-950 text-[8.2px]">
            ReLU(<tspan fontStyle="italic">z</tspan>) = max(0, <tspan fontStyle="italic">z</tspan>)
          </text>
          <text x="614" y="103" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-teal-900 text-[7.9px]">
            MaxPool<tspan dy="2" fontSize="5.2">2×2</tspan><tspan dy="-2"> (</tspan><tspan fontStyle="italic">H,W</tspan> ÷ 2) · GAP(<tspan fontStyle="italic">F</tspan><tspan dy="2" fontSize="5.2">c</tspan><tspan dy="-2">)</tspan>
          </text>

          {/* Row 1 -> Row 2 dashed connector */}
          <path d="M 614 123 L 614 134 L 126 134 L 126 144" fill="none" stroke="#475569" strokeWidth="1.3" strokeDasharray="3.5 2" markerEnd="url(#arrow-syn-slate)" />

          {/* Row 2 Card 4: Loss & Backprop */}
          <rect x="12" y="147" width="228" height="92" rx="7" fill="#fff7ed" stroke="#d97706" strokeWidth="1.2" />
          <text x="24" y="164" className="fill-amber-950 text-[9.8px] font-semibold">
            4. Loss, Softmax &amp; Optimization
          </text>
          <text x="24" y="180" className="fill-slate-700 text-[8.2px]">
            • Calibrated probabilities &amp; gradient descent
          </text>
          <rect x="24" y="189" width="204" height="40" rx="4" fill="#ffffff" stroke="#fcd34d" strokeWidth="0.9" />
          <text x="126" y="205" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-amber-950 text-[8.2px]">
            <tspan fontStyle="italic">p̂</tspan><tspan dy="2" fontSize="5.2">c</tspan><tspan dy="-2"> = </tspan>
            <tspan fontStyle="italic">e</tspan><tspan dy="-2.5" fontSize="5.2">z_c</tspan><tspan dy="2.5"> / Σ</tspan><tspan dy="2" fontSize="5.2">j</tspan>
            <tspan dy="-2"> </tspan><tspan fontStyle="italic">e</tspan><tspan dy="-2.5" fontSize="5.2">z_j</tspan>
          </text>
          <text x="126" y="220" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-amber-900 text-[8px]">
            ℒ<tspan dy="2" fontSize="5.2">CE</tspan><tspan dy="-2"> = −Σ </tspan>
            <tspan fontStyle="italic">y</tspan><tspan dy="2" fontSize="5.2">c</tspan><tspan dy="-2"> log </tspan>
            <tspan fontStyle="italic">p̂</tspan><tspan dy="2" fontSize="5.2">c</tspan><tspan dy="-2"> · </tspan>
            <tspan fontStyle="italic">θ</tspan> ← <tspan fontStyle="italic">θ</tspan> − <tspan fontStyle="italic">η</tspan>∇ℒ
          </text>

          <line x1="242" y1="193" x2="254" y2="193" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-syn-slate)" />

          {/* Row 2 Card 5: Regularization & ResNet */}
          <rect x="256" y="147" width="228" height="92" rx="7" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.2" />
          <text x="268" y="164" className="fill-indigo-950 text-[9.8px] font-semibold">
            5. Normalization &amp; Residual Blocks
          </text>
          <text x="268" y="180" className="fill-slate-700 text-[8.2px]">
            • Uninterrupted gradient paths in deep nets
          </text>
          <rect x="268" y="189" width="204" height="40" rx="4" fill="#ffffff" stroke="#a5b4fc" strokeWidth="0.9" />
          <text x="370" y="205" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-indigo-950 text-[8.2px]">
            BN(<tspan fontStyle="italic">x</tspan>) = <tspan fontStyle="italic">γ x̂</tspan> + <tspan fontStyle="italic">β</tspan>
          </text>
          <text x="370" y="220" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-indigo-900 text-[8px]">
            <tspan fontStyle="italic">y</tspan> = ℱ(<tspan fontStyle="italic">x</tspan>) + <tspan fontStyle="italic">x</tspan> · Dropout(<tspan fontStyle="italic">p</tspan>)
          </text>

          <line x1="486" y1="193" x2="498" y2="193" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arrow-syn-slate)" />

          {/* Row 2 Card 6: Architectures & Vision Systems */}
          <rect x="500" y="147" width="228" height="92" rx="7" fill="#ecfdf5" stroke="#059669" strokeWidth="1.2" />
          <text x="512" y="164" className="fill-emerald-950 text-[9.8px] font-semibold">
            6. Vision Tasks &amp; Evaluation
          </text>
          <text x="512" y="180" className="fill-slate-700 text-[8.2px]">
            • Classify · Detect · Segment · Interpret
          </text>
          <rect x="512" y="189" width="204" height="40" rx="4" fill="#ffffff" stroke="#6ee7b7" strokeWidth="0.9" />
          <text x="614" y="205" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-emerald-950 text-[8px]">
            IoU = |<tspan fontStyle="italic">B</tspan><tspan dy="2" fontSize="5">p</tspan><tspan dy="-2">∩</tspan>
            <tspan fontStyle="italic">B</tspan><tspan dy="2" fontSize="5">gt</tspan><tspan dy="-2">| / |</tspan>
            <tspan fontStyle="italic">B</tspan><tspan dy="2" fontSize="5">p</tspan><tspan dy="-2">∪</tspan>
            <tspan fontStyle="italic">B</tspan><tspan dy="2" fontSize="5">gt</tspan><tspan dy="-2">|</tspan>
          </text>
          <text x="614" y="220" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-emerald-900 text-[7.9px]">
            Grad-CAM <tspan fontStyle="italic">L</tspan><tspan dy="-2.5" fontSize="5">c</tspan><tspan dy="2.5"> = ReLU(Σ </tspan>
            <tspan fontStyle="italic">α</tspan><tspan dy="2" fontSize="5">k</tspan><tspan dy="-4.5" fontSize="5">c</tspan>
            <tspan dy="2.5"> </tspan><tspan fontStyle="italic">A</tspan><tspan dy="-2.5" fontSize="5">k</tspan><tspan dy="2.5">) · </tspan>
            <tspan fontStyle="italic">F</tspan><tspan dy="2" fontSize="5">1</tspan>
          </text>

          {/* Bottom End-to-End Equation Bar */}
          <rect x="12" y="250" width="716" height="40" rx="7" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.1" />
          <text x="370" y="266" textAnchor="middle" className="fill-slate-900 text-[9.2px] font-semibold">
            End-to-End CNN Summary Pipeline
          </text>
          <text x="370" y="281" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" className="fill-slate-800 text-[8.4px]">
            Input <tspan fontStyle="italic">X</tspan> → [Conv2d(<tspan fontStyle="italic">K,S,P</tspan>) → BatchNorm → ReLU → MaxPool]<tspan dy="-2.5" fontSize="5.4">×L</tspan>
            <tspan dy="2.5"> → GAP → Linear(<tspan fontStyle="italic">Wg+b</tspan>) → Softmax </tspan>
            <tspan fontStyle="italic">p̂</tspan><tspan> → Minimize ℒ</tspan><tspan dy="2" fontSize="5.4">CE</tspan>
          </text>
        </svg>
      );

    default:
      return null;
  }
};
