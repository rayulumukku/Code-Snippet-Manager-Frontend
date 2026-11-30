import React from 'react';
import { FiChevronLeft, FiChevronRight, FiChevronsLeft, FiChevronsRight } from 'react-icons/fi';

/**
 * Calculates sliding window pagination items with ellipses.
 * Range: [currentPage - 2, currentPage + 2] bounded by 1 and totalPages.
 * Includes direct jumps to first and last pages with '...' indicators.
 */
export const getPaginationRange = (currentPage, totalPages) => {
  if (!totalPages || totalPages <= 0) return [];
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, currentPage + 2);

  const pages = [];

  if (start > 1) {
    pages.push(1);
    if (start > 2) {
      pages.push('...');
    }
  }

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (end < totalPages) {
    if (end < totalPages - 1) {
      pages.push('...');
    }
    pages.push(totalPages);
  }

  return pages;
};

const Pagination = ({ currentPage = 1, totalPages = 1, onPageChange, className = '' }) => {
  if (totalPages <= 1) return null;

  const items = getPaginationRange(currentPage, totalPages);

  return (
    <nav
      aria-label="Pagination Navigation"
      className={`flex flex-wrap items-center justify-center gap-1.5 ${className}`}
    >
      {/* First Page button */}
      <button
        type="button"
        onClick={() => onPageChange(1)}
        disabled={currentPage <= 1}
        aria-label="First page"
        title="First page"
        className="h-9 px-2.5 rounded-lg border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#0f0f10] text-zinc-700 dark:text-zinc-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#f4f4f5] dark:hover:bg-[#1a1a1a] transition-colors duration-150 text-sm inline-flex items-center justify-center"
      >
        <FiChevronsLeft className="w-4 h-4" />
      </button>

      {/* Previous Page button */}
      <button
        type="button"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage <= 1}
        aria-label="Previous page"
        className="h-9 px-3 rounded-lg border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#0f0f10] text-zinc-700 dark:text-zinc-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#f4f4f5] dark:hover:bg-[#1a1a1a] transition-colors duration-150 flex items-center gap-1 text-sm font-medium"
      >
        <FiChevronLeft className="w-4 h-4" />
        <span className="hidden sm:inline">Prev</span>
      </button>

      {/* Page numbers & ellipses */}
      <div className="flex items-center gap-1">
        {items.map((item, idx) => {
          if (item === '...') {
            return (
              <span
                key={`ellipsis-${idx}`}
                className="w-9 h-9 flex items-center justify-center text-sm font-normal text-zinc-400 dark:text-zinc-500 select-none"
              >
                …
              </span>
            );
          }

          const pageNum = Number(item);
          const isActive = pageNum === currentPage;

          return (
            <button
              key={`page-${pageNum}`}
              type="button"
              onClick={() => onPageChange(pageNum)}
              aria-current={isActive ? 'page' : undefined}
              className={`w-9 h-9 rounded-lg text-sm font-mono tabular-nums font-medium transition-colors duration-150 ${
                isActive
                  ? 'bg-[#7E3BED] text-white dark:bg-[#C6FF34] dark:text-black'
                  : 'border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#0f0f10] text-black dark:text-white hover:bg-[#f4f4f5] dark:hover:bg-[#1a1a1a]'
              }`}
            >
              {pageNum}
            </button>
          );
        })}
      </div>

      {/* Next Page button */}
      <button
        type="button"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage >= totalPages}
        aria-label="Next page"
        className="h-9 px-3 rounded-lg border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#0f0f10] text-zinc-700 dark:text-zinc-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#f4f4f5] dark:hover:bg-[#1a1a1a] transition-colors duration-150 flex items-center gap-1 text-sm font-medium"
      >
        <span className="hidden sm:inline">Next</span>
        <FiChevronRight className="w-4 h-4" />
      </button>

      {/* Last Page button */}
      <button
        type="button"
        onClick={() => onPageChange(totalPages)}
        disabled={currentPage >= totalPages}
        aria-label="Last page"
        title="Last page"
        className="h-9 px-2.5 rounded-lg border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#0f0f10] text-zinc-700 dark:text-zinc-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#f4f4f5] dark:hover:bg-[#1a1a1a] transition-colors duration-150 text-sm inline-flex items-center justify-center"
      >
        <FiChevronsRight className="w-4 h-4" />
      </button>
    </nav>
  );
};

export default Pagination;
