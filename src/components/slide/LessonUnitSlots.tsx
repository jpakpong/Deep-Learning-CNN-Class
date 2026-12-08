import React from 'react';
import { Calculator } from 'lucide-react';
import { InteractiveLabId, SlideContent } from '../../data/curriculum/types';
import { SLIDE_SUBTITLES } from '../../data/curriculum/subtitles';
import { MathBlock, MathInline, RichMathText } from '../math/MathFormula';
import { CnnDiagram } from '../diagrams/CnnDiagrams';
import { CodeBlockViewer } from '../code/CodeBlockViewer';
import { KnowledgeCheckCard } from './KnowledgeCheckCard';
import { ConvolutionSimulator } from '../labs/ConvolutionSimulator';
import { FeatureMapExplorer } from '../labs/FeatureMapExplorer';
import { FeatureHierarchyLab } from '../labs/FeatureHierarchyLab';
import { ArchitectureExplorer } from '../labs/ArchitectureExplorer';
import { PoolingSimulator } from '../labs/PoolingSimulator';
import { ActivationExplorer } from '../labs/ActivationExplorer';
import { ReLUSparsityLab } from '../labs/ReLUSparsityLab';
import { FeaturePipelineLab } from '../labs/FeaturePipelineLab';
import { ForwardPropLab } from '../labs/ForwardPropLab';
import { ReceptiveFieldExplorer } from '../labs/ReceptiveFieldExplorer';
import { TrainingOptimizationLab } from '../labs/TrainingOptimizationLab';
import { CnnInferenceDemoLab } from '../labs/CnnInferenceDemoLab';

export type LessonModuleTab = 'lab' | 'diagram' | 'code' | 'quiz' | 'notes';

export function renderInteractiveSimulator(labId: InteractiveLabId) {
  switch (labId) {
    case 'convolution-simulator':
      return <ConvolutionSimulator />;
    case 'feature-map-explorer':
      return <FeatureMapExplorer />;
    case 'medical-industrial-lab':
      return <FeatureMapExplorer defaultSampleId="xray" hideKernelGrid layout="row" />;
    case 'feature-hierarchy-lab':
      return <FeatureHierarchyLab />;
    case 'architecture-explorer':
      return <ArchitectureExplorer />;
    case 'pooling-simulator':
      return <PoolingSimulator />;
    case 'activation-explorer':
      return <ActivationExplorer />;
    case 'relu-sparsity-lab':
      return <ReLUSparsityLab />;
    case 'feature-pipeline-lab':
      return <FeaturePipelineLab />;
    case 'forward-prop-lab':
      return <ForwardPropLab />;
    case 'receptive-field-explorer':
      return <ReceptiveFieldExplorer />;
    case 'training-optimization-lab':
      return <TrainingOptimizationLab />;
    case 'cnn-inference-demo':
      return <CnnInferenceDemoLab />;
  }
}

interface LessonUnitHeaderProps {
  slide: SlideContent;
}

/**
 * Standardized Header Row: Large Title on Left + Concise Teal Subtitle on Right
 */
export const LessonUnitHeader: React.FC<LessonUnitHeaderProps> = ({ slide }) => {
  const subtitleText = SLIDE_SUBTITLES[slide.id] ?? slide.subtitle ?? slide.objective;
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-2.5 shrink-0">
      <h1 className="text-xl lg:text-[28px] font-bold tracking-tight text-slate-950 leading-tight truncate">
        <RichMathText text={slide.title} />
      </h1>
      <span className="hidden sm:inline-block text-sm lg:text-[16px] font-medium text-teal-700 text-right shrink-0 max-w-[44%] truncate">
        <RichMathText text={subtitleText} />
      </span>
    </div>
  );
};

interface LessonExplanationsSlotProps {
  concepts: SlideContent['concepts'];
  columns?: 1 | 2 | 3;
}

/**
 * Standardized Upper-Left Explanatory Paragraphs (or 2/3-column main text when upper card is omitted)
 */
export const LessonExplanationsSlot: React.FC<LessonExplanationsSlotProps> = ({
  concepts,
  columns = 1,
}) => {
  return (
    <div
      className={
        columns === 3
          ? 'grid grid-cols-1 lg:grid-cols-3 gap-x-6 gap-y-2 text-[15.5px] lg:text-[17px] leading-[1.36] text-slate-700'
          : columns === 2
          ? 'grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-3 text-[18px] lg:text-[20px] leading-[1.4] text-slate-700'
          : 'space-y-2.5 text-[18px] lg:text-[20px] leading-[1.4] text-slate-700'
      }
    >
      {concepts.map((c, idx) => (
        <p key={idx}>
          <strong className="font-semibold text-slate-900">
            <RichMathText text={c.heading} />:
          </strong>{' '}
          <RichMathText text={c.body} />
        </p>
      ))}
    </div>
  );
};

interface LessonUpperCardSlotProps {
  slide: SlideContent;
}

