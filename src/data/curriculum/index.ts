import { ChapterMeta, CourseHeaderMetadata, CourseSyllabusSchema, SlideContent } from './types';
import { CHAPTER_1_SLIDES } from './chapter1';
import { CHAPTER_2_SLIDES } from './chapter2';
import { CHAPTER_3_SLIDES } from './chapter3';
import { CHAPTER_4_SLIDES } from './chapter4';
import { CHAPTER_5_SLIDES } from './chapter5';
import { CHAPTER_6_SLIDES } from './chapter6';
import { CHAPTER_7_SLIDES } from './chapter7';
import { CHAPTER_8_SLIDES } from './chapter8';

export const COURSE_HEADER_METADATA: CourseHeaderMetadata = {
  title: 'CONVOLUTIONAL NEURAL NETWORKS',
  subtitle: 'Mathematical Foundations, Architectures, and Visual Learning',
  lecturer: 'Pakpong Jantapremjit, PhD',
  objectives: [
    {
      number: '01',
      title: 'Tensor & Convolution Geometry',
      description:
        'Formulate digital image tensors, discrete $2\\text{D}$ cross-correlation, zero padding, stride geometry, and $3\\text{D}$ filter banks.',
    },
    {
      number: '02',
      title: 'Representation & Optimization',
      description:
        'Derive nonlinear activations, pooling operators, Softmax cross-entropy, convolutional backpropagation, and adaptive optimizers.',
    },
    {
      number: '03',
      title: 'Architectural Evolution',
      description:
        'Analyze landmark CNN (Convolutional Neural Network) designs from LeNet-$5$, AlexNet, and VGGNet (Visual Geometry Group Network) through Inception bottlenecks, ResNet (Residual Network) shortcuts, and EfficientNet.',
    },
    {
      number: '04',
      title: 'Implementation & Vision Systems',
      description:
        'Translate mathematical derivations into modular NumPy and PyTorch implementations for classification, detection, and segmentation.',
    },
  ],
};

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 1,
    numberLabel: '01',
    title: 'Foundations of Image Processing and CNNs',
    subtitle: 'Digital images, tensor representation, biological inspiration, and CNN overview',
    description:
      'Digital image tensors, MLP scaling limits, biological receptive fields, and overall CNN structure.',
    estimatedMinutes: 44,
  },
  {
    id: 2,
    numberLabel: '02',
    title: 'Mathematical Foundations of Convolution',
    subtitle: '2D discrete convolution, kernels, stride, padding, and multi-channel filters',
    description:
      'Discrete $2\\text{D}$ convolution, kernel filters, stride and padding geometry, and multi-channel maps.',
    estimatedMinutes: 49,
  },
  {
    id: 3,
    numberLabel: '03',
    title: 'CNN Architecture and Feature Extraction',
    subtitle: 'Filter banks, feature hierarchy, ReLU activations, and spatial pooling',
    description:
      'Filter banks, hierarchical features, $\\text{ReLU}$ activations, and spatial max/average pooling.',
    estimatedMinutes: 45,
  },
  {
    id: 4,
    numberLabel: '04',
    title: 'Mathematical Learning and Optimization',
    subtitle: 'Parameter counts, forward pass, Softmax/Cross-Entropy, backprop, and Adam',
    description:
      'Parameter counts, forward propagation, Softmax Cross-Entropy loss, backpropagation, and Adam.',
    estimatedMinutes: 49,
  },
  {
    id: 5,
    numberLabel: '05',
    title: 'Advanced CNN Components',
    subtitle: 'BatchNorm, Dropout, receptive fields, GAP, transfer learning, and augmentation',
    description:
      'Batch Normalization, Dropout, receptive fields, Global Average Pooling, and transfer learning.',
    estimatedMinutes: 46,
  },
  {
    id: 6,
    numberLabel: '06',
    title: 'Classical and Modern CNN Architectures',
    subtitle: 'LeNet-5, AlexNet, VGGNet, GoogLeNet/Inception, ResNet, and EfficientNet',
    description:
      'Landmark CNN designs from LeNet-$5$, AlexNet, and VGG-$16$ to Inception, ResNet, and EfficientNet.',
    estimatedMinutes: 47,
  },
  {
    id: 7,
    numberLabel: '07',
    title: 'CNN Applications in Computer Vision',
    subtitle: 'Classification, object detection, U-Net segmentation, Grad-CAM, and domain uses',
    description:
      'Classification, object detection, U-Net segmentation, Grad-CAM, medical/industrial vision, and ViTs.',
    estimatedMinutes: 46,
  },
  {
    id: 8,
    numberLabel: '08',
    title: 'Practical Implementation and Summary',
    subtitle: 'NumPy & PyTorch CNNs, evaluation metrics, architecture flow, and course equations',
    description:
      'NumPy and PyTorch CNN code, evaluation metrics, full network pipelines, and course summary.',
    estimatedMinutes: 54,
  },
];

export const COURSE_SYLLABUS: CourseSyllabusSchema = {
  header: COURSE_HEADER_METADATA,
  chapters: CHAPTERS,
};

export const ALL_SLIDES: SlideContent[] = [
  ...CHAPTER_1_SLIDES,
  ...CHAPTER_2_SLIDES,
  ...CHAPTER_3_SLIDES,
  ...CHAPTER_4_SLIDES,
  ...CHAPTER_5_SLIDES,
  ...CHAPTER_6_SLIDES,
  ...CHAPTER_7_SLIDES,
  ...CHAPTER_8_SLIDES,
];

export const TOTAL_SLIDES = ALL_SLIDES.length; // 48
export const TOTAL_ESTIMATED_MINUTES = ALL_SLIDES.reduce((sum, s) => sum + s.estimatedMinutes, 0);

export function getSlideById(id: number): SlideContent {
  return ALL_SLIDES.find((s) => s.id === id) ?? ALL_SLIDES[0];
}

export function getChapterSlides(chapterId: number): SlideContent[] {
  return ALL_SLIDES.filter((s) => s.chapterId === chapterId);
}
