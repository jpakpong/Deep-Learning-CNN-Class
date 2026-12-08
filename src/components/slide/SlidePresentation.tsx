import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  Code2,
  FlaskConical,
  Grid2X2,
  HelpCircle,
  LayoutGrid,
  Maximize2,
  Minimize2,
  PanelLeft,
} from 'lucide-react';
import {
  ALL_SLIDES,
  CHAPTERS,
  TOTAL_SLIDES,
  getSlideById,
} from '../../data/curriculum';
import {
  LessonExplanationsSlot,
  LessonModuleStage,
  LessonModuleTab,
  LessonUnitHeader,
  LessonUpperCardSlot,
} from './LessonUnitSlots';
import { DIAGRAM_COLOR_LEGENDS } from '../diagrams/diagramLegends';
import { MathBlock, RichMathText } from '../math/MathFormula';

export type AspectFormat = '16:9' | '4:3';

interface SlidePresentationProps {
  currentSlideId: number;
  visitedSlides: number[];
  aspectFormat: AspectFormat;
  quizAnswers: Record<number, number>;
  onSelectSlide: (id: number) => void;
  onOpenDashboard: () => void;
  onChangeAspectFormat: (fmt: AspectFormat) => void;
  onAnswerQuiz: (slideId: number, optionIndex: number) => void;
}

