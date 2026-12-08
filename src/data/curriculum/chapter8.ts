import { SlideContent } from './types';

export const CHAPTER_8_SLIDES: SlideContent[] = [
  {
    id: 43,
    chapterId: 8,
    title: 'Building a CNN Using Python',
    objective: 'Implement $2\\text{D}$ convolution from scratch in NumPy and compare tensor layouts with PyTorch $\\text{nn.Conv2d}$.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Scientific Python Vision Stack',
        body: 'NumPy provides transparent array manipulation for verifying mathematics, while PyTorch provides GPU-accelerated autograd tensors in $(N, C, H, W)$ format.',
      },
      {
        heading: 'Verifying Convolution Numerically',
        body: 'Implementing a $4$-line nested loop in NumPy confirms exact element-wise agreement with PyTorch’s optimized cuDNN (Compute Unified Device Architecture [CUDA] Deep Neural Network) $\\text{Conv2d}$ kernels.',
      },
      {
        heading: 'Batch & Channel Alignment',
        body: 'Always verify tensor shapes $(N, C, H, W)$ with assertions before passing features from convolutional blocks into linear layers.',
      },
    ],
    keyTakeaway: 'Writing a minimal NumPy convolution and comparing it against PyTorch $\\text{nn.Conv2d}$ guarantees conceptual and numerical mastery.',
    diagramId: 'pytorch-tensor-layout',
    diagramCaption: 'PyTorch rank-$4$ $\\text{NCHW}$ tensor layout and $\\text{Conv2d}$ hyperparameter mapping.',
    hideUpperCard: true,
    codeExample: {
      title: '$2\\text{D}$ Convolution: Pure NumPy vs. PyTorch Comparison',
      language: 'python',
      primaryFramework: 'NumPy',
      inputShape: 'X: (5, 5), W: (3, 3)',
      outputShape: 'Y_np: (3, 3)',
      code: `import numpy as np

X = np.arange(25, dtype=np.float32).reshape(5, 5)
W = np.array([
    [-1, 0, 1],
    [-2, 0, 2],
    [-1, 0, 1]
], dtype=np.float32)

Y_np = np.zeros((3, 3), dtype=np.float32)
for i in range(3):
    for j in range(3):
        Y_np[i, j] = np.sum(X[i:i+3, j:j+3] * W)`,
      secondaryListing: {
        framework: 'PyTorch',
        title: 'Autograd F.conv2d Kernel',
        inputShape: 'X: (1, 1, 5, 5)',
        outputShape: 'Y_pt: (1, 1, 3, 3)',
        code: `import torch
import torch.nn.functional as F

X_t = torch.from_numpy(X).view(1, 1, 5, 5)
W_t = torch.from_numpy(W).view(1, 1, 3, 3)

# Vectorized C++/cuDNN 2D cross-correlation
Y_pt = F.conv2d(X_t, W_t, stride=1, padding=0)

assert np.allclose(Y_np, Y_pt.squeeze().numpy())
print("Exact match:", Y_pt.shape)`,
      },
      explanation: [
        'NumPy explicitly slices each $3 \\times 3$ patch $X[i:i+3,\\; j:j+3]$ and computes the Hadamard sum with $W$.',
        'PyTorch F.conv2d reshapes inputs to $(N, C, H, W)$ and $(C_{\\text{out}}, C_{\\text{in}}, K_h, K_w)$ and matches $Y_{\\text{np}}$ identically.',
      ],
    },
  },
  {
    id: 44,
    chapterId: 8,
    title: 'Implementing a Complete CNN',
    objective: 'Construct a modular $\\text{nn.Module}$ CNN in PyTorch combining $\\text{Conv2d}$, $\\text{BatchNorm2d}$, $\\text{ReLU}$, $\\text{MaxPool2d}$, $\\text{GAP}$, and $\\text{Linear}$.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Modular nn.Sequential Blocks',
        body: 'Grouping $\\text{Conv2d} \\to \\text{BatchNorm2d} \\to \\text{ReLU} \\to \\text{MaxPool2d}$ into reusable helper blocks keeps network definitions concise and readable.',
      },
      {
        heading: 'AdaptiveAvgPool2d for Robust Heads',
        body: 'Using $\\text{nn.AdaptiveAvgPool2d}((1, 1))$ instead of hardcoded Flatten dimensions prevents shape crashes if input spatial resolution $(H, W)$ changes.',
      },
      {
        heading: 'Clean Forward Pass',
        body: 'The $\\text{forward}(x)$ method defines the dynamic computation graph linking the feature extractor to the classifier head.',
      },
    ],
    keyTakeaway: 'Clean PyTorch CNN modules separate reusable convolutional stages from adaptive pooling and linear classification heads.',
    diagramId: 'pytorch-cnn-module',
    diagramCaption: 'Modular PyTorch $\\text{nn.Module}$ layout transforming $(B, 3, H, W)$ to $(B, \\text{num\\_classes})$.',
    hideUpperCard: true,
    codeExample: {
      title: 'Complete Modular PyTorch CNN Classifier',
      language: 'python',
      inputShape: '(B, 3, 64, 64)',
      outputShape: '(B, 10) logits',
      code: `import torch
import torch.nn as nn

def conv_block(in_c: int, out_c: int, pool: bool = True) -> nn.Sequential:
    layers: list[nn.Module] = [
        nn.Conv2d(in_c, out_c, kernel_size=3, padding=1, bias=False),
        nn.BatchNorm2d(out_c),
        nn.ReLU(inplace=True),
    ]
    if pool:
        layers.append(nn.MaxPool2d(kernel_size=2))
    return nn.Sequential(*layers)

class CompactCNN(nn.Module):
    def __init__(self, num_classes: int = 10):
        super().__init__()
        self.features = nn.Sequential(
            conv_block(3, 32, pool=True),    # -> (B, 32, H/2, W/2)
            conv_block(32, 64, pool=False),  # -> (B, 64, H/2, W/2)
            nn.AdaptiveAvgPool2d((1, 1)),    # -> (B, 64, 1, 1)
        )
        self.classifier = nn.Linear(64, num_classes)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        x = self.features(x)                 # (B, 64, 1, 1)
        x = torch.flatten(x, 1)              # (B, 64)
        return self.classifier(x)            # (B, num_classes)

model = CompactCNN(num_classes=10)
x = torch.randn(4, 3, 64, 64)
logits = model(x)
assert logits.shape == (4, 10)`,
      explanation: [
        'conv_block encapsulates Conv2d(bias=False) → BatchNorm2d → ReLU (plus optional MaxPool2d) into one reusable stage.',
        'AdaptiveAvgPool2d((1, 1)) performs Global Average Pooling regardless of input $H \\times W$, preventing shape mismatches.',
        'torch.flatten(x, 1) keeps the batch axis $B$ intact before nn.Linear(64, num_classes) outputs $(B, 10)$ logits.',
      ],
    },
  },
  {
    id: 45,
    chapterId: 8,
    title: 'Training and Evaluating a CNN',
    objective: 'Implement the full PyTorch training/validation loop and evaluate accuracy and confusion matrices safely.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Training vs. Validation Context',
        body: 'Switch explicitly between model.train() and model.eval() wrapped with torch.no_grad() to save memory and freeze BatchNorm/Dropout during validation.',
      },
      {
        heading: 'Confusion Matrices, $F_1$ & AUROC',
        body: 'Overall accuracy can mask rare-class failures; confusion matrices $C_{ij}$ together with per-class Precision, Recall, macro-$F_1$ (harmonic mean of Precision and Recall), and AUROC (Area Under the Receiver Operating Characteristic Curve) expose systematic errors.',
      },
      {
        heading: 'Checkpointing Best Validation Weights',
        body: 'Save model.state_dict() whenever validation loss $L_{\\text{val}}$ reaches a new minimum rather than relying blindly on the final epoch.',
      },
    ],
    keyTakeaway: 'Disciplined evaluation using model.eval(), torch.no_grad(), and confusion matrices ensures reliable generalization assessment.',
    diagramId: 'evaluation-confusion-matrix',
    diagramCaption: 'Evaluating trained CNN predictions on validation batches.',
    interactiveLab: 'training-optimization-lab',
    hideUpperCard: true,
    codeExample: {
      title: 'Validation Evaluation Loop with torch.no_grad()',
      language: 'python',
      inputShape: 'val_loader batches',
      outputShape: 'Validation Accuracy (%)',
      code: `@torch.no_grad()
def evaluate(model, val_loader, device):
    model.eval()
    correct, total = 0, 0
    for images, labels in val_loader:
        images, labels = images.to(device), labels.to(device)
        logits = model(images)
        preds = logits.argmax(dim=1)
        correct += (preds == labels).sum().item()
        total += labels.size(0)
    return 100.0 * correct / total`,
      explanation: [
        '@torch.no_grad() disables autograd graph construction, halving validation memory.',
        'logits.argmax(dim=1) selects $\\arg\\max_c z_c$ directly without needing Softmax.',
      ],
    },
  },
  {
    id: 46,
    chapterId: 8,
    title: 'End-to-End CNN Image Demonstration',
    objective: 'Trace end-to-end CNN inference on real or uploaded images across multi-filter edges, spatial saliency, Global Average Pooling, and Softmax probabilities.',
    estimatedMinutes: 10,
    concepts: [
      {
        heading: 'Multi-Stage Forward Pass',
        body: 'Select or upload an image and apply perturbations (Contrast Boost, Horizontal Flip, Low-Pass Blur) to observe how the RGB input tensor transforms across Block $1$ and Block $2$.',
      },
      {
        heading: 'Multi-Filter Energy & Saliency',
        body: 'Block $1$ computes orientation-combined gradient magnitude $\\sqrt{G_x^2 + G_y^2}$ after $\\text{ReLU}$ and $2 \\times 2$ pooling, while Block $2$ aggregates localized structural density into a $64 \\times 64$ attention heatmap.',
      },
      {
        heading: 'GAP Features to Softmax',
        body: 'Global Average Pooling summarizes spatial maps into a compact $6$-D descriptor vector $g \\in \\mathbb{R}^6$, feeding a linear head $\\hat{y} = \\text{Softmax}(Wg + b)$ for class confidence estimation.',
      },
    ],
    keyTakeaway: 'Tracing real pixels through hierarchical feature maps, spatial saliency, and Softmax probabilities unites every CNN stage in one complete demonstration.',
    diagramId: 'interactive-cnn-demo-flow',
    diagramCaption: 'End-to-end CNN image demonstration: RGB Input → Block 1 Edge Energy → Block 2 Saliency → GAP & Softmax Probabilities.',
    interactiveLab: 'cnn-inference-demo',
    hideUpperCard: true,
  },
  {
    id: 47,
    chapterId: 8,
    title: 'Complete CNN Architecture Explorer',
    objective: 'Inspect layer-by-layer tensor dimensions, parameter counts, FLOPs, and equations across complete CNN architectures.',
    estimatedMinutes: 10,
    concepts: [
      {
        heading: 'Layer-by-Layer Tensor Inspection',
        body: 'Trace every stage across Input, Conv, ReLU, MaxPool, GAP, FC, and Softmax to verify exact input/output tensor shapes $(N, C, H, W)$ and layer parameter counts.',
      },
      {
        heading: 'Comparing Architectural Scales',
        body: 'Contrast the $224 \\times 224$ ImageNet-style backbone against the compact $32 \\times 32$ CIFAR-$10$ (Canadian Institute For Advanced Research, $10$ classes) CNN to observe how resolution and GAP reshape FLOPs and parameter budgets.',
      },
      {
        heading: 'Connecting Math to Architecture',
        body: 'Verify that every layer transition satisfies the $H_{\\text{out}}$ and $N_{\\text{params}}$ equations derived in Chapters $2$–$4$.',
      },
    ],
    keyTakeaway: 'End-to-end architectural inspection unifies tensor geometry, parameter budgets, and mathematical operators into one cohesive system.',
    diagramId: 'complete-cnn-explorer-flow',
    diagramCaption: 'Layer-by-layer CNN architecture flow from 224×224×3 input through Conv-ReLU-Pool stages to GAP, FC, and Softmax.',
    hideUpperCard: true,
  },
  {
    id: 48,
    chapterId: 8,
    title: 'Summary',
    objective: 'Synthesize core CNN formulations, geometry laws, regularization, residual highways, and vision task objectives.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Convolution & Geometry',
        body: 'Shared $K_h \\times K_w$ kernels scan $(N, C, H, W)$ tensors while stride $S$, padding $P$, and pooling govern output shape and receptive field.',
      },
      {
        heading: 'Optimization & Architectures',
        body: 'Batch Normalization, residual skips ($y = \\mathcal{F}(x) + x$), and Global Average Pooling pair with Softmax, IoU, Dice, and Grad-CAM.',
      },
    ],
    keyTakeaway: 'CNNs unite translation-equivariant local filtering, hierarchical nonlinear abstraction, and end-to-end differentiable optimization.',
    diagramId: 'final-synthesis-map',
    diagramCaption: 'Summary of core Convolutional Neural Network formulations.',
    summaryGrid: {
      leftParagraph:
        'Convolutional Neural Networks extract spatial hierarchies by sliding shared kernels $(W_{k,c}, b_k)$ across $(N, C, H, W)$ image tensors, while stride $S$, padding $P$, $\\mathrm{ReLU}$ sparsity, and pooling govern output dimensions $(H_{\\mathrm{out}}, W_{\\mathrm{out}})$, receptive field growth $R_\\ell$, and Softmax Cross-Entropy training.',
      rightParagraph:
        'Batch Normalization and inverted Dropout stabilize feature distributions and regularize deep backbones, while residual skip highways ($\\mathcal{F}(x)+x$) and compound scaling preserve gradient flow—enabling unified heads for $\\mathrm{IoU}$ detection, $\\mathrm{Dice}$ segmentation, and $\\mathrm{Grad\\text{-}CAM}$ saliency.',
      cards: [
        {
          numberLabel: '1',
          title: '2D Multi-Channel Convolution & Output Geometry',
          latex:
            '\\begin{gathered} Y_k(i,j) = b_k + \\sum_{c=1}^{C_{\\mathrm{in}}}\\sum_{u=0}^{K_h-1}\\sum_{v=0}^{K_w-1} X_c(iS+u-P,\\, jS+v-P)\\,W_{k,c}(u,v) \\\\[5pt] H_{\\mathrm{out}} = \\left\\lfloor \\frac{H_{\\mathrm{in}} + 2P - K_h}{S} \\right\\rfloor + 1, \\qquad N_{\\mathrm{params}} = (K_h K_w C_{\\mathrm{in}} + 1)\\,C_{\\mathrm{out}} \\end{gathered}',
        },
        {
          numberLabel: '2',
          title: 'Activation, Pooling, Receptive Field & GAP',
          latex:
            '\\begin{gathered} \\mathrm{ReLU}(z) = \\max(0, z), \\qquad P_{i,j,c} = \\max_{0 \\le m,n < k} A(iS+m,\\, jS+n,\\, c) \\\\[5pt] R_{\\ell} = R_{\\ell-1} + (K_{\\ell}-1)\\prod_{i=1}^{\\ell-1} S_i, \\qquad g_c = \\frac{1}{HW}\\sum_{i=1}^{H}\\sum_{j=1}^{W} F_c(i,j) \\end{gathered}',
        },
        {
          numberLabel: '3',
          title: 'Softmax Classification, Cross-Entropy & Backprop',
          latex:
            '\\begin{gathered} \\hat{p}_c = \\frac{e^{z_c}}{\\sum_{j=1}^{C} e^{z_j}}, \\qquad \\mathcal{L}_{\\mathrm{CE}} = -\\sum_{c=1}^{C} y_c \\log \\hat{p}_c \\\\[5pt] \\frac{\\partial \\mathcal{L}}{\\partial W_{k,c}} = X_c * \\frac{\\partial \\mathcal{L}}{\\partial Y_k}, \\qquad \\theta_{t+1} = \\theta_t - \\eta\\,\\frac{\\hat{m}_t}{\\sqrt{\\hat{v}_t} + \\epsilon} \\end{gathered}',
        },
        {
          numberLabel: '4',
          title: 'Batch Normalization & Inverted Dropout Regularization',
          latex:
            '\\begin{gathered} \\hat{x}_c = \\frac{x_c - \\mu_{\\mathcal{B},c}}{\\sqrt{\\sigma_{\\mathcal{B},c}^2 + \\epsilon}}, \\qquad y_c = \\gamma_c \\hat{x}_c + \\beta_c \\\\[5pt] \\tilde{A} = \\frac{M \\odot A}{1 - p},\\; M_{i,j} \\sim \\mathrm{Bernoulli}(1-p), \\qquad \\mathcal{L}_{\\mathrm{reg}} = \\mathcal{L}_{\\mathrm{CE}} + \\frac{\\lambda}{2}\\|W\\|_2^2 \\end{gathered}',
        },
        {
          numberLabel: '5',
          title: 'Residual Skip Highway & Compound Scaling',
          latex:
            '\\begin{gathered} y = \\mathcal{F}(x, \\{W_i\\}) + W_s x, \\qquad \\frac{\\partial \\mathcal{L}}{\\partial x} = \\frac{\\partial \\mathcal{L}}{\\partial y}\\!\\left(1 + \\frac{\\partial \\mathcal{F}}{\\partial x}\\right) \\\\[5pt] d = \\alpha^\\phi,\\quad w = \\beta^\\phi,\\quad r = \\gamma^\\phi \\qquad (\\alpha \\cdot \\beta^2 \\cdot \\gamma^2 \\approx 2) \\end{gathered}',
        },
        {
          numberLabel: '6',
          title: 'Detection IoU, Segmentation Dice & Grad-CAM',
          latex:
            '\\begin{gathered} \\mathrm{IoU} = \\frac{|B_p \\cap B_{\\mathrm{gt}}|}{|B_p \\cup B_{\\mathrm{gt}}|}, \\qquad \\mathcal{L}_{\\mathrm{Dice}} = 1 - \\frac{2\\sum_i p_i g_i + \\epsilon}{\\sum_i p_i + \\sum_i g_i + \\epsilon} \\\\[5pt] \\alpha_k^c = \\frac{1}{HW}\\sum_{i,j}\\frac{\\partial y^c}{\\partial A_{i,j}^k}, \\qquad L_{\\mathrm{Grad\\text{-}CAM}}^c = \\mathrm{ReLU}\\!\\left(\\sum_k \\alpha_k^c A^k\\right) \\end{gathered}',
        },
      ],
    },
  },
];
