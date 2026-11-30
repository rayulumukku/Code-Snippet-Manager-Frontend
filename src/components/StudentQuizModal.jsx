import React, { useState, useMemo } from 'react';
import { FiAward, FiX, FiCheck, FiAlertCircle, FiRotateCcw, FiHelpCircle } from 'react-icons/fi';
import { generateSnippetQuiz } from '../utils/quizGenerator';

const StudentQuizModal = ({ isOpen, onClose, snippet }) => {
  const questions = useMemo(() => generateSnippetQuiz(snippet), [snippet]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [completed, setCompleted] = useState(false);

  if (!isOpen || !questions.length) return null;

  const currentQ = questions[currentIdx];
  const selected = selectedAnswers[currentIdx];
  const isAnswered = selected !== undefined;
  const isCorrect = selected === currentQ.correctAnswer;

  const handleSelectOption = (opt) => {
    if (isAnswered) return;
    setSelectedAnswers((prev) => ({ ...prev, [currentIdx]: opt }));
    setShowExplanation(true);
  };

  const handleNext = () => {
    setShowExplanation(false);
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedAnswers({});
    setShowExplanation(false);
    setCompleted(false);
  };

  const totalScore = Object.entries(selectedAnswers).filter(
    ([idx, ans]) => ans === questions[idx]?.correctAnswer
  ).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-xl bg-white dark:bg-[#0f0f10] border border-black/[0.08] dark:border-white/[0.12] rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:shadow-none overflow-hidden flex flex-col max-h-[90vh] animate-scale-up">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/[0.08] dark:border-white/[0.08] bg-[#fafafa] dark:bg-[#0a0a0a]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#C6FF34] text-black dark:bg-[#7E3BED] dark:text-white flex items-center justify-center">
              <FiAward className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-medium text-black dark:text-white leading-tight">
                Student practice &amp; quiz mode
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Active-recall testing on &ldquo;{snippet?.title || 'Snippet'}&rdquo;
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

        {/* Quiz Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {!completed ? (
            <>
              {/* Progress & Category */}
              <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
                <span className="px-2.5 py-0.5 rounded-md bg-[#f4f4f5] dark:bg-[#141415] text-zinc-700 dark:text-zinc-300 border border-black/[0.08] dark:border-white/[0.08]">
                  {currentQ.category}
                </span>
                <span className="font-mono tabular-nums">
                  Question {currentIdx + 1} of {questions.length}
                </span>
              </div>

              {/* Question Statement */}
              <h3 className="text-base sm:text-lg font-medium text-black dark:text-white leading-snug">
                {currentQ.question}
              </h3>

              {/* Options */}
              <div className="space-y-2">
                {currentQ.options.map((opt, i) => {
                  let optStyle = 'border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#0a0a0a] hover:bg-[#f4f4f5] dark:hover:bg-[#141415] text-zinc-800 dark:text-zinc-200';
                  
                  if (isAnswered) {
                    if (opt === currentQ.correctAnswer) {
                      optStyle = 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/30 text-[#16a34a] dark:text-[#4cc38a] font-medium';
                    } else if (opt === selected) {
                      optStyle = 'border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/30 text-[#dc2626] dark:text-[#e5484d] line-through opacity-80';
                    } else {
                      optStyle = 'border-black/[0.05] dark:border-white/[0.06] opacity-50';
                    }
                  }

                  return (
                    <button
                      key={i}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(opt)}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-colors duration-150 flex items-center justify-between gap-3 ${optStyle}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && opt === currentQ.correctAnswer && (
                        <FiCheck className="w-4 h-4 text-[#16a34a] dark:text-[#4cc38a] shrink-0" />
                      )}
                      {isAnswered && opt === selected && opt !== currentQ.correctAnswer && (
                        <FiAlertCircle className="w-4 h-4 text-[#dc2626] dark:text-[#e5484d] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation Card */}
              {showExplanation && (
                <div className={`p-4 rounded-xl border animate-fade-in ${
                  isCorrect
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/40 text-emerald-800 dark:text-emerald-300'
                    : 'bg-[#fafafa] dark:bg-[#0a0a0a] border-black/[0.1] dark:border-white/[0.12] text-zinc-700 dark:text-zinc-300'
                }`}>
                  <div className="flex items-center gap-1.5 font-medium text-xs mb-1">
                    <FiHelpCircle className="w-3.5 h-3.5" />
                    {isCorrect ? 'Answer insight: Correct analysis' : 'Answer insight and explanation'}
                  </div>
                  <p className="text-xs leading-relaxed">{currentQ.explanation}</p>
                </div>
              )}
            </>
          ) : (
            /* Quiz Completed Summary */
            <div className="text-center py-8 space-y-4 animate-scale-up">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#C6FF34] text-black dark:bg-[#7E3BED] dark:text-white flex items-center justify-center">
                <FiAward className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-medium text-black dark:text-white">
                Quiz complete
              </h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm">
                You scored <span className="font-medium text-[#7E3BED] dark:text-[#C6FF34] font-mono tabular-nums text-base">{totalScore}</span> out of <span className="font-mono tabular-nums">{questions.length}</span> questions correct.
              </p>
              <div className="p-4 rounded-xl bg-[#fafafa] dark:bg-[#0a0a0a] border border-black/[0.08] dark:border-white/[0.1] max-w-sm mx-auto text-xs text-zinc-600 dark:text-zinc-300 text-left space-y-1.5">
                <div className="font-medium text-black dark:text-white mb-2">Key learning highlights</div>
                <div>Time complexity verified and mapped.</div>
                <div>Critical runtime edge cases identified.</div>
                <div>Paradigm mechanics explored for recall.</div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="px-6 py-4 border-t border-black/[0.08] dark:border-white/[0.08] bg-[#fafafa] dark:bg-[#0a0a0a] flex items-center justify-between">
          {!completed ? (
            <>
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary text-xs py-2 px-4 rounded-lg"
              >
                Exit
              </button>
              {isAnswered && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn-primary text-xs py-2 px-4 rounded-lg animate-fade-in"
                >
                  {currentIdx + 1 < questions.length ? 'Next question' : 'View results'}
                </button>
              )}
            </>
          ) : (
            <div className="flex items-center justify-between w-full">
              <button
                type="button"
                onClick={handleRestart}
                className="btn-secondary text-xs py-2 px-4 rounded-lg flex items-center gap-1.5"
              >
                <FiRotateCcw className="w-3.5 h-3.5" /> Retake quiz
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn-primary text-xs py-2 px-4 rounded-lg"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentQuizModal;
