import { SlideContent } from './types';

export const CHAPTER_7_SLIDES: SlideContent[] = [
  {
    id: 37,
    chapterId: 7,
    title: 'CNN for Image Classification',
    objective: 'Analyze complete image classification inference including Softmax confidence calibration and $\\text{Top-}k$ accuracy evaluation.',
    estimatedMinutes: 7,
    concepts: [
      {
        heading: 'Classification Pipeline Recap',
        body: 'An input image flows through the convolutional backbone, is aggregated via GAP or Flatten, projected to $C$ class logits $\\mathbf{z}$, and normalized via Softmax.',
      },
      {
        heading: '$\\text{Top-}1$ vs. $\\text{Top-}5$ Accuracy',
        body: '$\\text{Top-}1$ checks whether $\\arg\\max_i \\hat{y}_i$ matches ground truth. $\\text{Top-}5$ checks if the true label appears among the $5$ highest probabilities.',
      },
      {
        heading: 'Confidence & Temperature Calibration',
        body: 'Raw Softmax scores can be overconfident; temperature scaling $\\hat{p}_i = \\exp(z_i/T)/\\sum_j \\exp(z_j/T)$ ($T>1$) calibrates probabilities, measured via Expected Calibration Error (ECE).',
      },
    ],
    keyTakeaway: 'Image classification pairs global semantic pooling with Softmax probability ranking evaluated via $\\text{Top-}1$ and $\\text{Top-}k$ metrics.',
    diagramId: 'classification-pipeline',
    diagramCaption: 'End-to-end classification inference producing ranked $\\text{Top-}3$ Softmax probabilities.',
  },
  {
    id: 38,
    chapterId: 7,
    title: 'Object Detection',
    objective: 'Contrast two-stage (R-CNN [Region-based CNN] family) and single-stage (YOLO [You Only Look Once]) CNN architectures for joint localization and classification.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Localization + Classification',
        body: 'Object detection predicts both discrete class labels and continuous bounding-box coordinates $(x, y, w, h)$ for multiple objects per scene.',
      },
      {
        heading: 'Two-Stage Detectors (Faster R-CNN)',
        body: 'In the R-CNN (Region-based CNN) family, a Region Proposal Network (RPN) proposes candidate boxes from backbone feature maps; RoIAlign (Region of Interest Align) pools features for per-box classification and box refinement.',
      },
      {
        heading: 'Single-Stage & Multi-Scale Pyramids (YOLO / FPN)',
        body: 'Single-stage detectors such as YOLO (You Only Look Once) regress boxes and class scores directly over dense spatial grids, often paired with Feature Pyramid Networks (FPN) to detect objects across scales.',
      },
    ],
    keyTakeaway: 'Object detectors attach regression and classification heads to multi-scale CNN feature maps, trading speed (YOLO) vs. precision (Faster R-CNN).',
    equation: {
      title: 'Intersection over Union ($\\mathrm{IoU}$) Localization Metric',
      latex: '\\mathrm{IoU}(B_p, B_{gt}) = \\frac{\\mathrm{Area}(B_p \\cap B_{gt})}{\\mathrm{Area}(B_p \\cup B_{gt})}',
      symbols: [
        { symbol: 'B_p', meaning: 'Predicted bounding box' },
        { symbol: 'B_{gt}', meaning: 'Ground-truth annotated box' },
      ],
      interpretation: 'Quantifies spatial overlap between $0$ (disjoint) and $1$ (exact match); $\\mathrm{IoU} \\ge 0.5$ or $0.75$ defines true positives in mAP (mean Average Precision).',
      numericalExample: 'If intersection area is $60\\text{ px}^2$ and union area is $80\\text{ px}^2$, $\\mathrm{IoU} = 60/80 = 0.75$.',
      architecturalLink: 'Non-Maximum Suppression (NMS) uses $\\mathrm{IoU}$ thresholds to remove duplicate detections.',
    },
    diagramId: 'object-detection-heads',
    diagramCaption: 'Comparison of two-stage RPN proposal detection versus single-stage $S \\times S$ grid regression.',
  },
  {
    id: 39,
    chapterId: 7,
    title: 'Semantic and Instance Segmentation',
    objective: 'Explain pixel-level prediction with Encoder–Decoder U-Net architectures and skip concatenations.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Semantic vs. Instance Segmentation',
        body: 'Semantic segmentation assigns a class label to every pixel $(i, j)$ (grouping all cars together). Instance segmentation additionally separates distinct object instances.',
      },
      {
        heading: 'Encoder–Decoder Symmetry',
        body: 'The contracting encoder downsamples to capture global context ("what"), while the expanding decoder upsamples to recover full $H \\times W$ masks ("where").',
      },
      {
        heading: 'Skip Concatenations & Region Losses',
        body: 'Concatenating high-resolution encoder maps into decoder stages restores crisp boundaries, while pairing Cross-Entropy with Dice/Soft-IoU loss stabilizes imbalanced foreground masks.',
      },
    ],
    keyTakeaway: 'U-Net fuses deep semantic context with shallow high-resolution skip features to produce accurate pixel-level segmentation masks.',
    equation: {
      title: 'Dice Loss & Combined Segmentation Objective',
      latex: '\\mathcal{L}_{\\text{Dice}} = 1 - \\frac{2\\sum_{i,j} p_{i,j}\\, y_{i,j} + \\epsilon}{\\sum_{i,j} p_{i,j} + \\sum_{i,j} y_{i,j} + \\epsilon}, \\qquad \\mathcal{L}_{\\text{Seg}} = \\mathcal{L}_{\\text{CE}} + \\mathcal{L}_{\\text{Dice}}',
      symbols: [
        { symbol: 'p_{i,j} \\in [0, 1]', meaning: 'Predicted foreground probability at pixel $(i, j)$' },
        { symbol: 'y_{i,j} \\in \\{0, 1\\}', meaning: 'Ground-truth binary mask label at pixel $(i, j)$' },
        { symbol: '\\epsilon', meaning: 'Small smoothing constant (e.g. $10^{-6}$) preventing zero division' },
      ],
      interpretation: 'Dice directly optimizes spatial mask overlap ($F_1$ score across pixels), countering severe background-foreground class imbalance where Cross-Entropy alone is dominated by background pixels.',
      numericalExample: 'If a lesion occupies only $2\\%$ of pixels, a trivial all-background predictor achieves $98\\%$ pixel accuracy but $0.0$ Dice ($\\mathcal{L}_{\\text{Dice}} = 1.0$), strongly penalizing missed foreground.',
      architecturalLink: 'U-Net pairs symmetric skip concatenations $\\oplus$ with $\\mathcal{L}_{\\text{CE}} + \\mathcal{L}_{\\text{Dice}}$, while instance models like Mask R-CNN predict a per-RoI pixel mask alongside bounding boxes.',
    },
    diagramId: 'unet-architecture',
    diagramCaption: 'Real street scene flowing through U-Net’s encoder–decoder skip connections into pixel-level Semantic vs. Instance segmentation masks.',
    knowledgeCheck: {
      question: 'Why does U-Net concatenate encoder feature maps directly into the decoder via skip connections?',
      options: [
        'To reduce the number of output classes to $1$',
        'To preserve fine spatial boundary information lost during downsampling',
        'To eliminate all convolutional layers in the decoder',
        'To convert segmentation into image classification',
      ],
      correctIndex: 1,
      explanation: 'Downsampling discards exact spatial coordinates $(i, j)$; skip connections inject high-resolution edge features directly into upsampling layers.',
    },
  },
  {
    id: 40,
    chapterId: 7,
    title: 'Visualization and Interpretation of CNNs',
    objective: 'Derive Grad-CAM (Gradient-weighted Class Activation Mapping) saliency maps to interpret which spatial regions drive a CNN’s class prediction.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Opening the Black Box',
        body: 'Visualizing intermediate feature maps $A^k$ shows what patterns activate filters, while attribution maps pinpoint which input pixels caused a specific decision.',
      },
      {
        heading: 'Class Activation Mapping (CAM & Grad-CAM)',
        body: 'Grad-CAM (Gradient-weighted Class Activation Mapping) computes the gradient $\\partial y^c / \\partial A^k$ of target logit $y^c$ with respect to final convolutional maps $A^k$, averages spatially for weights $\\alpha_k^c$, and sums positively.',
      },
      {
        heading: 'Debugging Spurious Correlations',
        body: 'Saliency heatmaps reveal if a model cheats using background watermarks or hospital text tags rather than foreground anatomy.',
      },
    ],
    keyTakeaway: 'Grad-CAM combines deep semantic gradients with final spatial feature maps $A^k$ to generate human-interpretable heatmaps.',
    equation: {
      title: 'Grad-CAM Localization Heatmap',
      latex: '\\alpha_k^c = \\frac{1}{Z}\\sum_i\\sum_j \\frac{\\partial y^c}{\\partial A_{i,j}^k}, \\qquad L_{\\text{Grad-CAM}}^c = \\mathrm{ReLU}\\!\\left(\\sum_k \\alpha_k^c A^k\\right)',
      symbols: [
        { symbol: 'Z = H \\cdot W', meaning: 'Spatial area (number of pixels) of feature map $A^k$' },
        { symbol: 'y^c', meaning: 'Pre-softmax logit score for target class $c$' },
        { symbol: 'A^k', meaning: '$k$-th feature map of the final convolutional layer' },
        { symbol: '\\alpha_k^c', meaning: 'Global-average-pooled importance weight of channel $k$' },
      ],
      interpretation: '$\\mathrm{ReLU}$ retains only spatial locations that positively increase evidence for class $c$.',
      numericalExample: 'If channel $k=4$ has high positive gradient $\\alpha_4=+0.8$ and activates over the cat’s face, $\\alpha_4 A^4$ highlights the face.',
      architecturalLink: 'Works on any CNN architecture without retraining or modifying layers.',
    },
    diagramId: 'grad-cam-pipeline',
    diagramCaption: 'Grad-CAM workflow combining final convolutional maps $A^k$ with class-specific gradient weights $\\alpha_k^c$.',
  },
  {
    id: 41,
    chapterId: 7,
    title: 'CNN for Medical and Industrial Applications',
    objective: 'Examine real-world deployment patterns and domain constraints in medical diagnostics and automated optical inspection.',
    estimatedMinutes: 7,
    concepts: [
      {
        heading: 'Medical Image Analysis',
        body: 'CNNs assist radiologists in chest X-ray triage, MRI (Magnetic Resonance Imaging) tumor segmentation ($3\\text{D}$ U-Net), and retinal pathology screening, requiring high sensitivity and calibrated uncertainty.',
      },
      {
        heading: 'Industrial Visual Inspection',
        body: 'High-speed assembly lines deploy lightweight CNNs for PCB (Printed Circuit Board) solder defect detection, surface scratch inspection, and wafer metrology at millisecond latency.',
      },
      {
        heading: 'Domain-Specific Engineering Rigor',
        body: 'Both domains face severe class imbalance—addressed via Focal Loss $(1-p_t)^\\gamma\\log(p_t)$ or Dice Loss—alongside scanner/lighting domain shift and strict interpretability requirements.',
      },
    ],
    keyTakeaway: 'Real-world medical and industrial CNN systems combine calibrated probabilities, imbalance-aware losses, and interpretability.',
    diagramId: 'medical-industrial-cv',
    diagramCaption: 'Domain sample inputs: Clinical chest radiograph and precision printed circuit board inspection.',
    interactiveLab: 'medical-industrial-lab',
    hideDiagram: true,
    hideUpperCard: true,
  },
  {
    id: 42,
    chapterId: 7,
    title: 'Limitations and Challenges of CNNs',
    objective: 'Evaluate CNN constraints—compute, data, adversarial fragility, local context—and compare CNNs with Vision Transformers.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Locality & Long-Range Dependencies',
        body: 'Fixed small kernels require many stacked layers before distant image regions interact, limiting global relational reasoning in shallow architectures.',
      },
      {
        heading: 'Robustness & Adversarial Vulnerability',
        body: 'CNNs can exhibit texture bias over global shape and suffer high-confidence errors under imperceptible adversarial perturbations $\\mathbf{x} + \\boldsymbol{\\delta}$ or domain shifts.',
      },
      {
        heading: 'CNNs vs. Vision Transformers (ViT)',
        body: 'ViTs model global patch interactions from layer $1$ via self-attention ($\\mathcal{O}(N^2)$ cost) and excel at massive scale, whereas modern CNNs (ConvNeXt) remain highly data-efficient.',
      },
    ],
    keyTakeaway: 'Understanding CNN inductive biases vs. Vision Transformer global attention guides principled architecture selection.',
    diagramId: 'cnn-vs-vit',
    diagramCaption: 'Tradeoffs between Convolutional inductive bias ($\\mathcal{O}(N)$) and Vision Transformer global self-attention ($\\mathcal{O}(N^2)$).',
    hideUpperCard: true,
  },
];
