import React, { useMemo, useState } from 'react';
import katex from 'katex';
import { ChevronDown, ChevronUp, Calculator, Layers } from 'lucide-react';
import { EquationSpec } from '../../data/curriculum/types';

interface MathInlineProps {
  latex: string;
  className?: string;
}

export const MathInline: React.FC<MathInlineProps> = ({ latex, className = '' }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: false,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex]);

  return (
    <span
      className={`inline-block align-baseline ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

interface RichMathTextProps {
  text: string;
  className?: string;
}

/**
 * Splits prose containing inline `$...$` LaTeX delimiters and renders
 * each math segment with KaTeX while preserving surrounding text.
 */
export const RichMathText: React.FC<RichMathTextProps> = ({ text, className = '' }) => {
  const parts = useMemo(() => {
    // Split by $...$ without consuming escaped \$
    return text.split(/(\$[^$]+\$)/g);
  }, [text]);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('$') && part.endsWith('$') && part.length >= 2) {
          const latex = part.slice(1, -1);
          return <MathInline key={idx} latex={latex} className="mx-[1px]" />;
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};

interface MathBlockProps {
  latex: string;
  className?: string;
}

export const MathBlock: React.FC<MathBlockProps> = ({ latex, className = '' }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: true,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex]);

  return (
    <div
      className={`overflow-x-auto py-1 text-slate-900 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

interface EquationCardProps {
  equation: EquationSpec;
  compact?: boolean;
}

export const EquationCard: React.FC<EquationCardProps> = ({ equation, compact = false }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-lg border border-teal-200 bg-teal-50/40 p-3 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-teal-900">
          <RichMathText text={equation.title} />
        </span>
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium text-teal-800 hover:bg-teal-100/70 transition-colors whitespace-nowrap shrink-0"
          aria-expanded={expanded}
        >
          {expanded ? 'Hide Notes' : 'Interpretation'}
          {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
      </div>

      <div className={`rounded bg-white px-3 py-1.5 border border-teal-100 ${compact ? 'text-[16px]' : 'text-lg'}`}>
        <MathBlock latex={equation.latex} />
      </div>

      {/* Symbol & Dimension Definitions */}
      <div className="flex flex-wrap gap-x-3.5 gap-y-1 text-[13.5px] text-slate-700">
        {equation.symbols.map((sym, idx) => (
          <div key={idx} className="inline-flex items-baseline gap-1">
            <span className="text-teal-800 font-medium">
              <MathInline latex={sym.symbol} />
            </span>
            <span className="text-slate-600">
              <RichMathText text={sym.meaning} />
            </span>
          </div>
        ))}
      </div>

      {/* Worked Numerical Example Slot */}
      {equation.numericalExample && (
        <div className="flex items-start gap-2 rounded-md bg-white/95 px-2.5 py-2 border border-slate-200 text-[13.5px] leading-snug text-slate-800">
          <Calculator className="h-3.5 w-3.5 text-teal-700 mt-0.5 shrink-0" />
          <div className="min-w-0">
            <span className="font-semibold text-slate-900">Worked Example: </span>
            <RichMathText text={equation.numericalExample} />
          </div>
        </div>
      )}

      {expanded && (
        <div className="space-y-1.5 border-t border-teal-200/70 pt-2 text-[13.5px] text-slate-700 leading-relaxed">
          <div>
            <span className="font-semibold text-slate-900">Computational Meaning: </span>
            <RichMathText text={equation.interpretation} />
          </div>
          <div className="flex items-start gap-1.5">
            <Layers className="h-3.5 w-3.5 text-blue-700 mt-0.5 shrink-0" />
            <div>
              <span className="font-semibold text-slate-900">CNN Connection: </span>
              <RichMathText text={equation.architecturalLink} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
