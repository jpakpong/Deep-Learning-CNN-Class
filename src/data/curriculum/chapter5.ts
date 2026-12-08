import { SlideContent } from './types';

export const CHAPTER_5_SLIDES: SlideContent[] = [
  {
    id: 25,
    chapterId: 5,
    title: 'Batch Normalization',
    objective: 'Formulate channel-wise Batch Normalization and explain its differing training versus inference mechanics.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Stabilizing Internal Activation Distributions',
        body: 'As earlier layers update, the distribution of inputs reaching deeper layers shifts constantly. BatchNorm normalizes pre-activations per channel across $(N, H, W)$.',
      },
      {
        heading: 'Learnable Scale ($\\gamma$) and Shift ($\\beta$)',
        body: 'Pure standardization could restrict representational capacity; learnable affine parameters $\\gamma$ and $\\beta$ per channel restore the optimal dynamic range.',
      },
      {
        heading: 'Training, Inference & Small-Batch Limits',
        body: 'Training uses batch $(\\mu_B, \\sigma_B^2)$ and updates running stats; eval() freezes running averages. For tiny batches ($N \\le 4$ in detection), noisy $\\sigma_B^2$ motivates GroupNorm (Group Normalization) or LayerNorm (Layer Normalization).',
      },
    ],
    keyTakeaway: 'BatchNorm smooths the optimization landscape, enables higher learning rates $\\eta$, and reduces sensitivity to weight initialization.',
    equation: {
      title: 'Batch Normalization Transform (Per Channel)',
      latex: '\\hat{x}_i = \\frac{x_i - \\mu_B}{\\sqrt{\\sigma_B^2 + \\epsilon}}, \\qquad y_i = \\gamma\\,\\hat{x}_i + \\beta',
      symbols: [
        { symbol: '\\mu_B, \\sigma_B^2', meaning: 'Mini-batch mean and variance over $(N, H, W)$' },
        { symbol: '\\gamma, \\beta', meaning: 'Learnable scale and shift vectors of length $C$' },
        { symbol: '\\epsilon', meaning: 'Numerical stability constant (e.g., $10^{-5}$)' },
      ],
      interpretation: 'Centers channel activations to mean $0$ and variance $1$ before applying learned affine rescaling.',
      numericalExample: 'For channel values $[2, 4, 6]$ ($\\mu=4, \\sigma^2=8/3$): $\\hat{x} = [-1.22, 0, +1.22]$. With $\\gamma=2, \\beta=1$: $y = [-1.45, 1.0, 3.45]$.',
      architecturalLink: 'Placed as $\\text{Conv2d}(\\text{bias}=\\text{False}) \\to \\text{BatchNorm2d} \\to \\text{ReLU}$ in ResNet and modern backbones.',
    },
    diagramId: 'batch-normalization',
    diagramCaption: 'Channel-wise normalization, variance scaling, and learnable affine shift $\\gamma\\hat{x} + \\beta$.',
  },
  {
    id: 26,
    chapterId: 5,
    title: 'Dropout and Regularization',
    objective: 'Control overfitting using Dropout, $L_2$ weight decay, and structural capacity constraints.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Overfitting vs. Underfitting',
        body: 'Overfitting occurs when training loss $L_{\\text{train}} \\to 0$ while validation loss climbs; underfitting occurs when both losses remain high.',
      },
      {
        heading: 'Inverted Dropout Mechanism',
        body: 'During training, each unit in a dense layer is zeroed independently with probability $p$, and surviving units are scaled by $1/(1-p)$ so expected activations match test time.',
      },
      {
        heading: '$L_1$ and $L_2$ Weight Regularization',
        body: '$L_2$ weight decay adds $\\frac{\\lambda}{2}\\sum \\|W\\|_F^2$ to the loss, penalizing large weights and preferring smoother, distributed representations.',
      },
    ],
    keyTakeaway: 'Dropout prevents neuron co-adaptation in dense heads, while $L_2$ weight decay constrains parameter magnitudes across all layers.',
    equation: {
      title: '$L_2$ Regularized Loss & Inverted Dropout',
      latex: 'L_{\\text{reg}} = L_{\\text{CE}} + \\frac{\\lambda}{2}\\sum_l \\|W^{(l)}\\|_F^2, \\qquad \\tilde{h} = \\frac{m \\odot h}{1 - p}',
      symbols: [
        { symbol: '\\lambda', meaning: 'Weight decay strength coefficient' },
        { symbol: 'm_i \\sim \\text{Bernoulli}(1-p)', meaning: 'Binary dropout mask during training' },
      ],
      interpretation: 'Weight decay shrinks weights proportionally each step ($W \\leftarrow (1-\\eta\\lambda)W - \\eta\\nabla L$), while Dropout trains an implicit ensemble.',
      numericalExample: 'For $p=0.5$ and $\\mathbf{h}=[2.0, 4.0]$, mask $\\mathbf{m}=[1, 0]$ outputs $\\tilde{\\mathbf{h}}=[4.0, 0.0]$; across masks, $\\mathbb{E}[\\tilde{\\mathbf{h}}]=(1-p)\\frac{\\mathbf{h}}{1-p}=[2.0, 4.0]=\\mathbf{h}$ (expected sum $= 6.0$).',
      architecturalLink: 'Remember to call $\\text{model.eval()}$ before validation so PyTorch disables Dropout and uses running BatchNorm stats.',
    },
    diagramId: 'dropout-regularization',
    diagramCaption: 'Inverted Dropout ($p=0.5$) during training versus full ensemble inference, alongside $L_2$ weight decay regularization.',
  },
  {
    id: 27,
    chapterId: 5,
    title: 'Receptive Field',
    objective: 'Calculate the theoretical and effective receptive field of deep neurons across stacked convolutional and pooling layers.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Theoretical vs. Effective Receptive Field',
        body: 'Stacking layers grows the outer theoretical support $r_l$, while the Effective Receptive Field (ERF)—actual gradient sensitivity—decays approximately as a Gaussian concentrated near the RF (Receptive Field) center.',
      },
      {
        heading: 'Why Stacked $3 \\times 3$ Convs Beat Large Kernels',
        body: 'Two $3 \\times 3$ layers ($S=1$) span the exact same $5 \\times 5$ receptive field as one $5 \\times 5$ layer while using $28\\%$ fewer parameters ($18$ vs. $25$ per channel) and adding an extra ReLU.',
      },
      {
        heading: 'Impact of Stride & Pooling',
        body: 'Strided layers and pooling multiply the cumulative jump factor $j_l$, causing subsequent layers’ receptive fields $r_l$ to grow exponentially.',
      },
    ],
    keyTakeaway: 'Stacking small kernels with periodic downsampling expands the receptive field $r_l$ efficiently while deepening nonlinearity.',
    equation: {
      title: 'Recursive Receptive Field Growth',
      latex: 'r_l = r_{l-1} + (k_l - 1)\\,j_{l-1}, \\qquad j_l = j_{l-1} \\cdot s_l',
      symbols: [
        { symbol: 'r_l', meaning: 'Receptive field width at layer $l$ ($r_0 = 1$)' },
        { symbol: 'j_{l-1}', meaning: 'Cumulative stride jump entering layer $l$ ($j_0 = 1$)' },
        { symbol: 'k_l, s_l', meaning: 'Kernel size and stride of layer $l$' },
      ],
      interpretation: 'Each layer adds $(k_l - 1)$ steps, each step spanning $j_{l-1}$ original input pixels.',
      numericalExample: '$\\text{Conv}(3, S=1) \\to r_1=3, j_1=1$. $\\text{Pool}(2, S=2) \\to r_2=3+(2-1)(1)=4, j_2=2$. $\\text{Conv}(3, S=1) \\to r_3=4+(3-1)(2)=8$.',
      architecturalLink: 'Adjust kernel sizes and strides in the layer-stack diagram below to observe theoretical RF and Gaussian ERF growth.',
    },
    diagramId: 'receptive-field-expansion',
    diagramCaption: 'Layer-by-layer receptive field growth ($r_l, j_l$) and corresponding $15 \\times 15$ input footprint.',
    interactiveLab: 'receptive-field-explorer',
    combineLabAndDiagram: true,
  },
  {
    id: 28,
    chapterId: 5,
    title: 'Global Average Pooling',
    objective: 'Replace parameter-heavy Flatten + Dense heads with Global Average Pooling (GAP) to curb overfitting.',
    estimatedMinutes: 7,
    concepts: [
      {
        heading: 'Spatial Aggregation Per Channel',
        body: 'Global Average Pooling averages the entire $H \\times W$ spatial grid of each channel into a single scalar, mapping $(N, C, H, W) \\to (N, C, 1, 1)$.',
      },
      {
        heading: 'Massive Parameter Reduction',
        body: 'In VGG-16, Flatten ($7 \\times 7 \\times 512 = 25,088$) $\\to \\text{FC}(4096)$ consumes $102.7\\text{M}$ parameters. GAP $\\to \\text{Linear}(512, 1000)$ consumes only $513\\text{K}$ ($99.5\\%$ reduction).',
      },
      {
        heading: 'Resolution-Agnostic Inference',
        body: 'Because GAP collapses arbitrary $H \\times W$ into $1 \\times 1$, fully convolutional networks with GAP process varying input image resolutions natively.',
      },
    ],
    keyTakeaway: 'GAP (Global Average Pooling) eliminates millions of dense parameters, enforces direct channel-to-class correspondence, and enables CAM (Class Activation Mapping).',
    equation: {
      title: 'Global Average Pooling Operator',
      latex: 'z_c = \\frac{1}{H\\cdot W}\\sum_{i=1}^{H}\\sum_{j=1}^{W} F_{c}(i, j)',
      symbols: [
        { symbol: 'F_c(i,j)', meaning: 'Final convolutional activation map for channel $c$' },
        { symbol: 'z_c', meaning: 'Spatially averaged descriptor for channel $c$' },
      ],
      interpretation: 'Computes the mean spatial energy of each semantic feature channel.',
      numericalExample: 'For a $7 \\times 7 \\times 512$ tensor, GAP produces a $512$-D vector with $0$ learnable parameters.',
      architecturalLink: 'Standard classification head in ResNet, GoogLeNet, MobileNet, and EfficientNet.',
    },
    diagramId: 'global-average-pooling',
    diagramCaption: 'Collapsing $H \\times W$ spatial feature maps into a compact $1 \\times 1 \\times C$ channel descriptor.',
  },
  {
    id: 29,
    chapterId: 5,
    title: 'Transfer Learning',
    objective: 'Adapt pretrained ImageNet CNN backbones to specialized target domains via feature extraction and fine-tuning.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Why Pretrained Backbones Transfer',
        body: 'Early and middle convolutional filters (edges, textures, shapes) learned on $1.2\\text{M}$ ImageNet photos generalize across natural, medical, and industrial imagery.',
      },
      {
        heading: 'Strategy 1: Frozen Feature Extractor',
        body: 'Freeze all convolutional weights ($\\text{requires\\_grad} = \\text{False}$), replace only the final Linear head for $K_{\\text{new}}$ classes, and train just the head.',
      },
      {
        heading: 'Strategy 2: Differential Fine-Tuning',
        body: 'Unfreeze deeper blocks and train end-to-end with a $10\\times$ smaller learning rate $\\eta$ so high-level features adapt without catastrophic forgetting.',
      },
    ],
    keyTakeaway: 'Transfer learning cuts data requirements and training time by orders of magnitude by reusing universal visual features.',
    diagramId: 'transfer-learning-flow',
    diagramCaption: 'Reusing frozen early layers and fine-tuning a new task-specific classification head $\\text{Linear}(512, K_{\\text{target}})$.',
    codeExample: {
      title: 'Fine-Tuning a Pretrained ResNet Head in PyTorch',
      language: 'python',
      inputShape: '(B, 3, 224, 224)',
      outputShape: '(B, 5) target logits',
      code: `import torch.nn as nn
from torchvision import models

model = models.resnet18(weights=models.ResNet18_Weights.DEFAULT)
for param in model.parameters():
    param.requires_grad = False  # Freeze backbone

# Replace 1000-class head with 5-class target head
model.fc = nn.Linear(model.fc.in_features, 5)
# Only model.fc parameters require gradients`,
      explanation: [
        'Setting requires_grad=False skips gradient computation for frozen backbone layers.',
        'Replacing model.fc creates a fresh $\\text{Linear}(512, 5)$ layer whose weights default to requires_grad=True.',
      ],
    },
  },
  {
    id: 30,
    chapterId: 5,
    title: 'Data Augmentation',
    objective: 'Increase effective dataset diversity and geometric invariance using label-preserving image transformations.',
    estimatedMinutes: 7,
    concepts: [
      {
        heading: 'Synthesizing Invariance Through Data',
        body: 'Applying random flips, crops, rotations, and color jitter during training forces the CNN to ignore nuisance variations and focus on semantic structure.',
      },
      {
        heading: 'Domain-Safe Augmentation Rules',
        body: 'Augmentations must preserve ground-truth labels: horizontal flips preserve cats/cars, but $180^\\circ$ rotations alter digits ("$6$" vs. "$9$") or anatomical left/right orientation.',
      },
      {
        heading: 'Training-Only & Composite Mixing Policies',
        body: 'Random flips/crops, RandAugment, and label-mixing schemes (MixUp, CutMix) run strictly during training; validation uses deterministic resize and center-crop.',
      },
    ],
    keyTakeaway: 'Data augmentation acts as an explicit regularizer encoding geometric and photometric invariances into the training distribution.',
    diagramId: 'data-augmentation-grid',
    diagramCaption: 'Label-preserving geometric, photometric, and CutMix training perturbations versus deterministic validation.',
  },
];
