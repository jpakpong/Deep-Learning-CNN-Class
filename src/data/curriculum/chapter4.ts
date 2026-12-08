import { SlideContent } from './types';

export const CHAPTER_4_SLIDES: SlideContent[] = [
  {
    id: 19,
    chapterId: 4,
    title: 'CNN Parameter Calculation',
    objective: 'Compute exact learnable parameter counts for convolutional and fully connected layers and identify where memory concentrates.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Convolutional Layer Parameters',
        body: 'Each of the $C_{\\text{out}}$ filters has $K_h \\times K_w \\times C_{\\text{in}}$ weights plus $1$ bias scalar (unless $\\text{bias}=\\text{False}$ before BatchNorm).',
      },
      {
        heading: 'Independence from Spatial Resolution',
        body: 'Notice that $H$ and $W$ do not appear in the convolutional parameter formula! A $3 \\times 3$ filter uses the exact same weights on a $32 \\times 32$ or $1024 \\times 1024$ image.',
      },
      {
        heading: 'Dense Head Dominance',
        body: 'In classic CNNs (AlexNet, VGG-$16$ [Visual Geometry Group $16$-layer network]), flattened FC (Fully Connected) layers hold $80\\%–90\\%$ of all parameters, motivating Global Average Pooling.',
      },
    ],
    keyTakeaway: 'Convolutional parameters depend only on $K_h, K_w, C_{\\text{in}},$ and $C_{\\text{out}}$—never on input image height $H$ or width $W$.',
    equation: {
      title: 'Convolutional Layer Learnable Parameters',
      latex: 'N_{\\mathrm{params}} = (K_h \\cdot K_w \\cdot C_{\\mathrm{in}} + 1) \\cdot C_{\\mathrm{out}}',
      symbols: [
        { symbol: 'K_h, K_w', meaning: 'Kernel height and width' },
        { symbol: 'C_{\\mathrm{in}}', meaning: 'Input tensor channels' },
        { symbol: 'C_{\\mathrm{out}}', meaning: 'Number of output filters ($+1$ for bias)' },
      ],
      interpretation: 'Multiplies the size of one volumetric filter plus its bias by the total number of filters in the layer.',
      numericalExample: 'For $3 \\times 3$ conv mapping $64 \\to 128$ channels: $(3 \\times 3 \\times 64 + 1) \\times 128 = 577 \\times 128 = 73,856$ parameters.',
      architecturalLink: 'Directly predicts model weight memory footprint and parameter efficiency across layers.',
    },
    diagramId: 'parameter-comparison',
    diagramCaption: 'Parameter distribution showing sparse Conv layers versus parameter-heavy FC layers.',
  },
  {
    id: 20,
    chapterId: 4,
    title: 'Forward Propagation',
    objective: 'Express a complete multi-layer CNN forward pass mathematically as a composition of tensor operators.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Layer-by-Layer Composition',
        body: 'Forward propagation evaluates $f(X; \\theta) = f_L(\\dots f_2(f_1(X)))$, mapping raw pixel tensors through alternating convolutions, nonlinearities, and pooling.',
      },
      {
        heading: 'Intermediate Activation Caching',
        body: 'During training, intermediate tensors $A^{(l)}$ must stay cached in GPU memory ($\\mathcal{O}(\\sum_l N C_l H_l W_l)$, often dominating parameter memory at large batch size $N$) so backprop can evaluate $\\nabla_{W^{(l)}} L$.',
      },
      {
        heading: 'From Spatial Maps to Logits',
        body: 'Once spatial maps are flattened or globally pooled into a vector $\\mathbf{h}$, a linear layer produces unnormalized class logits $\\mathbf{z} = W_{\\text{fc}}\\mathbf{h} + \\mathbf{b}_{\\text{fc}}$.',
      },
    ],
    keyTakeaway: 'Forward propagation produces both final class logits $\\mathbf{z}$ and cached intermediate feature maps $A^{(l)}$ needed for backpropagation.',
    equation: {
      title: 'Recursive CNN Layer Forward Equation',
      latex: 'A^{(l)} = \\mathrm{Pool}\\!\\left(\\sigma\\!\\left(W^{(l)} * A^{(l-1)} + b^{(l)}\\right)\\right)',
      symbols: [
        { symbol: 'A^{(l-1)}', meaning: 'Input activation tensor from layer $l - 1$' },
        { symbol: 'W^{(l)}, b^{(l)}', meaning: 'Filter bank weights and bias of layer $l$' },
        { symbol: '\\sigma', meaning: 'Nonlinear activation (e.g., ReLU)' },
      ],
      interpretation: 'Encapsulates the canonical conv–activate–pool step executed across successive network stages.',
      numericalExample: 'With $A^{(0)} \\in \\mathbb{R}^{32 \\times 3 \\times 32 \\times 32}$, $\\text{Conv}(3\\to 16, K=3, P=1) + \\text{Pool}(2\\times 2)$ yields $A^{(1)} \\in \\mathbb{R}^{32 \\times 16 \\times 16 \\times 16}$.',
      architecturalLink: 'Step through the unified forward flow below or adjust batch size $N$ to inspect cached activations.',
    },
    diagramId: 'forward-propagation-flow',
    diagramCaption: 'Layer-by-layer forward propagation transforming input tensor X into cached activations A⁽ˡ⁾ and final logits z.',
    interactiveLab: 'forward-prop-lab',
  },
  {
    id: 21,
    chapterId: 4,
    title: 'Loss Functions',
    objective: 'Derive the Softmax probability mapping and Categorical Cross-Entropy loss for multi-class image classification.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Softmax Normalization',
        body: 'Raw network logits $\\mathbf{z} \\in \\mathbb{R}^C$ can take arbitrary real values. Softmax exponentiates and normalizes them into valid probabilities $\\sum_{i=1}^C \\hat{y}_i = 1$.',
      },
      {
        heading: 'Cross-Entropy Objective',
        body: 'Cross-entropy $L$ measures the negative log-likelihood of the true target class $y$. Confident wrong predictions incur steep logarithmic penalties.',
      },
      {
        heading: 'Clean Logit Gradient & Log-Sum-Exp Stability',
        body: 'Combining Softmax and Cross-Entropy yields $\\partial L / \\partial z_i = \\hat{y}_i - y_i$, while subtracting $m = \\max_k z_k$ in $\\log\\sum_j e^{z_j} = m + \\log\\sum_j e^{z_j - m}$ prevents floating-point overflow.',
      },
    ],
    keyTakeaway: 'Softmax converts logits $z_i$ to probabilities $\\hat{y}_i$ and Cross-Entropy drives the true class probability toward $1.0$.',
    equation: {
      title: 'Softmax & Cross-Entropy Loss',
      latex: 'P(y=i\\mid x)=\\frac{e^{z_i}}{\\sum_{j=1}^{C} e^{z_j}}, \\qquad L=-\\sum_{i=1}^{C} y_i\\log(\\hat{y}_i)',
      symbols: [
        { symbol: 'z_i', meaning: 'Unnormalized logit score for class $i$' },
        { symbol: 'y_i \\in \\{0,1\\}', meaning: 'One-hot ground truth label' },
        { symbol: '\\hat{y}_i', meaning: 'Predicted Softmax probability $P(y=i\\mid x)$' },
      ],
      interpretation: 'Maximizes log-probability of the correct class; when $\\hat{y}_{\\text{true}} \\to 1$, $L \\to 0$; when $\\hat{y}_{\\text{true}} \\to 0$, $L \\to +\\infty$.',
      numericalExample: 'If $\\mathbf{z}=[2.0, 1.0, 0.1]$ and true class is $0$: $\\hat{y}_0 = \\frac{e^2}{e^2+e^1+e^{0.1}} = 0.659$, so $L = -\\ln(0.659) = 0.417$.',
      architecturalLink: 'PyTorch $\\text{nn.CrossEntropyLoss}$ fuses $\\text{LogSoftmax}$ and $\\text{NLLLoss}$ (Negative Log-Likelihood Loss) directly on raw logits $\\mathbf{z}$.',
    },
    diagramId: 'softmax-crossentropy',
    diagramCaption: 'Transformation from raw network logits $z_i$ to Softmax probabilities $\\hat{y}_i$ and scalar Cross-Entropy loss $L$.',
  },
  {
    id: 22,
    chapterId: 4,
    title: 'Backpropagation in CNNs',
    objective: 'Apply the multivariate chain rule on a computational graph to compute convolutional weight and input gradients.',
    estimatedMinutes: 9,
    concepts: [
      {
        heading: 'Computational Graph Reverse Mode',
        body: 'Autograd records forward operations as a directed acyclic graph and propagates upstream error signals $\\delta = \\partial L / \\partial Y$ backward from the loss $L$.',
      },
      {
        heading: 'Convolutional Weight Gradients',
        body: 'Because each weight $W(m, n)$ is shared across all $(i, j)$, its total gradient sums contributions from every spatial position—equivalent to convolving $X$ with $\\delta$.',
      },
      {
        heading: 'Input Activation Gradients',
        body: 'Propagating error backward evaluates $\\frac{\\partial L}{\\partial X} = \\frac{\\partial L}{\\partial Y} *_{\\text{full}} W_{\\text{rot}}$, a full (transposed) convolution of $\\delta$ with the $180^\\circ$-rotated kernel $W_{\\text{rot}}$.',
      },
    ],
    keyTakeaway: 'Backpropagation through a Conv2d layer reduces to two convolutions: one for $\\partial L/\\partial W$ and one for $\\partial L/\\partial X$.',
    equation: {
      title: 'Convolutional Weight & Bias Gradients',
      latex: '\\frac{\\partial L}{\\partial W(m,n)} = \\sum_{i,j} \\frac{\\partial L}{\\partial Y(i,j)}\\, X(i+m,\\,j+n), \\qquad \\frac{\\partial L}{\\partial b} = \\sum_{i,j} \\frac{\\partial L}{\\partial Y(i,j)}',
      symbols: [
        { symbol: '\\partial L / \\partial Y(i,j)', meaning: 'Upstream loss gradient arriving at output pixel $(i, j)$' },
        { symbol: 'X(i+m, j+n)', meaning: 'Input activation paired with weight $W(m, n)$' },
      ],
      interpretation: 'Weight sharing means the gradient of one filter weight aggregates every patch location where that weight participated.',
      numericalExample: 'If $\\partial L/\\partial Y = \\begin{bmatrix}1 & 2\\\\ 0 & 1\\end{bmatrix}$, then $\\partial L/\\partial b = 1+2+0+1 = 4$, and $\\partial L/\\partial W(0,0) = 1X(0,0)+2X(0,1)+0X(1,0)+1X(1,1)$.',
      architecturalLink: 'Automatically computed by PyTorch $\\text{loss.backward()}$ for every $\\text{Conv2d}$ filter.',
    },
    diagramId: 'backprop-comp-graph',
    diagramCaption: 'Forward activation pass (blue) paired with reverse-mode chain-rule gradient flow (amber).',
  },
  {
    id: 23,
    chapterId: 4,
    title: 'Gradient Descent and Optimization',
    objective: 'Compare SGD (Stochastic Gradient Descent), SGD with Momentum, and Adam (Adaptive Moment Estimation) optimizers in navigating high-dimensional CNN loss landscapes.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Stochastic Gradient Descent (SGD)',
        body: 'Updates parameters opposite to the mini-batch gradient $\\mathbf{g}_t = \\nabla_\\theta L$ scaled by learning rate $\\eta$. Sensitive to ill-conditioned ravines.',
      },
      {
        heading: 'Momentum Acceleration',
        body: 'Accumulates an exponentially weighted moving average of past gradients $\\mathbf{v}_t$, dampening oscillations across steep directions and accelerating along flat valleys.',
      },
      {
        heading: 'Adam (Adaptive Moment Estimation) & AdamW (Decoupled Weight Decay)',
        body: 'Tracks exponential $1$st ($m_t$) and $2$nd ($v_t$) moments per parameter with bias correction $\\hat{m}_t = m_t/(1-\\beta_1^t)$, $\\hat{v}_t = v_t/(1-\\beta_2^t)$; AdamW further decouples weight decay from adaptive scaling.',
      },
    ],
    keyTakeaway: 'Momentum smooths noisy mini-batch gradients $\\mathbf{g}_t$, while Adam adapts per-parameter learning rates for rapid early convergence.',
    equation: {
      title: 'SGD with Momentum vs. Adam Update',
      latex: 'v_t = \\beta v_{t-1} + g_t, \\quad \\theta_{t+1} = \\theta_t - \\eta v_t \\qquad | \\qquad \\theta_{t+1} = \\theta_t - \\frac{\\eta}{\\sqrt{\\hat{v}_t}+\\epsilon}\\hat{m}_t',
      symbols: [
        { symbol: '\\eta', meaning: 'Learning rate hyperparameter' },
        { symbol: '\\beta', meaning: 'Momentum decay coefficient (e.g., $0.9$)' },
        { symbol: '\\hat{m}_t, \\hat{v}_t', meaning: 'Bias-corrected $1$st ($\\beta_1$) and $2$nd ($\\beta_2$) gradient moments' },
      ],
      interpretation: 'Adam normalizes each parameter’s update by the root-mean-square magnitude of its recent gradients.',
      numericalExample: 'With $\\theta=1.0$, $\\eta=0.01$, $g=0.5$ under vanilla SGD: $\\theta_{\\text{new}} = 1.0 - 0.01(0.5) = 0.995$.',
      architecturalLink: 'Compares Vanilla SGD, SGD with Momentum, and Adam across a 3D loss surface and its 2D contour projection.',
    },
    diagramId: 'gradient-descent-contours',
    diagramCaption: '3D loss surface $L(\\theta_1, \\theta_2)$ and top-down 2D contour plot comparing SGD oscillation, Momentum acceleration, and Adam adaptive descent toward $\\theta^*$.',
  },
  {
    id: 24,
    chapterId: 4,
    title: 'Training a CNN',
    objective: 'Orchestrate the complete mini-batch training lifecycle across epochs, monitoring train vs. validation convergence.',
    estimatedMinutes: 8,
    concepts: [
      {
        heading: 'Mini-Batch Processing',
        body: 'Datasets are partitioned into mini-batches (e.g., $N = 32$ or $64$) to balance GPU parallelism with noisy gradient regularization.',
      },
      {
        heading: 'One Complete Iteration vs. One Epoch',
        body: 'One iteration processes a single mini-batch ($\\text{Forward} \\to L \\to \\text{Zero Grad} \\to \\text{Backward} \\to \\text{Step}$). One epoch completes a full pass over all training samples.',
      },
      {
        heading: 'Validation Monitoring & LR (Learning Rate) Scheduling',
        body: 'Evaluating on a held-out validation split after each epoch detects overfitting early and guides learning-rate decay $\\eta_t$.',
      },
    ],
    keyTakeaway: 'Training a CNN requires synchronizing zero_grad(), forward(), loss.backward(), and optimizer.step() across mini-batches.',
    diagramId: 'training-loop-cycle',
    diagramCaption: 'Closed-loop mini-batch training iteration repeated across epochs.',
    interactiveLab: 'training-optimization-lab',
    codeExample: {
      title: 'Canonical PyTorch Mini-Batch Training Step',
      language: 'python',
      inputShape: '(32, 3, 32, 32)',
      outputShape: 'Scalar Loss + Updated Weights',
      code: `for images, labels in train_loader:
    optimizer.zero_grad()          # 1. Clear prior gradients
    logits = model(images)         # 2. Forward propagation
    loss = criterion(logits, labels) # 3. Cross-entropy loss
    loss.backward()                # 4. Backpropagate gradients
    optimizer.step()               # 5. Update Conv & FC weights`,
      explanation: [
        'optimizer.zero_grad() prevents gradients from accumulating across unrelated batches.',
        'criterion = nn.CrossEntropyLoss() expects raw logits of shape $(B, C)$ and integer targets $(B,)$.',
      ],
    },
  },
];
