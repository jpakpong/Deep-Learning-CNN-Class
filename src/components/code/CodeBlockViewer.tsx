import React, { useState } from 'react';
import { Check, Copy, ChevronDown, ChevronUp, Columns2, SquareCode } from 'lucide-react';
import { CodeExampleSpec } from '../../data/curriculum/types';
import { RichMathText } from '../math/MathFormula';

interface CodeBlockViewerProps {
  spec: CodeExampleSpec;
}

const PYTHON_KEYWORDS = new Set([
  'import',
  'from',
  'as',
  'def',
  'class',
  'return',
  'for',
  'in',
  'if',
  'else',
  'elif',
  'with',
  'assert',
  'print',
  'True',
  'False',
  'None',
  'super',
  'self',
]);

function highlightPythonLine(line: string): React.ReactNode {
  const commentIndex = line.indexOf('#');
  const codePart = commentIndex >= 0 ? line.slice(0, commentIndex) : line;
  const commentPart = commentIndex >= 0 ? line.slice(commentIndex) : '';

  const tokens = codePart.split(/(\s+|[()[\]{}.,:=+\-*/]+|"[^"]*"|'[^']*')/g);

  return (
    <>
      {tokens.map((token, idx) => {
        if (!token) return null;
        if (
          (token.startsWith('"') && token.endsWith('"')) ||
          (token.startsWith("'") && token.endsWith("'"))
        ) {
          return (
            <span key={idx} className="text-emerald-300">
              {token}
            </span>
          );
        }
        if (PYTHON_KEYWORDS.has(token)) {
          return (
            <span key={idx} className="text-sky-300 font-medium">
              {token}
            </span>
          );
        }
        if (/^\d+(\.\d+)?$/.test(token)) {
          return (
            <span key={idx} className="text-amber-300">
              {token}
            </span>
          );
        }
        if (token === 'nn' || token === 'torch' || token === 'F' || token === 'np') {
          return (
            <span key={idx} className="text-teal-300">
              {token}
            </span>
          );
        }
        return (
          <span key={idx} className="text-slate-100">
            {token}
          </span>
        );
      })}
      {commentPart && <span className="text-slate-400 italic">{commentPart}</span>}
    </>
  );
}

interface SingleCodePaneProps {
  framework: string;
  subtitle?: string;
  inputShape: string;
  outputShape: string;
  code: string;
  compact?: boolean;
}

const SingleCodePane: React.FC<SingleCodePaneProps> = ({
  framework,
  subtitle,
  inputShape,
  outputShape,
  code,
  compact = false,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const lines = code.trim().split('\n');
  const badgeColor =
    framework === 'NumPy'
      ? 'bg-sky-900/60 text-sky-200 border-sky-700/70'
      : 'bg-teal-900/60 text-teal-200 border-teal-700/70';

  return (
    <div className="flex flex-col min-w-0 min-h-0 flex-1 bg-slate-950">
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/90 px-3 py-1.5 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold shrink-0 ${badgeColor}`}
          >
            {framework}
          </span>
          {subtitle && (
            <span className="text-[11px] font-medium text-slate-300 truncate">
              <RichMathText text={subtitle} />
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded border border-slate-700 bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-slate-200 hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
        >
          {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>

      <div className="border-b border-slate-800/80 bg-slate-900/40 px-3 py-1 flex items-center gap-1.5 text-[10px] font-mono text-slate-400 tabular-nums shrink-0 truncate">
        <span className="truncate">In: {inputShape}</span>
        <span aria-hidden="true">→</span>
        <span className="text-teal-300 font-medium truncate">Out: {outputShape}</span>
      </div>

      <div
        className={`flex-1 overflow-auto p-2.5 font-mono leading-relaxed thin-scroll ${
          compact ? 'text-[11px]' : 'text-[12px]'
        }`}
      >
        {lines.map((line, idx) => (
          <div key={idx} className="flex">
            <span className="w-6 shrink-0 select-none text-right pr-2.5 text-slate-600 tabular-nums">
              {idx + 1}
            </span>
            <pre className="whitespace-pre text-slate-100">{highlightPythonLine(line)}</pre>
          </div>
        ))}
      </div>
    </div>
  );
};

export const CodeBlockViewer: React.FC<CodeBlockViewerProps> = ({ spec }) => {
  const [showExplain, setShowExplain] = useState(true);
  const [viewMode, setViewMode] = useState<'split' | 'primary' | 'secondary'>('split');

  const hasSecondary = Boolean(spec.secondaryListing);
  const primaryFw = spec.primaryFramework ?? 'PyTorch';

  return (
    <div className="flex flex-col h-full rounded-lg border border-slate-200 bg-white overflow-hidden">
      {/* Header Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3.5 py-2 shrink-0">
        <div className="min-w-0">
          <div className="text-xs font-semibold text-slate-900 truncate">
            <RichMathText text={spec.title} />
          </div>
          <div className="text-[10.5px] font-mono text-slate-500">
            {hasSecondary ? `${primaryFw} + ${spec.secondaryListing!.framework} Side-by-Side` : `${primaryFw} Listing`}
          </div>
        </div>

        {hasSecondary && (
          <div className="inline-flex items-center gap-0.5 rounded-md border border-slate-200 bg-white p-0.5 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('split')}
              className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium transition-colors ${
                viewMode === 'split'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Side-by-side NumPy and PyTorch"
            >
              <Columns2 className="h-3 w-3" />
              Split
            </button>
            <button
              type="button"
              onClick={() => setViewMode('primary')}
              className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium transition-colors ${
                viewMode === 'primary'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <SquareCode className="h-3 w-3" />
              {primaryFw}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('secondary')}
              className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium transition-colors ${
                viewMode === 'secondary'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <SquareCode className="h-3 w-3" />
              {spec.secondaryListing!.framework}
            </button>
          </div>
        )}
      </div>

      {/* Code Panes (Single or Side-by-Side) */}
      <div
        className={`flex-1 min-h-0 flex ${
          hasSecondary && viewMode === 'split'
            ? 'flex-col xl:flex-row divide-y xl:divide-y-0 xl:divide-x divide-slate-800'
            : 'flex-col'
        } overflow-hidden`}
      >
        {(!hasSecondary || viewMode === 'split' || viewMode === 'primary') && (
          <SingleCodePane
            framework={primaryFw}
            subtitle={hasSecondary ? 'Reference Implementation' : undefined}
            inputShape={spec.inputShape}
            outputShape={spec.outputShape}
            code={spec.code}
            compact={hasSecondary && viewMode === 'split'}
          />
        )}

        {hasSecondary &&
          spec.secondaryListing &&
          (viewMode === 'split' || viewMode === 'secondary') && (
            <SingleCodePane
              framework={spec.secondaryListing.framework}
              subtitle={spec.secondaryListing.title}
              inputShape={spec.secondaryListing.inputShape}
              outputShape={spec.secondaryListing.outputShape}
              code={spec.secondaryListing.code}
              compact={viewMode === 'split'}
            />
          )}
      </div>

      {/* Walk-through Notes */}
      <div className="border-t border-slate-200 bg-slate-50 px-3.5 py-2 shrink-0">
        <button
          type="button"
          onClick={() => setShowExplain((v) => !v)}
          className="flex w-full items-center justify-between text-xs font-semibold text-slate-800"
        >
          <span>Code Walk-Through & Tensor Notes</span>
          {showExplain ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
        {showExplain && (
          <ul className="mt-1.5 space-y-1 text-xs text-slate-600">
            {spec.explanation.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="font-mono text-[11px] font-semibold text-blue-700 mt-0.5 tabular-nums">
                  {idx + 1}.
                </span>
                <span>
                  <RichMathText text={item} />
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
