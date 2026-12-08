import { SlideContent } from './types';

export const CHAPTER_2_SLIDES: SlideContent[] = [
  {
    id: 7,
    chapterId: 2,
    title: 'Understanding Convolution',
    objective: 'Define discrete $2\\text{D}$ convolution (cross-correlation in deep learning) and relate the kernel and input image mathematically.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Discrete $2\\text{D}$ Spatial Filtering',
        body: 'In CNNs, convolution slides a small learnable weight matrix $W$ (kernel) over an input $2\\text{D}$ grid $X$, computing local weighted sums at every spatial offset $(i, j)$.',
      },
      {
        heading: 'Convolution vs. Cross-Correlation',
        body: 'Signal processing defines $(X * W)$ with a $180^\\circ$ kernel flip $(i-m, j-n)$, whereas CNN frameworks evaluate cross-correlation $(X \\star W)$ without flipping since weights $W$ are learned directly.',
      },
      {
        heading: 'Intuitive Template Matching',
        body: 'Each output value $Y(i, j)$ measures the inner-product similarity between the local image patch and the kernel template $W$.',
      },
    ],
    keyTakeaway: '$2\\text{D}$ convolution computes localized inner products between a sliding kernel and input patches, producing a $2\\text{D}$ response map.',
    equation: {
      title: '$2\\text{D}$ Discrete Convolution (CNN Cross-Correlation)',
      latex: 'Y(i,j)=\\sum_{m=0}^{K_h-1}\\sum_{n=0}^{K_w-1} X(i+m,\\,j+n)\\,W(m,n)',
      symbols: [
        { symbol: 'X', meaning: 'Input feature map or image matrix' },
        { symbol: 'W', meaning: 'Learnable kernel of size $K_h \\times K_w$' },
        { symbol: 'Y(i,j)', meaning: 'Output activation at spatial location $(i, j)$' },
      ],
      interpretation: 'Aggregates element-wise products across a $K_h \\times K_w$ neighborhood anchored at top-left coordinate $(i, j)$.',
      numericalExample: 'If patch $= \\begin{bmatrix}1 & 0\\\\ 2 & 1\\end{bmatrix}$ and $W = \\begin{bmatrix}1 & -1\\\\ 0 & 2\\end{bmatrix}$, then $Y(0,0) = 1(1) + 0(-1) + 2(0) + 1(2) = 3$.',
      architecturalLink: 'Forms the fundamental linear operator inside every $\\text{nn.Conv2d}$ layer.',
    },
    diagramId: 'convolution-sliding-window',
    diagramCaption: 'Comparison of $180^\\circ$-flipped mathematical convolution $(X * W)$ vs. unflipped CNN cross-correlation $(X \\star W)$ used for template matching.',
  },
  {
    id: 8,
    chapterId: 2,
    title: 'Convolution Operation Step by Step',
    objective: 'Execute element-wise multiplication and summation step by step as a kernel slides over an input matrix.',
    estimatedMinutes: 9,
    concepts: [
      {
        heading: 'Step 1: Patch Alignment',
        body: 'Align the $K_h \\times K_w$ kernel over the top-left valid coordinates $(i \\cdot S,\\; j \\cdot S)$ of the (padded) input tensor $X$.',
      },
      {
        heading: 'Step 2: Hadamard (Element-Wise) Product',
        body: 'Multiply each overlaid input pixel $X(i\\cdot S + m,\\; j\\cdot S + n)$ by its corresponding kernel weight $W(m, n)$.',
      },
      {
        heading: 'Step 3: Summation & Bias Addition',
        body: 'Sum all $K_h \\cdot K_w$ products and add scalar bias $b$ to write $Y(i, j)$, then slide to the next position.',
      },
    ],
    keyTakeaway: 'Every scalar in an output feature map equals the dot product of one local receptive patch and the filter weights.',
    equation: {
      title: 'Single-Position Inner Product with Bias',
      latex: 'Y(i,j) = b + \\sum_{m=0}^{K_h-1}\\sum_{n=0}^{K_w-1} X(i\\cdot S + m,\\, j\\cdot S + n)\\,W(m,n)',
      symbols: [
        { symbol: 'S', meaning: 'Stride step size between adjacent windows' },
        { symbol: 'b', meaning: 'Learnable scalar bias offset' },
      ],
      interpretation: 'Demonstrates how stride $S$ spaces out consecutive receptive windows across rows and columns.',
      numericalExample: 'With Sobel $X$ $[-1,0,1;\\, -2,0,2;\\, -1,0,1]$ over $[10,10,0;\\, 10,10,0;\\, 10,10,0]$, sum $= -10 - 20 - 10 = -40$.',
      architecturalLink: 'Open the Interactive Simulator tab to step through every $6 \\times 6$ patch product and bias addition live.',
    },
    diagramId: 'kernel-feature-map',
    diagramCaption: 'Element-wise patch multiplication producing one output feature map entry $Y(i,j)$.',
    interactiveLab: 'convolution-simulator',
  },
  {
    id: 9,
    chapterId: 2,
    title: 'Understanding Convolution Kernels',
    objective: 'Compare classical hand-crafted kernels (edge detection, sharpening, blurring) and interpret why CNNs learn kernels automatically.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Edge Detection (Sobel & Laplacian)',
        body: 'Discrete finite-difference kernels (first-order $\\nabla_x, \\nabla_y$ Sobel and second-order $\\nabla^2$ Laplacian) satisfy $\\sum W = 0$, suppressing flat intensities while spiking at boundaries.',
      },
      {
        heading: 'Sharpening & High-Pass Filters',
        body: 'Center-surround kernels (e.g., center $+5$, four neighbors $-1$, $\\sum W = 1$) amplify high-frequency contrast while preserving DC (Direct Current / zero-frequency) brightness.',
      },
      {
        heading: 'Smoothing & Low-Pass Filters',
        body: 'Non-negative normalized kernels (Box or Gaussian blur, $\\sum W = 1$) attenuate high-frequency spatial noise via local averaging.',
      },
    ],
    keyTakeaway: 'A kernel’s weight pattern acts as a frequency and orientation selector; CNNs learn optimal task-specific kernels via backpropagation.',
    diagramId: 'kernel-comparison',
    diagramCaption: 'Weight patterns for Sobel edge detection, Laplacian sharpening, and Box smoothing kernels.',
    interactiveLab: 'feature-map-explorer',
    codeExample: {
      title: 'Applying Classical Kernels in PyTorch',
      language: 'python',
      inputShape: '(1, 1, 64, 64)',
      outputShape: '(1, 1, 62, 62)',
      code: `import torch
import torch.nn.functional as F

img = torch.randn(1, 1, 64, 64)
sobel_x = torch.tensor([
    [-1., 0., 1.],
    [-2., 0., 2.],
    [-1., 0., 1.]
]).view(1, 1, 3, 3)

edges = F.conv2d(img, sobel_x, stride=1, padding=0)
print("Edge map shape:", edges.shape)  # (1, 1, 62, 62)`,
      explanation: [
        'F.conv2d expects weights of shape $(C_{\\text{out}}, C_{\\text{in}}, K_h, K_w) = (1, 1, 3, 3)$.',
        'Valid convolution ($P=0$) shrinks $64 \\times 64$ to $62 \\times 62$.',
      ],
    },
  },
  {
    id: 10,
    chapterId: 2,
    title: 'Stride and Padding',
    objective: 'Control spatial output resolution and border information retention using Stride ($S$) and Zero Padding ($P$).',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Stride ($S$)',
        body: 'Stride $S$ specifies how many pixels the kernel advances horizontally and vertically per step. $S > 1$ subsamples the feature map directly during convolution.',
      },
      {
        heading: 'Zero Padding ($P$)',
        body: 'Appending $P$ rings of zeros around the image border prevents rapid spatial shrinkage and gives edge pixels equal participation in inner products.',
      },
      {
        heading: 'Valid vs. Same Convolution',
        body: 'Valid convolution uses $P = 0$ (output shrinks). Same convolution sets $P = (K - 1)/2$ for odd $K$ and $S = 1$ so $H_{\\text{out}} = H_{\\text{in}}$ and $W_{\\text{out}} = W_{\\text{in}}$.',
      },
    ],
    keyTakeaway: 'Padding preserves border features and spatial dimensions, while stride controls computational subsampling.',
    equation: {
      title: 'Same Padding Formula ($S = 1$, Odd Kernel $K$)',
      latex: 'S = 1,\\; P = \\frac{K - 1}{2} \\implies H_{\\text{out}} = H_{\\text{in}}',
      symbols: [
        { symbol: 'P', meaning: 'Symmetric zero-padding width on each side' },
        { symbol: 'K', meaning: 'Odd kernel dimension ($3, 5, 7$)' },
      ],
      interpretation: 'Adding $(K-1)/2$ border pixels ensures the kernel center visits every original pixel, preserving spatial resolution.',
      numericalExample: 'For $K=3$: $P=(3-1)/2 = 1$. For $K=5$: $P=(5-1)/2 = 2$. Input $32 \\times 32$ remains $32 \\times 32$.',
      architecturalLink: 'ResNet (Residual Network) and VGG (Visual Geometry Group) rely heavily on $K=3, P=1, S=1$ blocks to stack deep layers without losing spatial resolution prematurely.',
    },
    diagramId: 'stride-padding-comparison',
    diagramCaption: 'Visual comparison of Valid ($P=0, S=1$), Same ($P=1, S=1$), and Strided ($P=0, S=2$) convolutions.',
    interactiveLab: 'convolution-simulator',
  },
  {
    id: 11,
    chapterId: 2,
    title: 'Output Feature Map Dimensions',
    objective: 'Derive and verify the general spatial output dimension equations for arbitrary kernel size, stride, and padding.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Geometric Derivation',
        body: 'After adding $2P$ padded pixels along an axis of length $H_{\\text{in}}$, total length is $H_{\\text{in}} + 2P$. Subtracting $K_h$ gives the travel span divided by stride $S$.',
      },
      {
        heading: 'Floor Operator for Non-Divisible Steps',
        body: 'If the final stride step cannot fit a complete $K_h$ window inside the padded boundary, incomplete edge positions are dropped via floor rounding $\\lfloor \\cdot \\rfloor$.',
      },
      {
        heading: 'Verification with Numerical Examples',
        body: 'Always verify layer shape compatibility across deep pipelines using the closed-form dimension formulas for $H_{\\text{out}}$ and $W_{\\text{out}}$.',
      },
    ],
    keyTakeaway: 'Exact tensor dimension tracking prevents shape mismatch bugs between convolutional blocks and dense heads.',
    equation: {
      title: 'General Convolution Output Spatial Dimensions',
      latex: 'H_{\\mathrm{out}}=\\left\\lfloor\\frac{H_{\\mathrm{in}}+2P-K_h}{S}\\right\\rfloor+1, \\quad W_{\\mathrm{out}}=\\left\\lfloor\\frac{W_{\\mathrm{in}}+2P-K_w}{S}\\right\\rfloor+1',
      symbols: [
        { symbol: 'H_{\\text{in}}, W_{\\text{in}}', meaning: 'Input spatial height and width' },
        { symbol: 'P, S', meaning: 'Zero padding and stride' },
        { symbol: 'K_h, K_w', meaning: 'Kernel height and width' },
      ],
      interpretation: 'Counts the exact number of valid top-left kernel anchor positions across the padded tensor.',
      numericalExample: 'Input $227 \\times 227$, $K=11$, $S=4$, $P=0$ (AlexNet $\\text{Conv}_1$): $\\lfloor(227 + 0 - 11)/4\\rfloor + 1 = 216/4 + 1 = 55 \\to 55 \\times 55$.',
      architecturalLink: 'Identical geometry applies to $\\text{MaxPool2d}$ and $\\text{AvgPool2d}$ layers (typically $P=0$).',
    },
    diagramId: 'output-dimension-geometry',
    diagramCaption: 'Geometric alignment of padded input length $H_{\\text{in}}+2P$, kernel span $K$, and stride $S$.',
  },
  {
    id: 12,
    chapterId: 2,
    title: 'Multiple Channels and Filters',
    objective: 'Extend $2\\text{D}$ convolution to multi-channel inputs ($C_{\\text{in}}$) and filter banks ($C_{\\text{out}}$) producing $3\\text{D}$ output feature volumes.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Volumetric Multi-Channel Kernels',
        body: 'To process a $C_{\\text{in}}$-channel tensor (e.g., RGB with $C_{\\text{in}} = 3$), every filter must itself be a $3\\text{D}$ volume of shape $K_h \\times K_w \\times C_{\\text{in}}$.',
      },
      {
        heading: 'Channel Summation into One Feature Map',
        body: 'Each channel slice $W_{k,c}$ convolves with its matching input channel $X_c$, and all $C_{\\text{in}}$ results are summed element-wise plus bias $b_k$ to yield $1$ output map $Y_k$.',
      },
      {
        heading: 'Multiple Filters Create Output Depth',
        body: 'Stacking $C_{\\text{out}}$ independent $3\\text{D}$ filters produces $C_{\\text{out}}$ distinct $2\\text{D}$ feature maps, forming an $H_{\\text{out}} \\times W_{\\text{out}} \\times C_{\\text{out}}$ tensor.',
      },
    ],
    keyTakeaway: 'One volumetric filter collapses $C_{\\text{in}}$ input channels into $1$ feature map; $C_{\\text{out}}$ filters generate output depth $C_{\\text{out}}$.',
    equation: {
      title: 'Multi-Channel Convolution for Output Channel $k$',
      latex: 'Y_k(i,j) = b_k + \\sum_{c=0}^{C_{\\mathrm{in}}-1}\\sum_{m=0}^{K_h-1}\\sum_{n=0}^{K_w-1} X_c(iS+m,\\,jS+n)\\,W_{k,c}(m,n)',
      symbols: [
        { symbol: 'C_{\\mathrm{in}}', meaning: 'Number of input channels' },
        { symbol: 'k \\in [0, C_{\\mathrm{out}}-1]', meaning: 'Index of the $k$-th filter / output feature map' },
        { symbol: 'W_{k,c}', meaning: '$2\\text{D}$ weight slice of filter $k$ for input channel $c$' },
      ],
      interpretation: 'Simultaneously aggregates spatial neighborhoods $(m, n)$ and spectral/feature channels $c$ into a single activation.',
      numericalExample: 'Convolving $32 \\times 32 \\times 3$ with $16$ filters of $5 \\times 5 \\times 3$ ($S=1, P=0$) yields $28 \\times 28 \\times 16$. Setting $K=1$ performs per-pixel $1 \\times 1$ channel projection.',
      architecturalLink: 'The output depth $C_{\\text{out}}$ becomes $C_{\\text{in}}$ for the next convolutional layer in the network.',
    },
    diagramId: 'multi-channel-convolution',
    diagramCaption: '$3\\text{D}$ filter bank mapping $C_{\\text{in}}$ input channels into $C_{\\text{out}}$ stacked output feature maps.',
  },
];
