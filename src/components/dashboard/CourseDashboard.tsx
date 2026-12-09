import React from 'react';
import { ArrowRight, FileDown } from 'lucide-react';
import {
  COURSE_SYLLABUS,
  getChapterSlides,
} from '../../data/curriculum';
import { RichMathText } from '../math/MathFormula';

interface CourseDashboardProps {
  lastSlideId: number;
  hasStarted: boolean;
  isExportingPdf?: boolean;
  showEmbedPrintHint?: boolean;
  onStartCurriculum: (slideId?: number) => void;
  onExportPdf: () => void;
}

export const CourseDashboard: React.FC<CourseDashboardProps> = ({
  isExportingPdf = false,
  showEmbedPrintHint = false,
  onStartCurriculum,
  onExportPdf,
}) => {
  const { header, chapters } = COURSE_SYLLABUS;

  return (
    <div className="min-h-screen lg:h-screen w-full bg-slate-100 text-slate-900 flex items-start justify-center pt-0.5 px-3 pb-3 lg:pt-1 lg:px-5 lg:pb-5 overflow-y-auto lg:overflow-hidden">
      {/* Fixed 16:9 Course Dashboard Presentation Frame */}
      <div className="w-full max-w-[1440px] lg:max-w-[min(1440px,calc((100vh-24px)*16/9))] lg:aspect-[16/9] lg:max-h-[calc(100vh-24px)] rounded-xl border border-slate-200 bg-slate-50 shadow-sm flex flex-col overflow-hidden">
        {/* Top White Hero Band: Compact Header + Core Learning Objectives */}
        <header className="w-full bg-white border-b border-slate-200 px-5 py-3 lg:px-7 lg:py-3.5 xl:px-9 xl:py-4 shrink-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 xl:gap-7 items-stretch">
            {/* Left: Title & Lecturer Credit at Top-Left, Primary Action Button at Bottom-Left */}
            <div className="lg:col-span-7 flex flex-col justify-between items-start gap-3 xl:gap-4">
              <div className="space-y-1">
                <h1 className="text-xl sm:text-2xl lg:text-[24px] xl:text-[28px] font-bold tracking-tight text-slate-950 leading-[1.16]">
                  Convolutional Neural Networks
                </h1>
                <p className="text-sm lg:text-[14.5px] xl:text-[15.5px] text-slate-600 font-normal">
                  {header.lecturer}
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onStartCurriculum(1)}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-blue-700 transition-colors cursor-pointer"
                >
                  <span>Start Chapter 1</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right: Compact Core Learning Objectives Card */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 xl:px-4 xl:py-3">
                <h2 className="text-xs sm:text-[13px] font-semibold text-slate-900 mb-1 xl:mb-1.5">
                  Learning Objectives
                </h2>
                <ol className="space-y-0.5 xl:space-y-1">
                  {header.objectives.map((obj) => (
                    <li
                      key={obj.number}
                      className="flex items-start gap-2 text-[11px] xl:text-[12px] leading-snug text-slate-600"
                    >
                      <span className="font-mono text-[10.5px] xl:text-[11px] font-semibold text-blue-600 mt-0.5 shrink-0 tabular-nums">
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

        {/* Bottom Syllabus Section: Compact 4x2 Uniform Chapter Block Cards */}
        <main className="flex-1 flex flex-col justify-center px-5 py-2.5 lg:px-7 lg:py-3 xl:px-9 xl:py-4 min-h-0 overflow-y-auto lg:overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-3.5 xl:gap-4">
            {chapters.map((chapter) => {
              const topics = getChapterSlides(chapter.id);
              const firstTopicId = topics[0]?.id ?? 1;

              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => onStartCurriculum(firstTopicId)}
                  className="group text-left rounded-xl border border-slate-200 bg-white px-3.5 pt-2.5 pb-2 lg:px-4 lg:pt-3 lg:pb-2.5 xl:px-5 xl:pt-3.5 xl:pb-3 flex flex-col justify-start h-full hover:border-blue-300 hover:shadow-xs transition-all cursor-pointer"
                >
                  <div className="min-h-0">
                    <div className="font-mono text-[10.5px] xl:text-[11px] font-semibold tracking-wider text-blue-600 uppercase">
                      CHAPTER {chapter.numberLabel}
                    </div>
                    <h3 className="mt-1 text-[14px] xl:text-[16.5px] font-bold text-slate-950 leading-snug group-hover:text-blue-700 transition-colors">
                      {chapter.title}
                    </h3>
                    <p className="mt-1 xl:mt-1.5 text-[12px] xl:text-[13.5px] text-slate-600 leading-snug xl:leading-relaxed">
                      <RichMathText text={chapter.description} />
                    </p>
                  </div>

                  <div className="mt-1.5 xl:mt-2 inline-flex items-center gap-1.5 text-[12.5px] xl:text-[14px] font-semibold text-blue-600 shrink-0">
                    <span>Open Chapter</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </button>
              );
            })}
          </div>
        </main>

        {/* Bottom Export Bar */}
        <footer className="w-full border-t border-slate-200 bg-white px-5 py-2 lg:px-7 lg:py-2 xl:px-9 xl:py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0 print:hidden">
          <p
            className={`text-[11.5px] xl:text-[12.5px] leading-snug ${
              showEmbedPrintHint ? 'text-amber-800 font-medium' : 'text-slate-500'
            }`}
          >
            {showEmbedPrintHint
              ? 'If your embedded preview pane blocks the browser print dialog, open the app URL in its own browser tab to save the 16:9 vector PDF.'
              : '49-slide 16:9 vector print layout (16in × 9in) · Full-vector KaTeX equations & SVG diagrams'}
          </p>

          <button
            type="button"
            onClick={onExportPdf}
            disabled={isExportingPdf}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs sm:text-[13px] font-semibold text-slate-800 hover:bg-slate-50 hover:border-slate-400 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <FileDown className="h-3.5 w-3.5 text-blue-600" />
            <span>{isExportingPdf ? 'Preparing 49 Slides…' : 'Export PDF'}</span>
          </button>
        </footer>
      </div>
    </div>
  );
};
