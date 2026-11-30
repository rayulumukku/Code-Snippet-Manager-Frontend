import React, { useMemo } from 'react';
import { FiActivity, FiX, FiCode, FiClock, FiFileText, FiCpu, FiCheckCircle } from 'react-icons/fi';
import { analyzeCodeMetrics } from '../utils/codeMetrics';

const CodeMetricsModal = ({ isOpen, onClose, code = '', language = '' }) => {
  const metrics = useMemo(() => analyzeCodeMetrics(code, language), [code, language]);

  if (!isOpen) return null;

  const getScoreBadgeColor = (color) => {
    switch (color) {
      case 'emerald':
        return 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/40';
      case 'amber':
        return 'bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800/40';
      case 'red':
        return 'bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800/40';
      default:
        return 'bg-slate-100 dark:bg-custom-dark-surface text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-custom-dark-border';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white dark:bg-[#0f0f10] border border-black/[0.08] dark:border-white/[0.12] rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:shadow-none overflow-hidden flex flex-col max-h-[90vh] animate-scale-up">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/[0.08] dark:border-white/[0.08] bg-[#fafafa] dark:bg-[#0a0a0a]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#C6FF34] text-black dark:bg-[#7E3BED] dark:text-white flex items-center justify-center">
              <FiActivity className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-medium text-black dark:text-white leading-tight">
                Code complexity &amp; health metrics
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Automated AST structure and readability analysis
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[#f4f4f5] dark:hover:bg-[#1a1a1a] text-zinc-400 hover:text-black dark:hover:text-white transition-colors duration-150"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Complexity Banner */}
          <div className="p-5 rounded-xl bg-[#fafafa] dark:bg-[#0a0a0a] border border-black/[0.08] dark:border-white/[0.1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 block mb-1">
                Cyclomatic complexity
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-medium text-black dark:text-white font-mono tabular-nums">
                  {metrics.complexityScore}
                </span>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  branching execution paths
                </span>
              </div>
            </div>
            <div className={`px-3 py-1 rounded-md text-xs font-medium ${getScoreBadgeColor(metrics.complexityColor)} self-start sm:self-auto`}>
              Rating: {metrics.complexityLevel}
            </div>
          </div>

          {/* Stat Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-xl bg-white dark:bg-[#0a0a0a] border border-black/[0.08] dark:border-white/[0.1]">
              <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                <FiCode className="w-3.5 h-3.5" /> Code lines
              </div>
              <div className="text-xl font-medium text-black dark:text-white font-mono tabular-nums">
                {metrics.codeLines} <span className="text-xs font-normal text-zinc-400">/ {metrics.totalLines}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-[#0a0a0a] border border-black/[0.08] dark:border-white/[0.1]">
              <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                <FiFileText className="w-3.5 h-3.5" /> Comments
              </div>
              <div className="text-xl font-medium text-black dark:text-white font-mono tabular-nums">
                {metrics.commentRatio}%
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-[#0a0a0a] border border-black/[0.08] dark:border-white/[0.1]">
              <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                <FiCpu className="w-3.5 h-3.5" /> Payload
              </div>
              <div className="text-xl font-medium text-black dark:text-white font-mono tabular-nums">
                {metrics.byteSize} <span className="text-xs font-normal text-zinc-400">B</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-[#0a0a0a] border border-black/[0.08] dark:border-white/[0.1]">
              <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                <FiClock className="w-3.5 h-3.5" /> Read time
              </div>
              <div className="text-xl font-medium text-black dark:text-white font-mono tabular-nums">
                ~{metrics.readingTimeSeconds} <span className="text-xs font-normal text-zinc-400">s</span>
              </div>
            </div>
          </div>

          {/* Actionable Health Insights */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Code health and architecture insights
            </h3>
            <div className="space-y-2">
              {metrics.insights.map((insight, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#fafafa] dark:bg-[#0a0a0a] border border-black/[0.08] dark:border-white/[0.08] flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed"
                >
                  <FiCheckCircle className="w-4 h-4 text-[#16a34a] dark:text-[#4cc38a] shrink-0 mt-0.5" />
                  <span>{insight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-black/[0.08] dark:border-white/[0.08] bg-[#fafafa] dark:bg-[#0a0a0a] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary text-xs py-2 px-4 rounded-lg"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default CodeMetricsModal;
