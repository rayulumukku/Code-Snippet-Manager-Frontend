import { FiCalendar, FiUser, FiSliders, FiX, FiCode } from 'react-icons/fi';

const LANGUAGES = [
  'javascript', 'python', 'java', 'typescript', 'cpp', 'c',
  'csharp', 'go', 'rust', 'php', 'html', 'css', 'sql', 'json', 'markdown', 'shell',
];

const SORT_OPTIONS = [
  { value: 'relevance', label: 'Most Relevant' },
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'views', label: 'Most Viewed' },
  { value: 'likes', label: 'Most Liked' },
  { value: 'forks', label: 'Most Forked' },
];

const DATE_OPTIONS = [
  { value: '', label: 'All Time' },
  { value: '24h', label: 'Past 24 Hours' },
  { value: '7d', label: 'Past 7 Days' },
  { value: '30d', label: 'Past 30 Days' },
  { value: '1y', label: 'Past Year' },
];

const SearchFilterPanel = ({
  sort,
  onSortChange,
  language,
  onLanguageChange,
  dateRange,
  onDateRangeChange,
  author,
  onAuthorChange,
  onClearAll,
}) => {
  const hasActiveFilters = Boolean(language || dateRange || author || (sort && sort !== 'relevance'));

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 bg-[#fafafa] dark:bg-[#0a0a0a] border border-black/[0.08] dark:border-white/[0.1] rounded-xl text-sm animate-fade-in">
      {/* Sort By */}
      <div>
        <label htmlFor="search-sort" className="font-medium text-zinc-700 dark:text-zinc-300 mb-1.5 flex items-center gap-1.5 text-xs">
          <FiSliders className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
          Sort by
        </label>
        <select
          id="search-sort"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="w-full px-3 py-2 bg-white dark:bg-[#0f0f10] border border-black/[0.1] dark:border-white/[0.12] rounded-lg text-black dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E3BED]/40 dark:focus-visible:ring-[#C6FF34]/40 text-sm"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {/* Language */}
      <div>
        <label htmlFor="search-language" className="font-medium text-zinc-700 dark:text-zinc-300 mb-1.5 flex items-center gap-1.5 text-xs">
          <FiCode className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
          Language
        </label>
        <select
          id="search-language"
          value={language}
          onChange={(e) => onLanguageChange(e.target.value)}
          className="w-full px-3 py-2 bg-white dark:bg-[#0f0f10] border border-black/[0.1] dark:border-white/[0.12] rounded-lg text-black dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E3BED]/40 dark:focus-visible:ring-[#C6FF34]/40 text-sm capitalize"
        >
          <option value="">All Languages</option>
          {LANGUAGES.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>
      </div>

      {/* Date Range */}
      <div>
        <label htmlFor="search-date" className="font-medium text-zinc-700 dark:text-zinc-300 mb-1.5 flex items-center gap-1.5 text-xs">
          <FiCalendar className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
          Timeframe
        </label>
        <select
          id="search-date"
          value={dateRange}
          onChange={(e) => onDateRangeChange(e.target.value)}
          className="w-full px-3 py-2 bg-white dark:bg-[#0f0f10] border border-black/[0.1] dark:border-white/[0.12] rounded-lg text-black dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E3BED]/40 dark:focus-visible:ring-[#C6FF34]/40 text-sm"
        >
          {DATE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {/* Author Input */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor="search-author" className="font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5 text-xs">
            <FiUser className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
            Author
          </label>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearAll}
              className="text-xs text-[#7E3BED] dark:text-[#C6FF34] hover:underline font-medium flex items-center gap-0.5"
            >
              <FiX className="w-3 h-3" /> Reset
            </button>
          )}
        </div>
        <input
          type="text"
          id="search-author"
          value={author}
          onChange={(e) => onAuthorChange(e.target.value)}
          placeholder="Filter by username"
          className="w-full px-3 py-2 bg-white dark:bg-[#0f0f10] border border-black/[0.1] dark:border-white/[0.12] rounded-lg text-black dark:text-white placeholder-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E3BED]/40 dark:focus-visible:ring-[#C6FF34]/40 text-sm"
        />
      </div>
    </div>
  );
};

export default SearchFilterPanel;
