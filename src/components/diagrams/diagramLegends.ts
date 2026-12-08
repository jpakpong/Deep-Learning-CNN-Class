import { DiagramId } from '../../data/curriculum/types';

export interface DiagramLegendItem {
  label: string;
  dotClass: string;
}

export const DIAGRAM_COLOR_LEGENDS: Record<DiagramId, DiagramLegendItem[]> = {
  'cnn-vs-ann': [
    { label: 'Input / Dense FC', dotClass: 'bg-slate-500' },
    { label: 'Flatten (2D → 1D)', dotClass: 'bg-amber-600' },
    { label: 'Conv + ReLU Block', dotClass: 'bg-teal-600' },
    { label: 'Pooling (2×2)', dotClass: 'bg-blue-600' },
    { label: 'FC + Softmax', dotClass: 'bg-emerald-600' },
  ],
  'rgb-tensor': [
    { label: 'Red Channel (R)', dotClass: 'bg-red-600' },
    { label: 'Green Channel (G)', dotClass: 'bg-emerald-600' },
    { label: 'Blue Channel (B)', dotClass: 'bg-blue-600' },
  ],
  'pixel-matrix': [
    { label: 'Raw uint8 [0, 255]', dotClass: 'bg-slate-500' },
    { label: 'Normalized [0.0, 1.0]', dotClass: 'bg-teal-600' },
  ],
  'mlp-parameter-explosion': [
    { label: 'Dense MLP (150.5M)', dotClass: 'bg-amber-600' },
    { label: 'Conv Layer (1,792)', dotClass: 'bg-blue-600' },
    { label: 'Shared 3×3 Kernel', dotClass: 'bg-teal-600' },
  ],
  'biological-receptive-field': [
    { label: 'Retina Input', dotClass: 'bg-slate-500' },
    { label: 'V1 Simple Cells', dotClass: 'bg-blue-600' },
    { label: 'V2–V4 Complex Cells', dotClass: 'bg-teal-600' },
    { label: 'IT Object Level', dotClass: 'bg-indigo-600' },
  ],
  'overall-cnn-pipeline': [
    { label: 'Conv + ReLU', dotClass: 'bg-blue-600' },
    { label: 'MaxPool', dotClass: 'bg-teal-600' },
    { label: 'FC Layer', dotClass: 'bg-indigo-600' },
    { label: 'Softmax Output', dotClass: 'bg-emerald-600' },
  ],
  'feature-extraction-flow': [
    { label: 'Spatial Area (H×W)', dotClass: 'bg-teal-600' },
    { label: 'Channel Depth (C)', dotClass: 'bg-blue-600' },
    { label: 'Balanced Conv MACs', dotClass: 'bg-indigo-600' },
  ],
  'forward-propagation-flow': [
    { label: 'Active Tensor A⁽ˡ⁾', dotClass: 'bg-blue-600' },
    { label: 'Cached for Backprop', dotClass: 'bg-teal-600' },
    { label: 'Linear Logits z', dotClass: 'bg-indigo-600' },
  ],
  'convolution-sliding-window': [
    { label: '180° Flipped Kernel', dotClass: 'bg-amber-600' },
    { label: 'Unflipped Template W', dotClass: 'bg-blue-600' },
    { label: 'Template Match Output', dotClass: 'bg-teal-600' },
  ],
  'kernel-feature-map': [
    { label: 'Patch X (3×3)', dotClass: 'bg-blue-600' },
    { label: 'Kernel W', dotClass: 'bg-teal-600' },
    { label: 'Hadamard X ⊙ W', dotClass: 'bg-amber-600' },
    { label: 'Summed Output Y', dotClass: 'bg-emerald-600' },
  ],
  'kernel-comparison': [
    { label: 'Sobel Edge Filter', dotClass: 'bg-blue-600' },
    { label: 'Sharpen Filter', dotClass: 'bg-teal-600' },
    { label: 'Box Blur Filter', dotClass: 'bg-slate-500' },
  ],
  'stride-padding-comparison': [
    { label: 'Valid / Window 1', dotClass: 'bg-blue-600' },
    { label: 'Same Padded Map', dotClass: 'bg-teal-600' },
    { label: 'Zero Padding', dotClass: 'bg-slate-400' },
    { label: 'Strided Step (S=2)', dotClass: 'bg-amber-600' },
  ],
  'output-dimension-geometry': [
    { label: 'Valid / Window 1', dotClass: 'bg-blue-600' },
    { label: 'Same Padded Map', dotClass: 'bg-teal-600' },
    { label: 'Zero Padding', dotClass: 'bg-slate-400' },
    { label: 'Strided Step (S=2)', dotClass: 'bg-amber-600' },
  ],
  'multi-channel-convolution': [
    { label: 'R Channel', dotClass: 'bg-red-600' },
    { label: 'G Channel', dotClass: 'bg-emerald-600' },
    { label: 'B Channel & Filter k', dotClass: 'bg-blue-600' },
    { label: 'Filter 1 & Map 1', dotClass: 'bg-teal-600' },
  ],
  'conv-layer-filter-bank': [
    { label: 'R Channel', dotClass: 'bg-red-600' },
    { label: 'G Channel', dotClass: 'bg-emerald-600' },
    { label: 'B Channel & Filter k', dotClass: 'bg-blue-600' },
    { label: 'Filter 1 & Map 1', dotClass: 'bg-teal-600' },
  ],
  'feature-hierarchy': [
    { label: 'Layer 1 (Edges)', dotClass: 'bg-blue-600' },
    { label: 'Layer 2–3 (Textures)', dotClass: 'bg-teal-600' },
    { label: 'Layer 4–5 (Semantics)', dotClass: 'bg-indigo-600' },
  ],
  'activation-curves': [
    { label: 'ReLU', dotClass: 'bg-blue-600' },
    { label: 'Leaky ReLU', dotClass: 'bg-teal-600' },
    { label: 'Sigmoid', dotClass: 'bg-amber-600' },
    { label: 'Tanh', dotClass: 'bg-violet-600' },
  ],
  'relu-feature-map': [
    { label: 'Active (x > 0)', dotClass: 'bg-blue-600' },
    { label: 'Clamped / Dead (x ≤ 0)', dotClass: 'bg-red-500' },
    { label: 'ReLU Output', dotClass: 'bg-teal-600' },
  ],
  'pooling-comparison': [
    { label: 'Max Pool Output', dotClass: 'bg-blue-600' },
    { label: 'Avg Pool Output', dotClass: 'bg-teal-600' },
  ],
  'parameter-comparison': [
    { label: 'Conv Layers', dotClass: 'bg-blue-600' },
    { label: 'Dense FC1 Layer', dotClass: 'bg-amber-600' },
  ],
  'softmax-crossentropy': [
    { label: 'Logits z', dotClass: 'bg-blue-600' },
    { label: 'Exponentials e^z', dotClass: 'bg-teal-600' },
    { label: 'Target Class', dotClass: 'bg-emerald-600' },
  ],
  'backprop-comp-graph': [
    { label: 'Forward Pass', dotClass: 'bg-blue-600' },
    { label: 'Conv Filter W', dotClass: 'bg-teal-600' },
    { label: 'Backward Gradients', dotClass: 'bg-amber-600' },
  ],
  'gradient-descent-contours': [
    { label: 'Vanilla SGD', dotClass: 'bg-amber-600' },
    { label: 'SGD + Momentum', dotClass: 'bg-blue-600' },
    { label: 'Adam (Adaptive)', dotClass: 'bg-teal-600' },
    { label: 'Minimum θ*', dotClass: 'bg-emerald-600' },
  ],
  'training-loop-cycle': [
    { label: 'Mini-Batch', dotClass: 'bg-slate-500' },
    { label: 'Forward Pass', dotClass: 'bg-blue-600' },
    { label: 'Loss + Backprop', dotClass: 'bg-amber-600' },
    { label: 'Weight Update', dotClass: 'bg-teal-600' },
  ],
  'batch-normalization': [
    { label: 'Input x', dotClass: 'bg-blue-600' },
    { label: 'Batch Stats', dotClass: 'bg-slate-500' },
    { label: 'Normalize', dotClass: 'bg-teal-600' },
    { label: 'Scale & Shift', dotClass: 'bg-emerald-600' },
  ],
  'dropout-regularization': [
    { label: 'Active (Training)', dotClass: 'bg-blue-600' },
    { label: 'Dropped Units', dotClass: 'bg-slate-400' },
    { label: 'All Units (Inference)', dotClass: 'bg-teal-600' },
    { label: 'L₂ Weight Decay', dotClass: 'bg-emerald-600' },
  ],
  'receptive-field-expansion': [
    { label: 'Center Neuron', dotClass: 'bg-teal-600' },
    { label: 'RF Support / ERF', dotClass: 'bg-blue-500' },
    { label: 'Jump Factor j', dotClass: 'bg-amber-600' },
  ],
  'global-average-pooling': [
    { label: 'H×W Feature Maps', dotClass: 'bg-blue-600' },
    { label: 'Pooled 1×1×C', dotClass: 'bg-teal-600' },
    { label: 'Class Logits (CAM)', dotClass: 'bg-emerald-600' },
    { label: 'Flatten + FC (102.7M)', dotClass: 'bg-amber-600' },
  ],
  'transfer-learning-flow': [
    { label: 'Frozen Backbone', dotClass: 'bg-blue-600' },
    { label: 'Fine-Tuned Layers', dotClass: 'bg-teal-600' },
    { label: 'New Task Head', dotClass: 'bg-emerald-600' },
  ],
  'data-augmentation-grid': [
    { label: 'Geometric (Flip / Crop)', dotClass: 'bg-blue-600' },
    { label: 'Color & Rotation', dotClass: 'bg-teal-600' },
    { label: 'CutMix (Soft Labels)', dotClass: 'bg-emerald-600' },
    { label: 'Label-Corrupting Warning', dotClass: 'bg-amber-600' },
  ],
  'lenet5-architecture': [
    { label: 'Conv (C1, C3)', dotClass: 'bg-blue-600' },
    { label: 'Pool (S2, S4)', dotClass: 'bg-teal-600' },
    { label: 'Dense FC', dotClass: 'bg-indigo-600' },
    { label: 'Output', dotClass: 'bg-emerald-600' },
  ],
  'alexnet-architecture': [
    { label: 'Conv1–2', dotClass: 'bg-blue-600' },
    { label: 'Conv3–5', dotClass: 'bg-teal-600' },
    { label: 'MaxPool', dotClass: 'bg-cyan-600' },
    { label: 'FC6–7', dotClass: 'bg-indigo-600' },
    { label: 'Softmax', dotClass: 'bg-emerald-600' },
  ],
  'vgg16-architecture': [
    { label: 'Blocks 1–2', dotClass: 'bg-blue-600' },
    { label: 'Blocks 3–4', dotClass: 'bg-teal-600' },
    { label: 'Block 5', dotClass: 'bg-cyan-600' },
    { label: 'FC Classifier', dotClass: 'bg-indigo-600' },
  ],
  'inception-module': [
    { label: '1×1 Branch', dotClass: 'bg-blue-600' },
    { label: '3×3 Branch', dotClass: 'bg-teal-600' },
    { label: '5×5 Branch', dotClass: 'bg-cyan-600' },
    { label: 'Pool Branch', dotClass: 'bg-indigo-600' },
    { label: 'Concat', dotClass: 'bg-emerald-600' },
  ],
  'resnet-residual-block': [
    { label: 'Conv Layer', dotClass: 'bg-blue-600' },
    { label: 'Residual F(x)', dotClass: 'bg-teal-600' },
    { label: 'Identity Skip (+x)', dotClass: 'bg-amber-600' },
    { label: 'ReLU Output', dotClass: 'bg-emerald-600' },
  ],
  'efficientnet-scaling': [
    { label: 'Baseline', dotClass: 'bg-slate-500' },
    { label: 'Depth (d) / 1×1 Expand', dotClass: 'bg-blue-600' },
    { label: 'Width (w) / 3×3 Depthwise', dotClass: 'bg-teal-600' },
    { label: 'Resolution (r) / SE Attention', dotClass: 'bg-indigo-600' },
    { label: 'Compound (φ) / Project + Skip', dotClass: 'bg-emerald-600' },
  ],
  'classification-pipeline': [
    { label: 'Input Image (RGB)', dotClass: 'bg-blue-600' },
    { label: 'CNN Backbone', dotClass: 'bg-teal-600' },
    { label: 'GAP + Linear Logits', dotClass: 'bg-indigo-600' },
    { label: 'Top-1 / Calibrated Softmax', dotClass: 'bg-emerald-600' },
  ],
  'evaluation-confusion-matrix': [
    { label: 'Validation Batch', dotClass: 'bg-slate-500' },
    { label: 'eval() & Checkpoint', dotClass: 'bg-blue-600' },
    { label: 'Confusion Matrix', dotClass: 'bg-teal-600' },
    { label: 'F₁ & AUROC Metrics', dotClass: 'bg-emerald-600' },
  ],
  'interactive-cnn-demo-flow': [
    { label: 'RGB Input (256×256)', dotClass: 'bg-slate-500' },
    { label: 'Block 1 Edge Energy', dotClass: 'bg-cyan-600' },
    { label: 'Block 2 Saliency', dotClass: 'bg-indigo-600' },
    { label: 'GAP & Softmax ŷ', dotClass: 'bg-emerald-600' },
  ],
  'complete-cnn-explorer-flow': [
    { label: 'RGB Input (H×W×3)', dotClass: 'bg-slate-500' },
    { label: 'Conv + ReLU + Pool', dotClass: 'bg-blue-600' },
    { label: 'Deep Semantic Maps', dotClass: 'bg-indigo-600' },
    { label: 'GAP + FC + Softmax', dotClass: 'bg-emerald-600' },
  ],
  'object-detection-heads': [
    { label: 'Backbone + FPN', dotClass: 'bg-indigo-600' },
    { label: 'Two-Stage (Faster R-CNN)', dotClass: 'bg-blue-600' },
    { label: 'Single-Stage (YOLO / SSD)', dotClass: 'bg-teal-600' },
    { label: 'IoU / NMS Output', dotClass: 'bg-emerald-600' },
  ],
  'unet-architecture': [
    { label: 'Encoder (What)', dotClass: 'bg-blue-600' },
    { label: 'Bottleneck & Dice', dotClass: 'bg-amber-600' },
    { label: 'Decoder / Semantic Mask', dotClass: 'bg-teal-600' },
    { label: 'Final Output (Dec 1)', dotClass: 'bg-emerald-600' },
    { label: 'Instance Mask', dotClass: 'bg-indigo-600' },
  ],
  'grad-cam-pipeline': [
    { label: 'Input & Logit', dotClass: 'bg-slate-500' },
    { label: 'Conv Maps', dotClass: 'bg-blue-600' },
    { label: 'Class Gradients', dotClass: 'bg-amber-600' },
    { label: 'Saliency Heatmap', dotClass: 'bg-teal-600' },
  ],
  'medical-industrial-cv': [],
  'cnn-vs-vit': [
    { label: 'Input Image', dotClass: 'bg-slate-500' },
    { label: 'CNN (Local Bias)', dotClass: 'bg-blue-600' },
    { label: 'Vision Transformer (ViT)', dotClass: 'bg-teal-600' },
    { label: 'Fragility & Hybrids', dotClass: 'bg-amber-600' },
  ],
  'pytorch-tensor-layout': [
    { label: 'Batch (N)', dotClass: 'bg-slate-500' },
    { label: 'Channels (C)', dotClass: 'bg-blue-600' },
    { label: 'Height (H)', dotClass: 'bg-teal-600' },
    { label: 'Width (W)', dotClass: 'bg-emerald-600' },
  ],
  'pytorch-cnn-module': [
    { label: 'Input (B,3,H,W)', dotClass: 'bg-slate-500' },
    { label: 'Conv Block 1 (3→32)', dotClass: 'bg-blue-600' },
    { label: 'Conv Block 2 (32→64)', dotClass: 'bg-teal-600' },
    { label: 'Adaptive GAP & Flatten', dotClass: 'bg-indigo-600' },
    { label: 'Linear Head (Logits)', dotClass: 'bg-emerald-600' },
  ],
  'final-synthesis-map': [
    { label: 'Tensors & Conv2d', dotClass: 'bg-blue-600' },
    { label: 'Activation & Pool', dotClass: 'bg-teal-600' },
    { label: 'Training & Regularization', dotClass: 'bg-amber-600' },
    { label: 'Architectures & Tasks', dotClass: 'bg-emerald-600' },
  ],
};
