import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { TOTAL_SLIDES } from './data/curriculum';
import { CourseDashboard } from './components/dashboard/CourseDashboard';
import { SlidePresentation, AspectFormat } from './components/slide/SlidePresentation';
import { PrintDeck49 } from './components/print/PrintDeck49';

const STORAGE_KEYS = {
  lastSlide: 'cnn_academy_last_slide_v1',
  visitedSlides: 'cnn_academy_visited_slides_v1',
  hasStarted: 'cnn_academy_has_started_v1',
  quizAnswers: 'cnn_academy_quiz_answers_v1',
  aspectFormat: 'cnn_academy_aspect_format_v1',
};

type ViewMode = 'dashboard' | 'lesson';

function readQuizAnswers(): Record<number, number> {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.quizAnswers);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

function readVisitedSlides(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.visitedSlides);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((n) => typeof n === 'number' && n >= 1 && n <= TOTAL_SLIDES)
      : [];
  } catch {
    return [];
  }
}

function parseSlideFromHash(): number | null {
  const hash = window.location.hash;
  const match = hash.match(/^#\/slide\/(\d+)$/);
  if (!match) return null;
  const num = Number(match[1]);
  if (num >= 1 && num <= TOTAL_SLIDES) return num;
  return null;
}

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>(() =>
    parseSlideFromHash() ? 'lesson' : 'dashboard'
  );

  const [hasStarted, setHasStarted] = useState<boolean>(() => {
    if (parseSlideFromHash()) return true;
    try {
      return localStorage.getItem(STORAGE_KEYS.hasStarted) === 'true';
    } catch {
      return false;
    }
  });

  const [currentSlideId, setCurrentSlideId] = useState<number>(() => {
    const fromHash = parseSlideFromHash();
    if (fromHash) return fromHash;
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEYS.lastSlide));
      return saved >= 1 && saved <= TOTAL_SLIDES ? saved : 1;
    } catch {
      return 1;
    }
  });

  const [visitedSlides, setVisitedSlides] = useState<number[]>(() => {
    const initial = readVisitedSlides();
    const fromHash = parseSlideFromHash();
    if (fromHash && !initial.includes(fromHash)) {
      return [...initial, fromHash];
    }
    return initial;
  });

  const [aspectFormat, setAspectFormat] = useState<AspectFormat>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.aspectFormat);
      return saved === '4:3' ? '4:3' : '16:9';
    } catch {
      return '16:9';
    }
  });

  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>(() =>
    readQuizAnswers()
  );
  const [isPrintMounted, setIsPrintMounted] = useState<boolean>(false);
  const [isExportingPdf, setIsExportingPdf] = useState<boolean>(false);
  const [showEmbedPrintHint, setShowEmbedPrintHint] = useState<boolean>(false);

  useEffect(() => {
    const onHashChange = () => {
      const slideNum = parseSlideFromHash();
      if (slideNum) {
        setCurrentSlideId(slideNum);
        setHasStarted(true);
        setViewMode('lesson');
        setVisitedSlides((prev) => (prev.includes(slideNum) ? prev : [...prev, slideNum]));
      } else if (window.location.hash === '#/dashboard' || window.location.hash === '') {
        setViewMode('dashboard');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.lastSlide, String(currentSlideId));
    } catch {
      // Ignore storage quota errors
    }
  }, [currentSlideId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.visitedSlides, JSON.stringify(visitedSlides));
    } catch {
      // Ignore storage quota errors
    }
  }, [visitedSlides]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.hasStarted, String(hasStarted));
    } catch {
      // Ignore storage quota errors
    }
  }, [hasStarted]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.aspectFormat, aspectFormat);
    } catch {
      // Ignore storage quota errors
    }
  }, [aspectFormat]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.quizAnswers, JSON.stringify(quizAnswers));
    } catch {
      // Ignore storage quota errors
    }
  }, [quizAnswers]);

  const navigateToSlide = useCallback((id: number) => {
    const clamped = Math.min(TOTAL_SLIDES, Math.max(1, id));
    setCurrentSlideId(clamped);
    setHasStarted(true);
    setViewMode('lesson');
    setVisitedSlides((prev) => (prev.includes(clamped) ? prev : [...prev, clamped]));
    window.location.hash = `#/slide/${clamped}`;
  }, []);

  const handleOpenDashboard = useCallback(() => {
    setViewMode('dashboard');
    window.location.hash = '#/dashboard';
  }, []);

  const handleStartCurriculum = useCallback(
    (slideId?: number) => {
      navigateToSlide(slideId ?? 1);
    },
    [navigateToSlide]
  );

  const handleAnswerQuiz = useCallback((slideId: number, optionIdx: number) => {
    setQuizAnswers((prev) => ({ ...prev, [slideId]: optionIdx }));
  }, []);

  const handleExportPdf = useCallback(() => {
    setIsPrintMounted(true);
    setIsExportingPdf(true);
    try {
      if (window.self !== window.top) {
        setShowEmbedPrintHint(true);
      }
    } catch {
      setShowEmbedPrintHint(true);
    }
  }, []);

  useEffect(() => {
    if (!isPrintMounted) return;
    const onAfterPrint = () => {
      setIsExportingPdf(false);
      setIsPrintMounted(false);
    };
    window.addEventListener('afterprint', onAfterPrint);
    return () => window.removeEventListener('afterprint', onAfterPrint);
  }, [isPrintMounted]);

  useEffect(() => {
    if (!isExportingPdf) return;
    let cancelled = false;
    let fallbackTimer: number | undefined;

    const runPrint = async () => {
      try {
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }
      } catch {
        // Ignore font readiness errors
      }
      if (cancelled) return;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          window.setTimeout(() => {
            if (cancelled) return;
            try {
              window.print();
            } catch {
              setShowEmbedPrintHint(true);
            }
            // Release button state if browser blocks dialog inside an embedded iframe
            fallbackTimer = window.setTimeout(() => {
              if (!cancelled) {
                setIsExportingPdf(false);
              }
            }, 600);
          }, 150);
        });
      });
    };

    void runPrint();

    return () => {
      cancelled = true;
      if (fallbackTimer !== undefined) {
        window.clearTimeout(fallbackTimer);
      }
    };
  }, [isExportingPdf]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="print:hidden">
        {viewMode === 'dashboard' ? (
          <CourseDashboard
            lastSlideId={currentSlideId}
            hasStarted={hasStarted}
            isExportingPdf={isExportingPdf}
            showEmbedPrintHint={showEmbedPrintHint}
            onStartCurriculum={handleStartCurriculum}
            onExportPdf={handleExportPdf}
          />
        ) : (
          <SlidePresentation
            currentSlideId={currentSlideId}
            visitedSlides={visitedSlides}
            aspectFormat={aspectFormat}
            quizAnswers={quizAnswers}
            onSelectSlide={navigateToSlide}
            onOpenDashboard={handleOpenDashboard}
            onChangeAspectFormat={setAspectFormat}
            onAnswerQuiz={handleAnswerQuiz}
          />
        )}
      </div>
      {isPrintMounted && (
        <div className="hidden print:block">
          <PrintDeck49 />
        </div>
      )}
    </MotionConfig>
  );
}
