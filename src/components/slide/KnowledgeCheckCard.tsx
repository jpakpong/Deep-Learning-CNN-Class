import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { KnowledgeCheckSpec } from '../../data/curriculum/types';
import { RichMathText } from '../math/MathFormula';

interface KnowledgeCheckCardProps {
  quiz: KnowledgeCheckSpec;
  selectedOption: number | undefined;
  onSelect: (index: number) => void;
}

export const KnowledgeCheckCard: React.FC<KnowledgeCheckCardProps> = ({
  quiz,
  selectedOption,
  onSelect,
}) => {
  const hasAnswered = selectedOption !== undefined;
  const isCorrect = selectedOption === quiz.correctIndex;

  return (
    <div className="flex flex-col h-full rounded-lg border border-slate-200 bg-white p-5 justify-between gap-3">
      <div>
        <div className="text-sm font-semibold text-blue-800">Knowledge Check</div>
        <h4 className="mt-1.5 text-[20px] font-semibold text-slate-900 leading-snug">
          <RichMathText text={quiz.question} />
        </h4>

        <div className="mt-4 space-y-2.5">
          {quiz.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isRightOption = idx === quiz.correctIndex;

            let style =
              'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50/40';
            if (hasAnswered) {
              if (isRightOption) {
                style = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
              } else if (isSelected && !isRightOption) {
                style = 'border-red-400 bg-red-50 text-red-900';
              } else {
                style = 'border-slate-200 bg-slate-50 text-slate-500';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => onSelect(idx)}
                className={`w-full text-left rounded-md border px-4 py-3 text-[18px] transition-colors flex items-center justify-between gap-2 ${style}`}
              >
                <span>
                  <span className="font-mono font-semibold mr-2">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <RichMathText text={opt} />
                </span>
                {hasAnswered && isRightOption && (
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                )}
                {hasAnswered && isSelected && !isRightOption && (
                  <XCircle className="h-5 w-5 text-red-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {hasAnswered && (
        <div
          className={`rounded-md border p-4 text-[17px] leading-relaxed ${
            isCorrect
              ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
              : 'border-amber-200 bg-amber-50/80 text-amber-950'
          }`}
        >
          <div className="font-semibold mb-0.5">
            {isCorrect ? 'Correct' : 'Review Explanation'}
          </div>
          <div>
            <RichMathText text={quiz.explanation} />
          </div>
        </div>
      )}
    </div>
  );
};
