import { SlideContent } from './types';

export const CHAPTER_3_SLIDES: SlideContent[] = [
  {
    id: 13,
    chapterId: 3,
    title: 'Convolution Layer Architecture',
    objective: 'Synthesize the complete $\\text{nn.Conv2d}$ layer components: input tensor, filter bank, weight sharing, bias, and output feature maps.',
    estimatedMinutes: 7,
    concepts: [
      {
        heading: 'Filter Bank Tensor ($4\\text{D}$ Weights)',
        body: 'All learnable weights of a convolutional layer form a rank-$4$ tensor $W \\in \\mathbb{R}^{C_{\\text{out}} \\times C_{\\text{in}} \\times K_h \\times K_w}$, paired with a bias vector $\\mathbf{b} \\in \\mathbb{R}^{C_{\\text{out}}}$.',
      },
      {
        heading: 'Weight Sharing Across Space',
        body: 'Each filter’s weights are tied across all $H_{\\text{out}} \\times W_{\\text{out}}$ output coordinates, drastically curbing parameter counts and preventing positional overfitting.',
      },
      {
        heading: 'Feature Map Specialization',
        body: 'During training, different filters $W_k$ in the bank diverge to specialize in distinct visual cues (color blobs, oriented edges, corners).',
      },
    ],
    keyTakeaway: 'A convolutional layer is parameterized by a $4\\text{D}$ filter bank $W$ and bias vector $\\mathbf{b}$ shared uniformly across space.',
    diagramId: 'conv-layer-filter-bank',
    diagramCaption: 'Filter bank architecture transforming a $C_{\\text{in}}$ input volume into $C_{\\text{out}}$ output feature maps.',
    codeExample: {
      title: 'Inspecting PyTorch Conv2d Weight & Bias Shapes',
      language: 'python',
      inputShape: '(8, 3, 64, 64)',
      outputShape: '(8, 32, 64, 64)',
      code: `import torch
import torch.nn as nn

conv = nn.Conv2d(in_channels=3, out_channels=32, kernel_size=3, stride=1, padding=1)
x = torch.randn(8, 3, 64, 64)
y = conv(x)

print("Weight shape:", conv.weight.shape)  # (32, 3, 3, 3)
print("Bias shape:", conv.bias.shape)      # (32,)
print("Output shape:", y.shape)            # (8, 32, 64, 64)`,
      explanation: [
        'conv.weight has shape $(C_{\\text{out}}=32, C_{\\text{in}}=3, K_h=3, K_w=3) = 864$ weights.',
        'conv.bias adds $32$ learnable scalar offsets, totaling $896$ parameters.',
      ],
    },
  },
  {
    id: 14,
    chapterId: 3,
    title: 'Multiple Filters and Feature Hierarchy',
    objective: 'Explain how stacked convolutional layers compose low-level edges into mid-level textures and high-level semantic object parts.',
    estimatedMinutes: 7,
    concepts: [
      {
        heading: 'Early Layers: Low-Level Primitives',
        body: 'Filters in $\\text{Conv}_1$ behave like Gabor edge detectors and color-opponent blobs, responding to local contrast and simple line orientations.',
      },
      {
        heading: 'Middle Layers: Textures & Geometric Motifs',
        body: '$\\text{Conv}_2$ and $\\text{Conv}_3$ combine early edge maps into corners, curves, repeating grids, fur textures, and geometric contours.',
      },
      {
        heading: 'Deep Layers: Semantic Object Parts',
        body: 'Deep convolutional maps activate selectively for wheels, eyes, text characters, or animal faces, offering class-discriminative features.',
      },
    ],
    keyTakeaway: 'Depth enables compositional abstraction: each layer combines spatial configurations of the previous layer’s features.',
    diagramId: 'feature-hierarchy',
    diagramCaption: 'Three-tier abstraction hierarchy from pixel edges to semantic object representations.',
    interactiveLab: 'feature-hierarchy-lab',
  },
  {
    id: 15,
    chapterId: 3,
    title: 'Activation Functions',
    objective: 'Compare $\\text{ReLU}$ (Rectified Linear Unit), Sigmoid, $\\text{Tanh}$ (Hyperbolic Tangent), and Leaky $\\text{ReLU}$ mathematically and justify why nonlinearities are essential in CNNs.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Why Nonlinearity Is Mandatory',
        body: 'Without a nonlinear activation $\\sigma(\\cdot)$, stacking two linear convolutions $W_2 * (W_1 * X)$ collapses into a single linear operator, losing deep representational power.',
      },
      {
        heading: 'Sigmoid & Tanh Saturation',
        body: 'Sigmoid $\\sigma(x)$ squashes inputs to $(0, 1)$ and $\\tanh(x)$ to $(-1, 1)$. Both saturate for $|x| > 3$, causing gradients $\\sigma\'(x) \\to 0$ (vanishing gradient problem).',
      },
      {
        heading: 'ReLU & Leaky ReLU',
        body: 'ReLU (Rectified Linear Unit) maintains unit derivative $f\'(x) = 1$ for $x > 0$, accelerating convergence up to $6\\times$ over $\\tanh$. Leaky ReLU assigns a small slope $\\alpha$ for $x < 0$.',
      },
    ],
    keyTakeaway: 'Nonlinear activations break linearity between layers; ReLU variants prevent gradient saturation in positive activation regimes.',
    equation: {
      title: 'Canonical CNN Activation Functions',
      latex: '\\begin{aligned} \\text{ReLU}(x) &= \\max(0,x), & \\sigma(x) &= \\dfrac{1}{1+e^{-x}} \\\\[6pt] \\text{LeakyReLU}(x) &= \\max(\\alpha x, x), & \\tanh(x) &= \\dfrac{e^x-e^{-x}}{e^x+e^{-x}} \\end{aligned}',
      symbols: [
        { symbol: 'x \\in \\mathbb{R}', meaning: 'Pre-activation scalar output from convolution' },
        { symbol: '\\alpha \\in (0, 1)', meaning: 'Small negative slope (e.g., $0.01$–$0.2$) preventing zero gradients' },
      ],
      interpretation: 'ReLU acts as a piecewise-linear half-rectifier, avoiding saturation for $x > 0$ unlike bounded $\\sigma$ and $\\tanh$.',
      numericalExample: 'At $x = -2.0$ ($\\alpha = 0.01$): $\\text{ReLU} = 0.0$, $\\text{LeakyReLU} = -0.02$, $\\sigma(-2) = 0.119$, $\\tanh(-2) = -0.964$.',
      architecturalLink: 'Applied element-wise after $\\text{Conv2d}$ / $\\text{BatchNorm2d}$; modern backbones also adopt smooth $\\text{GELU}$ (Gaussian Error Linear Unit) or $\\text{SiLU}$ (Sigmoid Linear Unit) variants.',
    },
    diagramId: 'activation-curves',
    diagramCaption: 'ReLU clamping negative pre-activations and maintaining non-saturating positive slope.',
    interactiveLab: 'activation-explorer',
    hideDiagram: true,
  },
  {
    id: 16,
    chapterId: 3,
    title: 'ReLU and Feature Activation',
    objective: 'Analyze sparse feature maps produced by ReLU and diagnose the Dead ReLU phenomenon.',
    estimatedMinutes: 7,
    concepts: [
      {
        heading: 'Positive vs. Negative Feature Filtering',
        body: 'When a filter outputs negative correlation $z < 0$ at a pixel, ReLU clamps it to $0$, leaving only positive matches active in the feature map.',
      },
      {
        heading: 'Sparsity Benefits',
        body: 'Zeroing negative responses yields sparse representations where only relevant visual detectors fire, improving representational disentanglement.',
      },
      {
        heading: 'The Dead ReLU Problem',
        body: 'If a large gradient step pushes a neuron’s bias so negative that $z \\le 0$ for all training samples, its gradient $\\partial\\text{ReLU}/\\partial z = 0$ permanently blocks future updates.',
      },
    ],
    keyTakeaway: 'ReLU creates sparse, non-negative activation maps; careful initialization and moderate learning rates prevent Dead ReLU units.',
    equation: {
      title: 'ReLU Definition and Subgradient',
      latex: 'f(x)=\\max(0,x), \\qquad f\'(x)=\\begin{cases} 1 & x > 0 \\\\ 0 & x < 0 \\end{cases} \\;\\;(\\text{subgrad }\\in [0,1]\\text{ at }x=0)',
      symbols: [
        { symbol: 'f(x)', meaning: 'Post-activation feature value' },
        { symbol: 'f\'(x)', meaning: 'Local subgradient passed during backpropagation (set to $0$ at $x=0$)' },
      ],
      interpretation: 'Because $f\'(x) = 0$ for all $x < 0$, inactive neurons pass zero gradient backward to upstream weights.',
      numericalExample: 'Patch $\\begin{bmatrix}2.4 & -1.5\\\\ -0.4 & 3.1\\end{bmatrix} \\mapsto \\begin{bmatrix}2.4 & 0.0\\\\ 0.0 & 3.1\\end{bmatrix}$, with gradient mask $\\begin{bmatrix}1 & 0\\\\ 0 & 1\\end{bmatrix}$.',
      architecturalLink: 'Leaky ReLU, GELU, and Kaiming/He initialization mitigate dead units in deep CNNs.',
    },
    diagramId: 'relu-feature-map',
    diagramCaption: 'Element-wise ReLU thresholding $f(x) = \\max(0, x)$ applied to a convolutional response map.',
    interactiveLab: 'relu-sparsity-lab',
    hideDiagram: true,
  },
  {
    id: 17,
    chapterId: 3,
    title: 'Pooling Operations',
    objective: 'Contrast Max Pooling and Average Pooling and calculate spatial downsampling across feature maps.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Spatial Downsampling Purpose',
        body: 'Pooling summarizes local spatial regions independently per channel $c$, reducing memory footprint, computation, and sensitivity to small pixel shifts.',
      },
      {
        heading: 'Max Pooling',
        body: 'Selects $\\max(\\cdot)$ within each $K \\times K$ window, preserving the strongest feature presence regardless of its exact sub-window offset.',
      },
      {
        heading: 'Average Pooling',
        body: 'Computes the arithmetic mean $\\frac{1}{K^2}\\sum(\\cdot)$ of each $K \\times K$ region, capturing smooth background energy rather than sharp peak activations.',
      },
    ],
    keyTakeaway: 'Pooling reduces spatial resolution (typically $2 \\times 2$ with $S=2$, removing $75\\%$ of spatial positions) with zero learnable parameters.',
    equation: {
      title: '$2\\text{D}$ Max Pooling Output',
      latex: 'P(i,j,c) = \\max_{0 \\le m < K_h,\\; 0 \\le n < K_w} A(i\\cdot S + m,\\, j\\cdot S + n,\\, c)',
      symbols: [
        { symbol: 'A', meaning: 'Activated feature map before pooling' },
        { symbol: 'K_h \\times K_w', meaning: 'Pooling window size (commonly $2 \\times 2$)' },
        { symbol: 'S', meaning: 'Pooling stride (commonly $2$)' },
      ],
      interpretation: 'Extracts the dominant local response per channel without mixing information across different channels.',
      numericalExample: '$2 \\times 2$ $\\text{MaxPool}$ over $\\begin{bmatrix}1 & 3\\\\ 4 & 8\\end{bmatrix}$ returns $8$; $\\text{AvgPool}$ over the same window returns $(1+3+4+8)/4 = 4.0$.',
      architecturalLink: 'Reduces $H$ and $W$ by factor $S$ while keeping channel count $C$ unchanged.',
    },
    diagramId: 'pooling-comparison',
    diagramCaption: 'Side-by-side comparison of $2 \\times 2$ Max Pooling and Average Pooling with stride $S=2$.',
    interactiveLab: 'pooling-simulator',
    combineLabAndDiagram: true,
  },
  {
    id: 18,
    chapterId: 3,
    title: 'Complete Feature Extraction Pipeline',
    objective: 'Trace tensor dimensions, parameter counts, and feature abstractions across a multi-stage $\\text{Conv} \\to \\text{ReLU} \\to \\text{Pool}$ backbone.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Canonical Feature Block',
        body: 'Standard CNN backbones repeat the sequence $\\text{Conv} \\to \\text{BatchNorm}$ (Batch Normalization) $\\to \\text{ReLU} \\to \\text{Pool}$ to double channel capacity $C$ while halving $(H, W)$.',
      },
      {
        heading: 'Balanced Computational Cost',
        body: 'Because spatial area $H \\cdot W$ shrinks by $4\\times$ while both $C_{\\text{in}}$ and $C_{\\text{out}}$ double ($2C \\times 2C = 4C^2$), per-layer MACs (Multiply–Accumulate operations) $\\propto (HW/4)(4C^2) = HWC^2$ remain balanced.',
      },
      {
        heading: 'Inspecting Layer Transitions',
        body: 'Tracking exact tensor shapes $(N, C, H, W)$ at every intermediate stage ensures architectural consistency before dense or global pooling heads.',
      },
    ],
    keyTakeaway: 'Halving $(H, W)$ while doubling channels $C$ keeps per-stage FLOPs (Floating-Point Operations) invariant as representations become deeper and more semantic.',
    diagramId: 'feature-extraction-flow',
    diagramCaption: 'Complete multi-stage CNN feature extraction pipeline with tensor dimensions.',
    interactiveLab: 'feature-pipeline-lab',
    combineLabAndDiagram: true,
  },
];
