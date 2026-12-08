import { SlideContent } from './types';

export const CHAPTER_6_SLIDES: SlideContent[] = [
  {
    id: 31,
    chapterId: 6,
    title: 'LeNet-5 (1998)',
    objective: 'Analyze the foundational LeNet-5 architecture for handwritten digit recognition and its enduring design blueprint.',
    estimatedMinutes: 7,
    concepts: [
      {
        heading: 'Historical Context',
        body: 'Designed by Yann LeCun et al. ($1998$) for bank check digit reading, LeNet-5 proved end-to-end gradient backpropagation could train spatial feature hierarchies.',
      },
      {
        heading: 'Layer Progression',
        body: '$32 \\times 32 \\times 1 \\to C_1\\,(6\\text{ filters } 5\\times 5 \\to 28\\times 28\\times 6) \\to S_2\\,(2\\times 2\\text{ pool} \\to 14\\times 14\\times 6) \\to C_3\\,(10\\times 10\\times 16) \\to S_4\\,(5\\times 5\\times 16) \\to 10\\text{ classes}$.',
      },
      {
        heading: 'Modern Contrast',
        body: 'LeNet-5 used $\\tanh$ activations and Average Pooling ($\\approx 60\\text{K}$ parameters), whereas modern CNNs substitute ReLU, Max Pooling, and BatchNorm.',
      },
    ],
    keyTakeaway: 'LeNet-5 established the canonical $\\text{Conv} \\to \\text{Pool} \\to \\text{Conv} \\to \\text{Pool} \\to \\text{Dense}$ template still used across modern vision architectures.',
    diagramId: 'lenet5-architecture',
    diagramCaption: 'Layer dimensions and downsampling across LeNet-5 from $32 \\times 32 \\times 1$ grayscale input to $10$ digit classes.',
  },
  {
    id: 32,
    chapterId: 6,
    title: 'AlexNet (2012)',
    objective: 'Identify the architectural and hardware breakthroughs that enabled AlexNet to win ILSVRC (ImageNet Large Scale Visual Recognition Challenge) $2012$.',
    estimatedMinutes: 7,
    concepts: [
      {
        heading: 'The ImageNet Watershed',
        body: 'AlexNet reduced ImageNet Top-$5$ error from $26.2\\%$ to $15.3\\%$, catalyzing the modern deep learning revolution in computer vision.',
      },
      {
        heading: 'Key Technical Innovations',
        body: 'Introduced ReLU activations ($6\\times$ faster training than $\\tanh$), multi-GPU parallel training, Dropout ($p=0.5$) in FC layers, and heavy data augmentation.',
      },
      {
        heading: 'Architectural Footprint',
        body: '$8$ learned layers ($5$ Conv + $3$ FC) with $11 \\times 11$ ($S=4$) $\\text{Conv}_1$ filters and $\\approx 60\\text{M}$ weights; matching the $55 \\times 55$ $\\text{Conv}_1$ output arithmetic $\\lfloor(H-11)/4\\rfloor+1$ requires $227 \\times 227 \\times 3$ input.',
      },
    ],
    keyTakeaway: 'AlexNet demonstrated that deeper CNNs + ReLU + Dropout + GPU compute vastly outperform hand-crafted vision pipelines.',
    diagramId: 'alexnet-architecture',
    diagramCaption: 'AlexNet $5$-Conv + $3$-FC architecture processing $227 \\times 227 \\times 3$ ImageNet inputs.',
  },
  {
    id: 33,
    chapterId: 6,
    title: 'VGGNet (2014)',
    objective: 'Demonstrate why VGG-16 replaced large convolution filters with deep uniform stacks of $3 \\times 3$ convolutions.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Uniform $3 \\times 3$ Design Principle',
        body: 'Simonyan & Zisserman’s VGGNet (Visual Geometry Group Network) standardized every convolutional layer to $3 \\times 3$ ($S=1, P=1$), doubling channels ($64 \\to 128 \\to 256 \\to 512$) after each $2 \\times 2$ MaxPool.',
      },
      {
        heading: 'Effective Receptive Field & Efficiency',
        body: 'Three stacked $3 \\times 3$ convolutions match one $7 \\times 7$ receptive field while reducing parameters by $45\\%$ ($3 \\times 9 = 27$ vs. $49$ per channel) and inserting three ReLU nonlinearities.',
      },
      {
        heading: 'Memory & Parameter Bottleneck',
        body: 'VGG-16 has $138\\text{M}$ parameters, over $100\\text{M}$ of which reside in the first dense FC layer ($7 \\times 7 \\times 512 \\to 4096$), motivating subsequent GAP architectures.',
      },
    ],
    keyTakeaway: 'VGGNet proved that increasing depth with small homogeneous $3 \\times 3$ kernels systematically improves visual representation power.',
    equation: {
      title: 'Parameter Savings: Three $3 \\times 3$ Layers vs. One $7 \\times 7$ Layer',
      latex: '3 \\cdot (3^2 C^2) = 27 C^2 \\quad < \\quad 7^2 C^2 = 49 C^2 \\quad (44.9\\%\\text{ reduction})',
      symbols: [
        { symbol: 'C', meaning: 'Channel count across consecutive layers' },
        { symbol: '27C^2, 49C^2', meaning: 'Total filter weights for identical $7 \\times 7$ receptive field' },
      ],
      interpretation: 'Factorizing large spatial kernels into sequential $3 \\times 3$ layers saves weights while tripling nonlinear expressiveness.',
      numericalExample: 'For $C=256$: three $3 \\times 3$ layers use $1.77\\text{M}$ weights vs. $3.21\\text{M}$ weights for one $7 \\times 7$ layer.',
      architecturalLink: 'All modern CNNs inherit VGG’s $3 \\times 3$ building block philosophy.',
    },
    diagramId: 'vgg16-architecture',
    diagramCaption: 'Five convolutional stages of VGG-16 systematically doubling channel width as spatial dimensions halve.',
  },
  {
    id: 34,
    chapterId: 6,
    title: 'GoogLeNet and Inception (2014)',
    objective: 'Explain multi-scale parallel filtering and $1 \\times 1$ bottleneck convolutions inside the Inception module.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Multi-Scale Feature Extraction',
        body: 'Visual objects appear at varying scales. An Inception block runs $1 \\times 1$, $3 \\times 3$, $5 \\times 5$ convolutions and $3 \\times 3$ MaxPool in parallel, concatenating along channels.',
      },
      {
        heading: 'The $1 \\times 1$ Convolution Bottleneck',
        body: 'A $1 \\times 1$ conv mixes channels at each pixel without spatial extent. Placing a $1 \\times 1$ bottleneck before $3 \\times 3$ and $5 \\times 5$ branches slashes FLOPs by up to $10\\times$.',
      },
      {
        heading: 'Efficiency & Auxiliary Gradient Towers',
        body: 'Using Global Average Pooling cut parameters to $\\approx 6.8\\text{M}$ ($20\\times$ smaller than VGG-16), while auxiliary classifiers at intermediate stages injected direct gradients prior to BatchNorm.',
      },
    ],
    keyTakeaway: 'Inception pairs parallel multi-scale branches with $1 \\times 1$ channel bottlenecks and GAP to achieve high accuracy at low compute.',
    diagramId: 'inception-module',
    diagramCaption: 'Inception block showing parallel spatial branches preceded by $1 \\times 1$ dimensionality-reduction convolutions.',
    knowledgeCheck: {
      question: 'What is the primary purpose of placing a $1 \\times 1$ convolution before a $5 \\times 5$ convolution inside an Inception module?',
      options: [
        'To increase spatial image height and width',
        'To reduce channel depth $C_{\\text{in}}$ and cut FLOPs before the expensive $5 \\times 5$ operation',
        'To replace the Softmax classification head',
        'To disable backpropagation gradients',
      ],
      correctIndex: 1,
      explanation: 'A $1 \\times 1$ bottleneck compresses channel depth first, dramatically lowering the multiplications required by $3 \\times 3$ and $5 \\times 5$ filters.',
    },
  },
  {
    id: 35,
    chapterId: 6,
    title: 'ResNet and Residual Learning (2015)',
    objective: 'Derive the residual skip-connection formulation and explain how identity shortcuts solve deep degradation.',
    estimatedMinutes: 9,
    concepts: [
      {
        heading: 'The Deep Degradation Problem',
        body: 'Plain $56$-layer CNNs suffer higher training error than $20$-layer CNNs—not from overfitting, but because deep stacks struggle to optimize identity mappings $H(x) = x$.',
      },
      {
        heading: 'Residual Mapping $F(x) = H(x) - x$',
        body: 'Instead of forcing stacked layers to learn $H(x)$ directly, ResNet (Residual Network) adds an identity shortcut so layers only learn the residual perturbation $F(x, W)$.',
      },
      {
        heading: 'Unimpeded Gradient Highway',
        body: 'During backpropagation, the derivative of $F(x) + x$ contains a direct "$+ I$" identity term, routing gradients smoothly from loss $L$ across $152+$ layers.',
      },
    ],
    keyTakeaway: 'Residual skip connections provide an uninterrupted gradient highway, enabling ultra-deep networks (ResNet-$50/101/152$).',
    equation: {
      title: 'Residual Block & Gradient Propagation',
      latex: 'y = F(x, W) + x, \\qquad \\frac{\\partial L}{\\partial x} = \\frac{\\partial L}{\\partial y}\\left(\\frac{\\partial F}{\\partial x} + I\\right)',
      symbols: [
        { symbol: 'x', meaning: 'Block input tensor passed via identity skip' },
        { symbol: 'F(x, W)', meaning: 'Residual branch (e.g., two $3 \\times 3$ Conv + BN [Batch Normalization] layers)' },
        { symbol: 'I', meaning: 'Identity Jacobian preventing gradient vanishing' },
      ],
      interpretation: 'Even if $\\partial F / \\partial x$ is tiny, the additive identity path guarantees $\\partial L / \\partial y$ flows back unattenuated.',
      numericalExample: 'If target mapping is $H(x)=x$, pushing residual weights $W \\to 0$ yields $F(x)=0$ and $y=x$ effortlessly.',
      architecturalLink: 'Deeper ResNet-$50/101/152$ use $1\\times 1 \\to 3\\times 3 \\to 1\\times 1$ bottlenecks and pre-activation ($\\text{BN} \\to \\text{ReLU} \\to \\text{Conv}$) for an unobstructed identity path; dimension changes use $1\\times 1$ $W_s x$.',
    },
    diagramId: 'resnet-residual-block',
    diagramCaption: 'Canonical ResNet building block adding identity shortcut $x$ directly to $F(x)$.',
    codeExample: {
      title: 'PyTorch Residual Block Implementation',
      language: 'python',
      inputShape: '(B, 64, 56, 56)',
      outputShape: '(B, 64, 56, 56)',
      code: `import torch.nn as nn
import torch.nn.functional as F

class ResidualBlock(nn.Module):
    def __init__(self, channels: int):
        super().__init__()
        self.conv1 = nn.Conv2d(channels, channels, 3, padding=1, bias=False)
        self.bn1 = nn.BatchNorm2d(channels)
        self.conv2 = nn.Conv2d(channels, channels, 3, padding=1, bias=False)
        self.bn2 = nn.BatchNorm2d(channels)

    def forward(self, x):
        out = F.relu(self.bn1(self.conv1(x)))
        out = self.bn2(self.conv2(out))
        return F.relu(out + x)  # Identity skip addition`,
      explanation: [
        'bias=False is standard before BatchNorm2d because BN’s $\\beta$ shift subsumes the bias.',
        'out + x requires matching $(B, C, H, W)$ tensor shapes.',
      ],
    },
  },
  {
    id: 36,
    chapterId: 6,
    title: 'EfficientNet and Modern CNN Design',
    objective: 'Compare compound scaling of depth, width, and resolution alongside depthwise separable convolutions for mobile efficiency.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Three Scaling Axes',
        body: 'A CNN can be scaled by adding layers (depth $d$), adding channels (width $w$), or increasing input image size (resolution $r$). Scaling only one saturates quickly.',
      },
      {
        heading: 'Compound Scaling Principle',
        body: 'EfficientNet scales $d = \\alpha^\\phi$, $w = \\beta^\\phi$, $r = \\gamma^\\phi$ jointly under $\\alpha \\cdot \\beta^2 \\cdot \\gamma^2 \\approx 2$, balancing receptive field growth with channel capacity.',
      },
      {
        heading: 'MBConv (Mobile Inverted Bottleneck Convolution) & SE (Squeeze-and-Excitation)',
        body: 'Factorizes $3\\times 3$ convolutions into depthwise spatial filtering plus $1\\times 1$ pointwise mixing ($8$–$9\\times$ fewer FLOPs) augmented with SE (Squeeze-and-Excitation) channel attention.',
      },
    ],
    keyTakeaway: 'Compound scaling and depthwise separable convolutions deliver state-of-the-art accuracy per FLOP on servers and edge devices.',
    equation: {
      title: 'Compound Scaling Constraint',
      latex: '\\text{depth: } d=\\alpha^\\phi, \\;\\text{width: } w=\\beta^\\phi, \\;\\text{res: } r=\\gamma^\\phi \\quad \\text{s.t. } \\alpha\\cdot\\beta^2\\cdot\\gamma^2 \\approx 2',
      symbols: [
        { symbol: '\\phi', meaning: 'User-specified compute budget coefficient' },
        { symbol: '\\alpha, \\beta, \\gamma', meaning: 'Base scaling constants found via grid search' },
      ],
      interpretation: 'Doubling depth doubles FLOPs, whereas doubling width or resolution quadruples FLOPs (hence $\\beta^2$ and $\\gamma^2$).',
      numericalExample: 'Increasing $\\phi$ by $1$ scales total compute by $\\approx 2^1 = 2\\times$ across all three dimensions harmoniously.',
      architecturalLink: 'Forms the EfficientNet-B0 through B7 model family.',
    },
    diagramId: 'efficientnet-scaling',
    diagramCaption: 'Single-axis scaling versus balanced compound scaling across depth $d$, width $w$, and resolution $r$.',
  },
];