export const SlidePresentation: React.FC<SlidePresentationProps> = ({
  currentSlideId,
  visitedSlides,
  aspectFormat,
  quizAnswers,
  onSelectSlide,
  onOpenDashboard,
  onChangeAspectFormat,
  onAnswerQuiz,
}) => {
  const slide = getSlideById(currentSlideId);

  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [expandedChapters, setExpandedChapters] = useState<number[]>([slide.chapterId]);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<LessonModuleTab>(
    slide.interactiveLab ? 'lab' : 'diagram'
  );

  const stageRef = useRef<HTMLDivElement | null>(null);
  const visitedSet = useMemo(() => new Set(visitedSlides), [visitedSlides]);

  useEffect(() => {
    setActiveTab(slide.interactiveLab ? 'lab' : 'diagram');
    setExpandedChapters((prev) =>
      prev.includes(slide.chapterId) ? prev : [...prev, slide.chapterId]
    );
  }, [slide.id, slide.chapterId, slide.interactiveLab]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        if (currentSlideId < TOTAL_SLIDES) onSelectSlide(currentSlideId + 1);
      } else if (e.key === 'ArrowLeft') {
        if (currentSlideId > 1) onSelectSlide(currentSlideId - 1);
      } else if (e.key === 'Escape' && isFullscreen && !document.fullscreenElement) {
        setIsFullscreen(false);
        setSidebarOpen(true);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [currentSlideId, isFullscreen, onSelectSlide]);

  useEffect(() => {
    const onFsChange = () => {
      const active = Boolean(document.fullscreenElement);
      setIsFullscreen(active);
      setSidebarOpen(!active);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    if (!isFullscreen) {
      setSidebarOpen(false);
      try {
        if (stageRef.current?.requestFullscreen) {
          await stageRef.current.requestFullscreen();
          setIsFullscreen(true);
          return;
        }
      } catch {
        // Fallback to full-viewport mode when native Fullscreen API is restricted
      }
      setIsFullscreen(true);
    } else {
      try {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
        }
      } catch {
        // Ignore exit error and restore windowed layout
      }
      setIsFullscreen(false);
      setSidebarOpen(true);
    }
  };

  const toggleChapterGroup = (chId: number) => {
    setExpandedChapters((prev) =>
      prev.includes(chId) ? prev.filter((id) => id !== chId) : [...prev, chId]
    );
  };

  const availableTabs = useMemo(() => {
    if (slide.combineLabAndDiagram && slide.interactiveLab) {
      const tabs: { id: LessonModuleTab; label: string; icon: React.ReactNode }[] = [
        {
          id: 'lab',
          label:
            slide.interactiveLab === 'architecture-explorer'
              ? 'CNN Architecture & Interactive Simulation'
              : slide.interactiveLab === 'feature-pipeline-lab'
              ? 'Feature Extraction Pipeline & Simulation'
              : slide.interactiveLab === 'forward-prop-lab'
              ? 'Forward Propagation & Activation Cache'
              : slide.interactiveLab === 'receptive-field-explorer'
              ? 'Receptive Field Expansion Diagram & Simulator'
              : 'Interactive Simulation & Diagram',
          icon: <FlaskConical className="h-3.5 w-3.5" />,
        },
      ];
      if (slide.codeExample) {
        tabs.push({
          id: 'code',
          label: slide.codeExample.secondaryListing ? 'NumPy / PyTorch' : 'PyTorch Code',
          icon: <Code2 className="h-3.5 w-3.5" />,
        });
      }
      if (slide.knowledgeCheck) {
        tabs.push({
          id: 'quiz',
          label: 'Concept Check',
          icon: <HelpCircle className="h-3.5 w-3.5" />,
        });
      }
      return tabs;
    }

    const tabs: { id: LessonModuleTab; label: string; icon: React.ReactNode }[] = [];
    if (!slide.hideDiagram || !slide.interactiveLab) {
      tabs.push({
        id: 'diagram',
        label: 'Architectural Diagram',
        icon: <Grid2X2 className="h-3.5 w-3.5" />,
      });
    }
    if (slide.interactiveLab) {
      tabs.unshift({
        id: 'lab',
        label:
          slide.interactiveLab === 'medical-industrial-lab'
            ? 'CNN Medical & Industrial Image Explorer'
            : slide.interactiveLab === 'cnn-inference-demo'
            ? 'End-to-End CNN Inference Demo'
            : 'Interactive Simulator',
        icon: <FlaskConical className="h-3.5 w-3.5" />,
      });
    }
    if (slide.codeExample) {
      tabs.push({
        id: 'code',
        label: slide.codeExample.secondaryListing ? 'NumPy / PyTorch' : 'PyTorch Code',
        icon: <Code2 className="h-3.5 w-3.5" />,
      });
    }
    if (slide.knowledgeCheck) {
      tabs.push({
        id: 'quiz',
        label: 'Concept Check',
        icon: <HelpCircle className="h-3.5 w-3.5" />,
      });
    }
    return tabs;
  }, [slide]);

  const diagramLegend = useMemo(
    () =>
      activeTab === 'diagram' || (slide.combineLabAndDiagram && activeTab === 'lab')
        ? DIAGRAM_COLOR_LEGENDS[slide.diagramId]
        : [],
    [activeTab, slide.combineLabAndDiagram, slide.diagramId]
  );

  const slideAspectClasses =
    aspectFormat === '16:9'
      ? 'max-w-[1440px] lg:aspect-[16/9]'
      : 'max-w-[1060px] lg:aspect-[4/3]';

  return (
    <div
      ref={stageRef}
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 flex h-screen w-screen overflow-hidden bg-slate-100 text-slate-900'
          : 'flex h-screen w-full overflow-hidden bg-slate-100 text-slate-900'
      }
    >
      {/* Left Collapsible Sidebar: Curriculum Contents */}
      {sidebarOpen && (
        <aside className="w-64 lg:w-[264px] shrink-0 border-r border-slate-200 bg-white flex flex-col h-full">
          <div className="border-b border-slate-200 px-4 py-3">
            <div className="text-xs font-bold text-slate-900">Curriculum Contents</div>
            <div className="mt-0.5 text-[11px] text-slate-500 tabular-nums">
              {visitedSet.size} of {TOTAL_SLIDES} pages completed
            </div>
          </div>

          <nav
            className="flex-1 overflow-y-auto px-2.5 py-2.5 space-y-1 thin-scroll"
            aria-label="Curriculum Contents"
          >
            {CHAPTERS.map((ch) => {
              const chSlides = ALL_SLIDES.filter((s) => s.chapterId === ch.id);
              const chCompleted = chSlides.filter((s) => visitedSet.has(s.id)).length;
              const isExpanded = expandedChapters.includes(ch.id);

              return (
                <div key={ch.id} className="rounded-md">
                  <button
                    type="button"
                    onClick={() => toggleChapterGroup(ch.id)}
                    className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-2 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="text-[11.5px] font-semibold text-slate-800 truncate">
                      {ch.numberLabel}. {ch.title}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="font-mono text-[10.5px] text-slate-400 tabular-nums">
                        {chCompleted}/{chSlides.length}
                      </span>
                      {isExpanded ? (
                        <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                      )}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="mt-0.5 space-y-0.5 pb-1">
                      {chSlides.map((s) => {
                        const active = s.id === slide.id;
                        const visited = visitedSet.has(s.id);
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => onSelectSlide(s.id)}
                            className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[11.5px] transition-colors cursor-pointer ${
                              active
                                ? 'bg-blue-50 text-blue-700 font-medium'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                            }`}
                          >
                            {active ? (
                              <span className="h-3 w-3 rounded-full border-2 border-blue-600 bg-white shrink-0" />
                            ) : visited ? (
                              <CheckCircle2 className="h-3 w-3 text-teal-600 shrink-0" />
                            ) : (
                              <Circle className="h-3 w-3 text-slate-300 shrink-0" />
                            )}
                            <span className="truncate">
                              {s.id}. {s.title}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </aside>
      )}

      {/* Right Workspace: Slide Card + Bottom Control Bar */}
      <div className="flex flex-1 flex-col min-w-0 h-full">
        <main
          className={
            isFullscreen
              ? 'flex-1 flex items-center justify-center p-2.5 lg:p-3.5 overflow-hidden min-h-0'
              : 'flex-1 flex items-center justify-center p-3 lg:p-5 overflow-y-auto lg:overflow-hidden min-h-0'
          }
        >
          <section
            aria-label={`Page ${slide.id}: ${slide.title}`}
            className={
              isFullscreen
                ? 'w-full h-full rounded-xl border border-slate-200 bg-white shadow-xs flex flex-col px-7 lg:px-10 py-5 lg:py-6 gap-4 overflow-hidden transition-all duration-200'
                : `w-full ${slideAspectClasses} lg:max-h-[calc(100vh-80px)] rounded-xl border border-slate-200 bg-white shadow-xs flex flex-col px-6 lg:px-7 py-4 lg:py-5 gap-3.5 overflow-hidden transition-all duration-200`
            }
          >
            {/* Top Header Row: Title Left + Teal Subtitle Right */}
            <LessonUnitHeader slide={slide} />

            {slide.summaryGrid ? (
              <div className="flex-1 min-h-0 flex flex-col gap-2.5 overflow-y-auto thin-scroll">
                {/* Two-Column Brief Summary Paragraphs with Left Accent Rule */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-7 gap-y-2 shrink-0">
                  <p className="border-l-2 border-indigo-200 pl-3.5 text-[17px] lg:text-[20px] leading-[1.32] text-slate-700">
                    <RichMathText text={slide.summaryGrid.leftParagraph} />
                  </p>
                  <p className="border-l-2 border-indigo-200 pl-3.5 text-[17px] lg:text-[20px] leading-[1.32] text-slate-700">
                    <RichMathText text={slide.summaryGrid.rightParagraph} />
                  </p>
                </div>

                {/* Six Numbered Equation Cards (1..3 Left Column, 4..6 Right Column) */}
                <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-2 min-h-0">
                    {slide.summaryGrid.cards.slice(0, 3).map((card) => (
                      <div
                        key={card.numberLabel}
                        className="flex-1 min-h-[104px] flex flex-col justify-between rounded-xl border border-slate-200 bg-white px-4 py-2 overflow-hidden"
                      >
                        <div className="text-[13.5px] lg:text-[15.5px] font-medium text-slate-600 shrink-0 truncate">
                          {card.numberLabel} &middot; {card.title}
                        </div>
                        <div className="w-full flex-1 flex items-center justify-center min-h-0 overflow-hidden">
                          <MathBlock
                            latex={card.latex}
                            className="w-full !overflow-x-hidden py-0 text-center [&_.katex-display]:my-0.5 [&_.katex]:text-[clamp(11.5px,1.06vw,16px)]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col gap-2 min-h-0">
                    {slide.summaryGrid.cards.slice(3, 6).map((card) => (
                      <div
                        key={card.numberLabel}
                        className="flex-1 min-h-[104px] flex flex-col justify-between rounded-xl border border-slate-200 bg-white px-4 py-2 overflow-hidden"
                      >
                        <div className="text-[13.5px] lg:text-[15.5px] font-medium text-slate-600 shrink-0 truncate">
                          {card.numberLabel} &middot; {card.title}
                        </div>
                        <div className="w-full flex-1 flex items-center justify-center min-h-0 overflow-hidden">
                          <MathBlock
                            latex={card.latex}
                            className="w-full !overflow-x-hidden py-0 text-center [&_.katex-display]:my-0.5 [&_.katex]:text-[clamp(11.5px,1.06vw,16px)]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* Upper Band: Main Text Contents (+ Equation / Principle Card when present) */}
                {slide.hideUpperCard ? (
                  <div
                    className={`shrink-0 lg:overflow-y-auto pr-0.5 thin-scroll ${
                      slide.concepts.length === 3 ? 'lg:max-h-[34%]' : 'lg:max-h-[52%]'
                    }`}
                  >
                    <LessonExplanationsSlot
                      concepts={slide.concepts}
                      columns={slide.concepts.length === 3 ? 3 : 2}
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch shrink-0 lg:max-h-[52%] lg:overflow-y-auto pr-0.5 thin-scroll">
                    <div className="lg:col-span-6 flex flex-col min-w-0">
                      <div className="my-auto">
                        <LessonExplanationsSlot concepts={slide.concepts} />
                      </div>
                    </div>
                    <div className="lg:col-span-6 min-w-0">
                      <LessonUpperCardSlot slide={slide} />
                    </div>
                  </div>
                )}

                {/* Lower Full-Width Box: Diagram / Interactive Simulator / Code / Concept Check */}
                <div className="flex-1 min-h-[260px] lg:min-h-0 rounded-xl border border-slate-200 bg-white flex flex-col overflow-hidden">
                  {/* Sub-header Bar inside Lower Box */}
                  <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-3.5 py-1.5 bg-slate-50/40 shrink-0">
                    <div className="flex items-center gap-1">
                      {availableTabs.length === 1 ? (
                        <span className="text-[11px] font-medium text-slate-600 px-1">
                          {availableTabs[0].id === 'lab'
                            ? availableTabs[0].label
                            : 'Architectural & Signal Flow Diagram'}
                        </span>
                      ) : (
                        availableTabs.map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                              activeTab === tab.id
                                ? 'bg-white text-blue-700 border border-slate-200 shadow-2xs'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            {tab.icon}
                            {tab.label}
                          </button>
                        ))
                      )}
                    </div>

                    {/* Diagram-Specific Color Key Legend (shown only when viewing a diagram that uses color encoding) */}
                    {diagramLegend.length > 0 && (
                      <div className="hidden sm:flex items-center gap-3.5 text-[10.5px] text-slate-600 shrink-0">
                        {diagramLegend.map((item) => (
                          <span key={item.label} className="inline-flex items-center gap-1.5">
                            <span className={`h-2 w-2 rounded-xs ${item.dotClass}`} />
                            {item.label}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <LessonModuleStage
                    slide={slide}
                    activeTab={activeTab}
                    selectedQuizOption={quizAnswers[slide.id]}
                    onSelectQuizOption={(idx) => onAnswerQuiz(slide.id, idx)}
                  />
                </div>
              </>
            )}
          </section>
        </main>

        {/* Bottom Control Bar (always visible in both windowed and fullscreen modes) */}
        <footer className="flex items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-2 shrink-0">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              <PanelLeft className="h-3.5 w-3.5 text-slate-500" />
              <span>{sidebarOpen ? 'Hide Contents' : 'Show Contents'}</span>
            </button>
            <span className="text-xs text-slate-500 tabular-nums">
              Page {slide.id} / {TOTAL_SLIDES}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenDashboard}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-slate-500" />
              <span>Course Dashboard</span>
            </button>

            <div
              className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 p-0.5"
              role="group"
              aria-label="Presentation frame format"
            >
              <button
                type="button"
                onClick={() => onChangeAspectFormat('16:9')}
                className={`rounded px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                  aspectFormat === '16:9'
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                16:9
              </button>
              <button
                type="button"
                onClick={() => onChangeAspectFormat('4:3')}
                className={`rounded px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                  aspectFormat === '4:3'
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                4:3
              </button>
            </div>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5 text-slate-500" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5 text-slate-500" />
              )}
              <span className="hidden sm:inline">{isFullscreen ? 'Exit' : 'Fullscreen'}</span>
            </button>

            <button
              type="button"
              disabled={currentSlideId <= 1}
              onClick={() => onSelectSlide(currentSlideId - 1)}
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Prev</span>
            </button>

            <button
              type="button"
              disabled={currentSlideId >= TOTAL_SLIDES}
              onClick={() => onSelectSlide(currentSlideId + 1)}
              className="inline-flex items-center gap-1 rounded-md bg-blue-600 px-3 py-1 text-xs font-medium text-white hover:bg-blue-700 disabled:opacity-40 disabled:pointer-events-none cursor-pointer whitespace-nowrap"
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};
