export type DiagramId =
  | 'cnn-vs-ann'
  | 'rgb-tensor'
  | 'pixel-matrix'
  | 'mlp-parameter-explosion'
  | 'biological-receptive-field'
  | 'overall-cnn-pipeline'
  | 'convolution-sliding-window'
  | 'kernel-feature-map'
  | 'kernel-comparison'
  | 'stride-padding-comparison'
  | 'output-dimension-geometry'
  | 'multi-channel-convolution'
  | 'conv-layer-filter-bank'
  | 'feature-hierarchy'
  | 'activation-curves'
  | 'relu-feature-map'
  | 'pooling-comparison'
  | 'feature-extraction-flow'
  | 'parameter-comparison'
  | 'forward-propagation-flow'
  | 'softmax-crossentropy'
  | 'backprop-comp-graph'
  | 'gradient-descent-contours'
  | 'training-loop-cycle'
  | 'batch-normalization'
  | 'dropout-regularization'
  | 'receptive-field-expansion'
  | 'global-average-pooling'
  | 'transfer-learning-flow'
  | 'data-augmentation-grid'
  | 'lenet5-architecture'
  | 'alexnet-architecture'
  | 'vgg16-architecture'
  | 'inception-module'
  | 'resnet-residual-block'
  | 'efficientnet-scaling'
  | 'classification-pipeline'
  | 'object-detection-heads'
  | 'unet-architecture'
  | 'grad-cam-pipeline'
  | 'medical-industrial-cv'
  | 'cnn-vs-vit'
  | 'pytorch-tensor-layout'
  | 'pytorch-cnn-module'
  | 'evaluation-confusion-matrix'
  | 'interactive-cnn-demo-flow'
  | 'complete-cnn-explorer-flow'
  | 'final-synthesis-map';

export type InteractiveLabId =
  | 'convolution-simulator'
  | 'feature-map-explorer'
  | 'medical-industrial-lab'
  | 'feature-hierarchy-lab'
  | 'architecture-explorer'
  | 'pooling-simulator'
  | 'activation-explorer'
  | 'relu-sparsity-lab'
  | 'feature-pipeline-lab'
  | 'forward-prop-lab'
  | 'receptive-field-explorer'
  | 'training-optimization-lab'
  | 'cnn-inference-demo';

export interface EquationSymbol {
  symbol: string;
  meaning: string;
}

export interface EquationSpec {
  title: string;
  latex: string;
  symbols: EquationSymbol[];
  interpretation: string;
  numericalExample: string;
  architecturalLink: string;
}

export interface CodeListingPanel {
  framework: 'NumPy' | 'PyTorch' | 'Python';
  title: string;
  inputShape: string;
  outputShape: string;
  code: string;
}

export interface CodeExampleSpec {
  title: string;
  language: 'python';
  primaryFramework?: 'NumPy' | 'PyTorch' | 'Python';
  inputShape: string;
  outputShape: string;
  code: string;
  secondaryListing?: CodeListingPanel;
  explanation: string[];
}

export interface KnowledgeCheckSpec {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SummaryEquationCard {
  numberLabel: string;
  title: string;
  latex: string;
}

export interface SummaryGridSpec {
  leftParagraph: string;
  rightParagraph: string;
  cards: SummaryEquationCard[]; // 6 numbered equation cards: 1..3 left, 4..6 right
}

export interface SlideContent {
  id: number; // 1 to 48
  chapterId: number; // 1 to 8
  title: string;
  subtitle?: string;
  objective: string;
  estimatedMinutes: number;
  concepts: {
    heading: string;
    body: string;
  }[];
  keyTakeaway: string;
  equation?: EquationSpec;
  diagramId: DiagramId;
  diagramCaption: string;
  interactiveLab?: InteractiveLabId;
  combineLabAndDiagram?: boolean;
  hideDiagram?: boolean;
  codeExample?: CodeExampleSpec;
  technicalNotes?: {
    title: string;
    points: string[];
  };
  hideUpperCard?: boolean;
  summaryGrid?: SummaryGridSpec;
  knowledgeCheck?: KnowledgeCheckSpec;
}

export interface ChapterMeta {
  id: number;
  numberLabel: string; // '01' .. '08'
  title: string;
  subtitle: string;
  description: string;
  estimatedMinutes: number;
}

export interface CourseObjective {
  number: string;
  title: string;
  description: string;
}

export interface CourseHeaderMetadata {
  title: string;
  subtitle: string;
  lecturer: string;
  objectives: [CourseObjective, CourseObjective, CourseObjective, CourseObjective];
}

export interface CourseSyllabusSchema {
  header: CourseHeaderMetadata;
  chapters: ChapterMeta[];
}