/**
 * Standardized Upper-Right Card: Formatted LaTeX Equation + Symbols & Worked Example,
 * or Core Architectural Principle / Technical Summary when a slide has no equation.
 */
export const LessonUpperCardSlot: React.FC<LessonUpperCardSlotProps> = ({ slide }) => {
  if (slide.equation) {
    const eq = slide.equation;
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50/40 px-4 py-3 flex flex-col justify-between gap-2 h-full">
        <div className="text-[13.5px] font-semibold text-slate-700">
          <RichMathText text={eq.title} />
        </div>

        <div
          className={`rounded-lg border border-slate-200/80 bg-white px-3 py-1.5 text-center ${
            slide.id === 15 ? 'text-[20px]' : 'text-[17px] lg:text-[19px]'
          }`}
        >
          <MathBlock latex={eq.latex} />
        </div>

        <div className="space-y-1 text-[14px] lg:text-[15.5px] text-slate-700">
          {eq.symbols.map((sym, idx) => (
            <div key={idx} className="flex items-baseline gap-2 leading-snug">
              <span className="font-medium text-teal-800 shrink-0">
                <MathInline latex={sym.symbol} />
              </span>
              <span className="text-slate-600">
                <RichMathText text={sym.meaning} />
              </span>
            </div>
          ))}
        </div>

        {eq.numericalExample && (
          <div className="flex items-start gap-2 rounded-md border border-slate-200/80 bg-white px-3 py-1.5 text-[14px] lg:text-[15px] leading-snug text-slate-700">
            <Calculator className="h-4 w-4 text-teal-700 mt-0.5 shrink-0" />
            <div className="min-w-0">
              <span className="font-semibold text-slate-900">Example: </span>
              <RichMathText text={eq.numericalExample} />
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/40 px-4 py-3 flex flex-col justify-between gap-2 h-full">
      <div className="text-[13.5px] font-semibold text-slate-700">
        {slide.technicalNotes ? (
          <RichMathText text={slide.technicalNotes.title} />
        ) : (
          'Core Architectural Principle'
        )}
      </div>

      <div className="rounded-lg border border-slate-200/80 bg-white px-3.5 py-2.5 text-[16px] lg:text-[18px] leading-relaxed text-slate-800">
        <RichMathText text={slide.keyTakeaway} />
      </div>

      {slide.technicalNotes ? (
        <ul className="space-y-1 text-[14px] lg:text-[15px] leading-snug text-slate-600">
          {slide.technicalNotes.points.map((pt, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="font-mono text-xs font-semibold text-teal-700 mt-0.5 shrink-0">
                0{i + 1}.
              </span>
              <span>
                <RichMathText text={pt} />
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="text-[14px] lg:text-[15.5px] leading-snug text-slate-600">
          <span className="font-semibold text-slate-800">Objective: </span>
          <RichMathText text={slide.objective} />
        </div>
      )}
    </div>
  );
};

interface LessonModuleStageProps {
  slide: SlideContent;
  activeTab: LessonModuleTab;
  selectedQuizOption: number | undefined;
  onSelectQuizOption: (idx: number) => void;
}

/**
 * Full-Width Lower Stage: Diagram / Simulator / Code / Concept Check
 */
export const LessonModuleStage: React.FC<LessonModuleStageProps> = ({
  slide,
  activeTab,
  selectedQuizOption,
  onSelectQuizOption,
}) => {
  return (
    <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
      {activeTab === 'lab' && slide.interactiveLab && (
        <div className="flex-1 min-h-0 overflow-auto p-1.5 thin-scroll">
          {renderInteractiveSimulator(slide.interactiveLab)}
        </div>
      )}
      {activeTab === 'diagram' && (
        <CnnDiagram id={slide.diagramId} caption={slide.diagramCaption} />
      )}
      {activeTab === 'code' && slide.codeExample && (
        <div className="flex-1 min-h-0 p-2">
          <CodeBlockViewer spec={slide.codeExample} />
        </div>
      )}
      {activeTab === 'quiz' && slide.knowledgeCheck && (
        <div className="flex-1 min-h-0 p-2 overflow-auto">
          <KnowledgeCheckCard
            quiz={slide.knowledgeCheck}
            selectedOption={selectedQuizOption}
            onSelect={onSelectQuizOption}
          />
        </div>
      )}
      {activeTab === 'notes' && slide.technicalNotes && (
        <div className="flex flex-col h-full bg-slate-50/40 p-5 gap-3 overflow-y-auto thin-scroll">
          <h3 className="text-[20px] font-semibold text-slate-900">
            <RichMathText text={slide.technicalNotes.title} />
          </h3>
          <ul className="space-y-2.5 text-[18px] lg:text-[20px] text-slate-700 leading-relaxed">
            {slide.technicalNotes.points.map((pt, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="font-mono text-sm font-semibold text-teal-700 mt-1 tabular-nums">
                  0{i + 1}.
                </span>
                <span>
                  <RichMathText text={pt} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
