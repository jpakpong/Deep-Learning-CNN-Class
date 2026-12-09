import React from 'react';
import { Calculator } from 'lucide-react';
import {
  ALL_SLIDES,
  COURSE_SYLLABUS,
  getChapterSlides,
} from '../../data/curriculum';
import { SLIDE_SUBTITLES } from '../../data/curriculum/subtitles';
import { SlideContent } from '../../data/curriculum/types';
import { CnnDiagram } from '../diagrams/CnnDiagrams';
import { DIAGRAM_COLOR_LEGENDS } from '../diagrams/diagramLegends';
import { MathBlock, MathInline, RichMathText } from '../math/MathFormula';

/**
 * Dedicated 49-Page 16:9 Vector Print Deck (16in × 9in per page = 1536px × 864px at 96dpi).
 * Page 1: Course Dashboard Cover Slide
 * Pages 2–49: Lesson Slides 1–48 with KaTeX math and vector SVG diagrams
 */
export const PrintDeck49: React.FC = () => {
  const { header, chapters } = COURSE_SYLLABUS;

  return (
    <div className="bg-white text-slate-900">
      {/* ==================== PAGE 1 / 49: COURSE DASHBOARD COVER ==================== */}
      <section className="print-deck-page flex flex-col bg-slate-50">
        {/* Top White Hero Header */}
        <header className="w-full bg-white border-b border-slate-200 px-12 py-7 shrink-0">
          <div className="grid grid-cols-12 gap-8 items-stretch">
            <div className="col-span-7 flex flex-col justify-between items-start gap-4">
              <div className="space-y-1.5">
                <h1 className="text-[36px] font-bold tracking-tight text-slate-950 leading-[1.14]">
                  Convolutional Neural Networks
                </h1>
                <p className="text-[18px] text-slate-600 font-normal">
                  {header.lecturer}
                </p>
              </div>
              <div className="text-[14px] font-medium text-teal-700">
                8 Chapters &middot; 48 Lessons &middot; {header.subtitle}
              </div>
            </div>

            <div className="col-span-5">
              <div className="rounded-xl border border-slate-200 bg-slate-50/60 px-5 py-4 h-full">
                <h2 className="text-[14px] font-semibold text-slate-900 mb-2">
                  Learning Objectives
                </h2>
                <ol className="space-y-1.5">
                  {header.objectives.map((obj) => (
                    <li
                      key={obj.number}
                      className="flex items-start gap-2.5 text-[13px] leading-snug text-slate-600"
                    >
                      <span className="font-mono text-[12px] font-semibold text-blue-600 mt-0.5 shrink-0 tabular-nums">
                        {obj.number}.
                      </span>
                      <span>
                        <RichMathText text={obj.description} />
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </header>

        {/* Bottom 4×2 Uniform Chapter Syllabus Grid */}
        <main className="flex-1 flex flex-col justify-center px-12 py-7 min-h-0">
          <div className="grid grid-cols-4 grid-rows-2 gap-5 flex-1 min-h-0">
            {chapters.map((chapter) => {
              const topics = getChapterSlides(chapter.id);
              const firstId = topics[0]?.id ?? 1;
              const lastId = topics[topics.length - 1]?.id ?? firstId;

              return (
                <div
                  key={chapter.id}
                  className="rounded-xl border border-slate-200 bg-white px-5 pt-5 pb-4 flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="font-mono text-[11.5px] font-semibold tracking-wider text-blue-600 uppercase">
                      CHAPTER {chapter.numberLabel}
                    </div>
                    <h3 className="mt-1.5 text-[17.5px] font-bold text-slate-950 leading-snug">
                      {chapter.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] text-slate-600 leading-relaxed">
                      <RichMathText text={chapter.description} />
                    </p>
                  </div>
                  <div className="mt-3 text-[13px] font-medium text-slate-500 tabular-nums">
                    Slides {firstId}&ndash;{lastId}
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </section>

      {/* ==================== PAGES 2–49 / 49: LESSON SLIDES 1–48 ==================== */}
      {ALL_SLIDES.map((slide) => (
        <PrintSlidePage key={slide.id} slide={slide} />
      ))}
    </div>
  );
};

interface PrintSlidePageProps {
  slide: SlideContent;
}

const PrintSlidePage: React.FC<PrintSlidePageProps> = ({ slide }) => {
  const subtitleText = SLIDE_SUBTITLES[slide.id] ?? slide.subtitle ?? slide.objective;
  const diagramLegend = DIAGRAM_COLOR_LEGENDS[slide.diagramId] ?? [];

  return (
    <section className="print-deck-page flex flex-col bg-white px-11 py-6 gap-4">
      {/* Header Row */}
      <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-2.5 shrink-0">
        <h1 className="text-[29px] font-bold tracking-tight text-slate-950 leading-tight truncate">
          <RichMathText text={slide.title} />
        </h1>
        <div className="flex items-baseline gap-4 shrink-0 max-w-[48%]">
          <span className="text-[16px] font-medium text-teal-700 text-right truncate">
            <RichMathText text={subtitleText} />
          </span>
          <span className="font-mono text-[12px] text-slate-400 tabular-nums shrink-0">
            {slide.id} / 48
          </span>
        </div>
      </div>

      {/* Body Layout: Summary Grid (Slide 48) OR Standard Upper Band + Lower Vector Diagram */}
      {slide.summaryGrid ? (
        <div className="flex-1 min-h-0 flex flex-col gap-3">
          {/* Two-Column Brief Summary Paragraphs */}
          <div className="grid grid-cols-2 gap-x-8 shrink-0">
            <p className="border-l-2 border-indigo-200 pl-4 text-[19.5px] leading-[1.32] text-slate-700">
              <RichMathText text={slide.summaryGrid.leftParagraph} />
            </p>
            <p className="border-l-2 border-indigo-200 pl-4 text-[19.5px] leading-[1.32] text-slate-700">
              <RichMathText text={slide.summaryGrid.rightParagraph} />
            </p>
          </div>

          {/* Six Numbered Equation Cards */}
          <div className="flex-1 min-h-0 grid grid-cols-2 gap-3.5">
            <div className="flex flex-col gap-2.5 min-h-0">
              {slide.summaryGrid.cards.slice(0, 3).map((card) => (
                <div
                  key={card.numberLabel}
                  className="flex-1 min-h-0 flex flex-col justify-between rounded-xl border border-slate-200 bg-white px-5 py-2.5 overflow-hidden"
                >
                  <div className="text-[15.5px] font-medium text-slate-600 shrink-0 truncate">
                    {card.numberLabel} &middot; {card.title}
                  </div>
                  <div className="w-full flex-1 flex items-center justify-center min-h-0 overflow-hidden">
                    <MathBlock
                      latex={card.latex}
                      className="w-full !overflow-x-hidden py-0 text-center [&_.katex-display]:my-0.5 [&_.katex]:text-[16px]"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2.5 min-h-0">
              {slide.summaryGrid.cards.slice(3, 6).map((card) => (
                <div
                  key={card.numberLabel}
                  className="flex-1 min-h-0 flex flex-col justify-between rounded-xl border border-slate-200 bg-white px-5 py-2.5 overflow-hidden"
                >
                  <div className="text-[15.5px] font-medium text-slate-600 shrink-0 truncate">
                    {card.numberLabel} &middot; {card.title}
                  </div>
                  <div className="w-full flex-1 flex items-center justify-center min-h-0 overflow-hidden">
                    <MathBlock
                      latex={card.latex}
                      className="w-full !overflow-x-hidden py-0 text-center [&_.katex-display]:my-0.5 [&_.katex]:text-[16px]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Upper Band */}
          {slide.hideUpperCard ? (
            <div
              className={`shrink-0 ${
                slide.concepts.length === 3 ? 'max-h-[34%]' : 'max-h-[48%]'
              }`}
            >
              <div
                className={
                  slide.concepts.length === 3
                    ? 'grid grid-cols-3 gap-x-7 gap-y-2 text-[17px] leading-[1.36] text-slate-700'
                    : 'grid grid-cols-2 gap-x-8 gap-y-3 text-[19.5px] leading-[1.38] text-slate-700'
                }
              >
                {slide.concepts.map((c, idx) => (
                  <p key={idx}>
                    <strong className="font-semibold text-slate-900">
                      <RichMathText text={c.heading} />:
                    </strong>{' '}
                    <RichMathText text={c.body} />
                  </p>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-12 gap-6 items-stretch shrink-0 max-h-[50%]">
              <div className="col-span-6 flex flex-col min-w-0 justify-center">
                <div className="space-y-2.5 text-[19px] leading-[1.38] text-slate-700">
                  {slide.concepts.map((c, idx) => (
                    <p key={idx}>
                      <strong className="font-semibold text-slate-900">
                        <RichMathText text={c.heading} />:
                      </strong>{' '}
                      <RichMathText text={c.body} />
                    </p>
                  ))}
                </div>
              </div>

              <div className="col-span-6 min-w-0">
                <PrintUpperCard slide={slide} />
              </div>
            </div>
          )}

          {/* Lower Full-Width Vector SVG Diagram Box */}
          <div className="flex-1 min-h-0 rounded-xl border border-slate-200 bg-white flex flex-col overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-1.5 bg-slate-50/50 shrink-0">
              <span className="text-[11.5px] font-medium text-slate-600">
                Architectural &amp; Signal Flow Diagram
              </span>
              {diagramLegend.length > 0 && (
                <div className="flex items-center gap-4 text-[11px] text-slate-600 shrink-0">
                  {diagramLegend.map((item) => (
                    <span key={item.label} className="inline-flex items-center gap-1.5">
                      <span className={`h-2 w-2 rounded-xs ${item.dotClass}`} />
                      {item.label}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div className="flex-1 min-h-0 flex flex-col">
              <CnnDiagram id={slide.diagramId} caption={slide.diagramCaption} />
            </div>
          </div>
        </>
      )}
    </section>
  );
};

const PrintUpperCard: React.FC<{ slide: SlideContent }> = ({ slide }) => {
  if (slide.equation) {
    const eq = slide.equation;
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50/40 px-4 py-3 flex flex-col justify-between gap-2 h-full">
        <div className="text-[14px] font-semibold text-slate-700">
          <RichMathText text={eq.title} />
        </div>

        <div
          className={`rounded-lg border border-slate-200/80 bg-white px-3 py-1.5 text-center ${
            slide.id === 15 ? 'text-[19px]' : 'text-[18px]'
          }`}
        >
          <MathBlock latex={eq.latex} className="!overflow-x-hidden" />
        </div>

        <div className="space-y-1 text-[15px] text-slate-700">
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
          <div className="flex items-start gap-2 rounded-md border border-slate-200/80 bg-white px-3 py-1.5 text-[14.5px] leading-snug text-slate-700">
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
      <div className="text-[14px] font-semibold text-slate-700">
        {slide.technicalNotes ? (
          <RichMathText text={slide.technicalNotes.title} />
        ) : (
          'Core Architectural Principle'
        )}
      </div>

      <div className="rounded-lg border border-slate-200/80 bg-white px-3.5 py-2.5 text-[17.5px] leading-relaxed text-slate-800">
        <RichMathText text={slide.keyTakeaway} />
      </div>

      {slide.technicalNotes ? (
        <ul className="space-y-1 text-[14.5px] leading-snug text-slate-600">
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
        <div className="text-[15px] leading-snug text-slate-600">
          <span className="font-semibold text-slate-800">Objective: </span>
          <RichMathText text={slide.objective} />
        </div>
      )}
    </div>
  );
};
