import { SlideContent } from './types';

export const CHAPTER_1_SLIDES: SlideContent[] = [
  {
    id: 1,
    chapterId: 1,
    title: 'Introduction to Convolutional Neural Networks',
    objective: 'Distinguish Convolutional Neural Networks from classical Artificial Neural Networks and identify core Computer Vision tasks.',
    estimatedMinutes: 7,
    concepts: [
      {
        heading: 'Deep Learning & Visual Perception',
        body: 'Deep Learning learns compositional feature mappings $\\Phi_\\theta: \\mathcal{X} \\to \\mathcal{Z}$ directly from raw pixel arrays, replacing hand-engineered descriptors such as SIFT (Scale-Invariant Feature Transform) or HOG (Histogram of Oriented Gradients).',
      },
      {
        heading: 'Why CNNs (Convolutional Neural Networks) Replaced Traditional ANNs (Artificial Neural Networks)',
        body: 'Standard MLPs (Multilayer Perceptrons) flatten $2\\text{D}$ images into $1\\text{D}$ vectors, destroying spatial neighborhoods and causing parameter explosion. CNNs preserve $2\\text{D}$ lattice topology through local receptive fields.',
      },
      {
        heading: 'Locality & Spatial Weight Sharing',
        body: 'Nearby pixels form strongly correlated local motifs (edges, corners, textures) that can appear anywhere in an image, allowing each convolutional filter to reuse just $\\mathcal{O}(K^2)$ shared weights across all coordinates with translation equivariance.',
      },
      {
        heading: 'Core Computer Vision Tasks',
        body: 'CNNs unify image classification (scene-level posterior estimation), object detection (bounding-box regression and labeling), and semantic/instance segmentation (dense pixel-wise prediction).',
      },
    ],
    keyTakeaway: 'Convolutional layers preserve $2\\text{D}$ spatial structure and achieve translation-equivariant feature extraction with $\\mathcal{O}(K^2)$ shared weights per filter.',
    diagramId: 'cnn-vs-ann',
    diagramCaption: 'Top: Conventional MLP flattens $2\\text{D}$ pixels immediately into dense FC layers. Bottom: Conventional CNN alternates $\\text{Conv}+\\text{ReLU}$ and Pooling blocks before Flatten and $\\text{FC}+\\text{Softmax}$.',
    hideUpperCard: true,
  },
  {
    id: 2,
    chapterId: 1,
    title: 'Digital Image Representation',
    objective: 'Represent grayscale and RGB digital images as discrete pixel intensity grids with Height, Width, and Channel axes.',
    estimatedMinutes: 7,
    concepts: [
      {
        heading: 'Pixels & Spatial Resolution',
        body: 'A digital image is a discrete $2\\text{D}$ lattice of picture elements (pixels). Resolution $H \\times W$ specifies the number of vertical rows ($H$) and horizontal columns ($W$).',
      },
      {
        heading: 'Grayscale vs. RGB (Red–Green–Blue) Color Channels',
        body: 'Grayscale images have $C = 1$ intensity plane. RGB color images stack $C = 3$ aligned planes corresponding to Red, Green, and Blue spectral intensities.',
      },
      {
        heading: 'Intensity Range & Normalization',
        body: 'Standard $8$-bit images store integer intensities in $[0, 255]$. Before feeding a CNN, values are normalized to $[0.0, 1.0]$ or zero-centered via dataset mean $\\mu_c$ and standard deviation $\\sigma_c$.',
      },
    ],
    keyTakeaway: 'Every digital image is a numerical array of shape $H \\times W \\times C$ whose normalized floating-point values stabilize gradient optimization.',
    equation: {
      title: 'Channel-Wise Pixel Normalization',
      latex: '\\tilde{X}_{i,j,c} = \\frac{X_{i,j,c} / 255 - \\mu_c}{\\sigma_c}',
      symbols: [
        { symbol: 'X_{i,j,c}', meaning: 'Raw intensity at row $i$, col $j$, channel $c$' },
        { symbol: '\\mu_c, \\sigma_c', meaning: 'Channel mean and standard deviation' },
      ],
      interpretation: 'Rescales raw pixel bytes into zero-mean, unit-variance floating-point inputs so activations stay in well-conditioned gradient regions.',
      numericalExample: 'For $R=204$, $\\mu_R=0.485$, $\\sigma_R=0.229$: $(204/255 - 0.485)/0.229 = (0.800 - 0.485)/0.229 \\approx +1.376$.',
      architecturalLink: 'Normalized tensors prevent initial $\\text{Conv}_1$ pre-activations from saturating or exploding.',
    },
    diagramId: 'pixel-matrix',
    diagramCaption: 'Mapping $8$-bit grayscale pixel intensities $[0, 255]$ to normalized floating-point tensors $[0.0, 1.0]$.',
    codeExample: {
      title: 'Image Normalization: NumPy Array vs. PyTorch Tensor',
      language: 'python',
      primaryFramework: 'NumPy',
      inputShape: '(224, 224, 3) uint8',
      outputShape: '(224, 224, 3) float32',
      code: `import numpy as np

# Raw HWC uint8 image [0..255]
img = np.random.randint(0, 256, (224, 224, 3), dtype=np.uint8)
x = img.astype(np.float32) / 255.0

mean = np.array([0.485, 0.456, 0.406], dtype=np.float32)
std = np.array([0.229, 0.224, 0.225], dtype=np.float32)
norm_np = (x - mean) / std
print(norm_np.shape, norm_np.dtype)`,
      secondaryListing: {
        framework: 'PyTorch',
        title: 'Channel-First $\\text{CHW}$ (Channel–Height–Width) Tensor',
        inputShape: '(224, 224, 3) uint8',
        outputShape: '(3, 224, 224) float32',
        code: `import torch

# Reorder HWC -> CHW and scale to [0, 1]
t = torch.from_numpy(img).permute(2, 0, 1).float() / 255.0

mean = torch.tensor([0.485, 0.456, 0.406]).view(3, 1, 1)
std = torch.tensor([0.229, 0.224, 0.225]).view(3, 1, 1)
norm_pt = (t - mean) / std
print(norm_pt.shape, norm_pt.dtype)`,
      },
      explanation: [
        'NumPy keeps $(H, W, C)$ order and broadcasts $(3,)$ mean/std across the trailing channel axis.',
        'PyTorch uses permute$(2, 0, 1)$ for $(C, H, W)$ order and $(3, 1, 1)$ mean/std broadcasting.',
      ],
    },
  },
  {
    id: 3,
    chapterId: 1,
    title: 'Mathematical Representation of Images',
    objective: 'Formalize scalars, vectors, matrices, $3\\text{D}$ image tensors, and $4\\text{D}$ mini-batch tensors using standard deep learning notation.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Tensor Rank Hierarchy',
        body: 'A scalar is rank-$0$ ($x \\in \\mathbb{R}$), a vector is rank-$1$ ($\\mathbf{x} \\in \\mathbb{R}^n$), a grayscale matrix is rank-$2$ ($X \\in \\mathbb{R}^{H \\times W}$), and a multi-channel image is a rank-$3$ tensor ($X \\in \\mathbb{R}^{H \\times W \\times C}$).',
      },
      {
        heading: 'The Mini-Batch Dimension ($N$)',
        body: 'GPUs (Graphics Processing Units) process $N$ images simultaneously in a rank-$4$ tensor. PyTorch uses $\\text{NCHW}$ (Batch–Channel–Height–Width) layout $(N, C, H, W)$, whereas TensorFlow defaults to $\\text{NHWC}$ (Batch–Height–Width–Channel) $(N, H, W, C)$.',
      },
      {
        heading: 'Indexing Image Tensors',
        body: 'In $\\text{NCHW}$ format, $\\mathcal{X}_{b, c, i, j}$ indexes batch sample $b$, channel $c$, vertical row $i$, and horizontal column $j$ in contiguous channel-major strides.',
      },
    ],
    keyTakeaway: 'A mini-batch of color images is a rank-$4$ tensor $\\mathcal{X} \\in \\mathbb{R}^{N \\times C \\times H \\times W}$, enabling vectorized SIMD (Single Instruction, Multiple Data) / GPU convolution across samples.',
    equation: {
      title: 'Rank-4 Mini-Batch Image Tensor',
      latex: '\\mathcal{X} \\in \\mathbb{R}^{N \\times C \\times H \\times W}',
      symbols: [
        { symbol: 'N', meaning: 'Mini-batch size (number of images)' },
        { symbol: 'C', meaning: 'Channel depth ($1$ grayscale, $3$ RGB)' },
        { symbol: 'H, W', meaning: 'Spatial height and width in pixels' },
      ],
      interpretation: 'Encodes a batch of multi-channel $2\\text{D}$ grids as one contiguous multidimensional array for GPU execution.',
      numericalExample: 'At $4\\text{ bytes/float32}$, a batch of $32$ RGB images ($224 \\times 224$) holds $4,816,896$ scalars ($19.27\\text{ MB}$).',
      architecturalLink: 'Every $\\text{Conv2d}$ ($2\\text{D}$ Convolution), $\\text{BatchNorm2d}$ ($2\\text{D}$ Batch Normalization), and $\\text{MaxPool2d}$ ($2\\text{D}$ Max Pooling) layer transforms a rank-$4$ tensor into another rank-$4$ tensor.',
    },
    diagramId: 'rgb-tensor',
    diagramCaption: 'Rank-$3$ RGB tensor $X \\in \\mathbb{R}^{H \\times W \\times 3}$ composed of aligned Red, Green, and Blue intensity matrices.',
  },
  {
    id: 4,
    chapterId: 1,
    title: 'Limitations of Fully Connected Networks',
    objective: 'Quantify parameter explosion and spatial structure loss when applying dense MLPs directly to high-resolution images.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Destruction of Spatial Neighborhoods',
        body: 'Flattening an $H \\times W \\times C$ tensor into a $1\\text{D}$ vector places horizontally and vertically adjacent pixels far apart in memory, erasing $2\\text{D}$ geometric priors.',
      },
      {
        heading: 'Parameter Explosion',
        body: 'Connecting a $224 \\times 224 \\times 3$ image ($150,528$ inputs) to just $1,000$ hidden neurons requires $150.5\\text{M}$ weights in the very first layer alone.',
      },
      {
        heading: 'Lack of Translation Equivariance',
        body: 'An MLP must independently memorize the same edge or object pattern at every pixel coordinate $(i, j)$, causing severe overfitting and poor sample efficiency.',
      },
    ],
    keyTakeaway: 'Dense layers scale linearly with $H \\cdot W$ per neuron and ignore $2\\text{D}$ spatial structure; local convolutional connectivity solves both.',
    equation: {
      title: 'MLP vs. Conv2d First-Layer Parameters',
      latex: 'N_{\\text{MLP}} = (H \\cdot W \\cdot C_{\\text{in}} + 1) \\cdot D_{\\text{hidden}}',
      symbols: [
        { symbol: 'H\\cdot W\\cdot C_{\\text{in}}', meaning: 'Flattened pixel count' },
        { symbol: 'D_{\\text{hidden}}', meaning: 'Number of dense hidden units' },
      ],
      interpretation: 'Dense layers assign a unique parameter to every input pixel for every output neuron, scaling $\\mathcal{O}(H \\cdot W)$ per neuron.',
      numericalExample: 'For $224 \\times 224 \\times 3$ and $1,000$ hidden units: $(150,528 + 1) \\times 1,000 = 150,529,000$ weights vs. $1,792$ for $64$ Conv $3 \\times 3$ filters.',
      architecturalLink: 'Motivates replacing early dense layers with sparse, weight-shared $2\\text{D}$ convolutional layers.',
    },
    diagramId: 'mlp-parameter-explosion',
    diagramCaption: 'Live comparison: flattening breaks $2\\text{D}$ geometry into $150.5\\text{M}$ dense wires, while a shared $3 \\times 3$ kernel scans with $1,792$ weights and preserves translation equivariance.',
  },
  {
    id: 5,
    chapterId: 1,
    title: 'Biological Inspiration and Local Receptive Fields',
    objective: 'Connect Hubel and Wiesel’s visual cortex discoveries to CNN local connectivity, hierarchy, and translation properties.',
    estimatedMinutes: 7,
    concepts: [
      {
        heading: 'Hubel & Wiesel (1962) Receptive Fields',
        body: 'Neurophysiology experiments showed that neurons in mammalian primary visual cortex ($V1$) respond only to stimuli within a localized spatial window—their receptive field.',
      },
      {
        heading: 'Simple vs. Complex Cells',
        body: 'Simple cells detect oriented edges at exact positions (analogous to convolution filters), while complex cells pool across small shifts (analogous to spatial pooling).',
      },
      {
        heading: 'Hierarchical Feature Composition',
        body: 'Information progresses from $V1$ edges to $V2/V4$ (extrastriate visual areas $2$ and $4$) textures and shapes, and finally to object-level representations in the inferior temporal ($IT$) cortex.',
      },
    ],
    keyTakeaway: 'Biological vision inspires the two pillars of CNNs: localized spatial receptive fields and progressive hierarchical abstraction.',
    equation: {
      title: 'Equivariance vs. Invariance',
      latex: '\\begin{aligned} \\text{Equivariance (Conv):}\\quad & W * (T_{\\Delta} X) = T_{\\Delta}(W * X) \\\\ \\text{Local Invariance (Pool):}\\quad & \\mathcal{P}(T_{\\delta} F) \\approx \\mathcal{P}(F), \\quad \\|\\delta\\|_{\\infty} < k \\end{aligned}',
      symbols: [
        { symbol: 'T_\\Delta', meaning: 'Spatial shift operator $(T_\\Delta X)(\\mathbf{u}) = X(\\mathbf{u} - \\Delta)$ for $\\Delta \\in \\mathbb{Z}^2$' },
        { symbol: 'W * X', meaning: 'Convolution commutes with $T_\\Delta$: shifting input shifts output feature map equally' },
        { symbol: '\\mathcal{P},\\, \\delta', meaning: '$k \\times k$ pooling over region $\\Omega$; sub-window shifts $\\delta$ preserve local maxima' },
      ],
      interpretation: 'Convolution preserves coordinate covariance under arbitrary integer translations, whereas local spatial pooling trades exact position for robustness to small sub-window shifts.',
      numericalExample: 'Shifting peak $5$ by $\\Delta = (0,+1)$ turns $\\bigl[\\begin{smallmatrix}5 & 1\\\\ 2 & 0\\end{smallmatrix}\\bigr]$ into $\\bigl[\\begin{smallmatrix}1 & 5\\\\ 0 & 2\\end{smallmatrix}\\bigr]$: Conv shifts the peak position (equivariant), while $2 \\times 2$ MaxPool keeps $\\max = 5$ (invariant).',
      architecturalLink: 'Alternating equivariant $\\text{Conv}$ layers with locally invariant $\\text{Pool}$ layers mirrors $V1$ simple-to-complex visual cortex processing.',
    },
    diagramId: 'biological-receptive-field',
    diagramCaption: 'Progression from localized $V1$ edge detectors to complex $V4$ motifs and $IT$ semantic concepts.',
  },
  {
    id: 6,
    chapterId: 1,
    title: 'Overall CNN Architecture',
    objective: 'Trace the end-to-end forward pipeline of a Convolutional Neural Network from raw RGB pixels to class probabilities.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Two Functional Sub-Networks',
        body: 'A classical CNN pairs a convolutional feature extraction backbone ($\\text{Conv} \\to \\text{Activation} \\to \\text{Pool}$) with a classification head using Flatten or GAP (Global Average Pooling), FC (Fully Connected) layers, and Softmax.',
      },
      {
        heading: 'Spatial-to-Channel Tradeoff',
        body: 'As data flows deeper, spatial dimensions $(H, W)$ shrink via pooling or stride while channel depth $C$ expands to encode richer semantic patterns.',
      },
      {
        heading: 'Complete Forward Pipeline',
        body: 'Each block transforms an input tensor $(N, C_{\\text{in}}, H_{\\text{in}}, W_{\\text{in}})$ into a progressively more abstract representation $(N, C_{\\text{out}}, H_{\\text{out}}, W_{\\text{out}})$.',
      },
    ],
    keyTakeaway: 'CNNs alternate linear spatial filtering, element-wise nonlinearities, and downsampling before mapping global features to class logits.',
    diagramId: 'overall-cnn-pipeline',
    diagramCaption: 'Complete end-to-end CNN forward propagation pipeline showing progressive spatial compression and depth expansion.',
    interactiveLab: 'architecture-explorer',
    combineLabAndDiagram: true,
  },
];
