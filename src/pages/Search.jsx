import { useState, useEffect, useCallback, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { searchAPI } from '../services/api';
import SnippetCard from '../components/SnippetCard';
import Pagination from '../components/Pagination';
import TagInput from '../components/TagInput';
import TagFilter from '../components/TagFilter';
import TagChip from '../components/TagChip';
import SearchFilterPanel from '../components/SearchFilterPanel';
import { FiSearch, FiSliders, FiFolder, FiTag, FiClock, FiX, FiTrendingUp, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { addRecentSearch } from '../utils/searchHistory';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [debouncedQuery, setDebouncedQuery] = useState(searchParams.get('q') || '');
  const activeRequestIdRef = useRef(0);
  const [language, setLanguage] = useState(searchParams.get('language') || '');
  const [author, setAuthor] = useState(searchParams.get('author') || '');
  const [dateRange, setDateRange] = useState(searchParams.get('dateRange') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'relevance');
  const [tags, setTags] = useState(() => {
    const paramTags = searchParams.get('tags');
    return paramTags ? paramTags.split(',').map((t) => t.trim()).filter(Boolean) : [];
  });
  const [page, setPage] = useState(parseInt(searchParams.get('page') || '1', 10));

  const [results, setResults] = useState([]);
  const [pagination, setPagination] = useState({ totalPages: 1, total: 0, executionTimeMs: 0 });
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState(searchParams.get('type') || 'snippets');
  const [showFilters, setShowFilters] = useState(
    Boolean(searchParams.get('tags') || searchParams.get('language') || searchParams.get('author') || searchParams.get('dateRange'))
  );

  // 300ms debounce for search query input to avoid backend flood
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
    return () => clearTimeout(handler);
  }, [query]);

  useEffect(() => {
    document.title = 'Search Snippets & Collections | Code Snippet Manager';
    fetchTrending();
  }, []);

  const fetchTrending = async () => {
    try {
      const res = await searchAPI.getTrending();
      setTrending(res.data || []);
    } catch (err) {
      console.error('Failed to load trending searches:', err);
    }
  };

  const calculateDateFrom = useCallback((range) => {
    if (!range) return undefined;
    const now = new Date();
    if (range === '24h') return new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();
    if (range === '7d') return new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
    if (range === '30d') return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();
    if (range === '1y') return new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000).toISOString();
    return undefined;
  }, []);

  const handleSearch = useCallback(async (e) => {
    if (e) e.preventDefault();
    const requestId = ++activeRequestIdRef.current;
    setLoading(true);

    if (debouncedQuery.trim()) {
      addRecentSearch(debouncedQuery.trim());
    }

    try {
      const params = {
        q: debouncedQuery || undefined,
        type,
        language: type === 'snippets' && language ? language : undefined,
        author: type === 'snippets' && author ? author : undefined,
        dateFrom: type === 'snippets' ? calculateDateFrom(dateRange) : undefined,
        sort: type === 'snippets' ? sort : undefined,
        tags: type === 'snippets' && tags.length > 0 ? tags.join(',') : undefined,
        page,
        limit: 12,
      };

      const response = await searchAPI.search(params);
      // Discard stale responses from older search requests
      if (requestId !== activeRequestIdRef.current) return;

      setResults(response.data.results || []);
      setPagination({
        totalPages: response.data.totalPages || 1,
        total: response.data.total || 0,
        executionTimeMs: response.data.executionTimeMs || 0,
      });
    } catch (error) {
      if (requestId !== activeRequestIdRef.current) return;
      console.error('Search error:', error);
      setResults([]);
    } finally {
      if (requestId === activeRequestIdRef.current) {
        setLoading(false);
      }
    }
  }, [debouncedQuery, type, language, author, dateRange, sort, tags, page, calculateDateFrom]);

  useEffect(() => {
    const qParam = searchParams.get('q') || '';
    const typeParam = searchParams.get('type') || 'snippets';
    const langParam = searchParams.get('language') || '';
    const authorParam = searchParams.get('author') || '';
    const dateRangeParam = searchParams.get('dateRange') || '';
    const sortParam = searchParams.get('sort') || 'relevance';
    const paramTags = searchParams.get('tags');
    const tagsParam = paramTags ? paramTags.split(',').map((t) => t.trim()).filter(Boolean) : [];
    const pageParam = parseInt(searchParams.get('page') || '1', 10);

    setQuery((curr) => {
      if (curr !== qParam) {
        setDebouncedQuery(qParam);
        return qParam;
      }
      return curr;
    });
    setType((prev) => (prev === typeParam ? prev : typeParam));
    setLanguage((prev) => (prev === langParam ? prev : langParam));
    setAuthor((prev) => (prev === authorParam ? prev : authorParam));
    setDateRange((prev) => (prev === dateRangeParam ? prev : dateRangeParam));
    setSort((prev) => (prev === sortParam ? prev : sortParam));
    setTags((prev) => {
      if (prev.length === tagsParam.length && prev.every((t, i) => t === tagsParam[i])) {
        return prev;
      }
      return tagsParam;
    });
    setPage((prev) => (prev === pageParam ? prev : pageParam));
    if (tagsParam.length > 0 || langParam || authorParam || dateRangeParam) {
      setShowFilters(true);
    }
  }, [searchParams]);

  useEffect(() => {
    const newParams = {};
    if (debouncedQuery) newParams.q = debouncedQuery;
    if (type !== 'snippets') newParams.type = type;
    if (language) newParams.language = language;
    if (author) newParams.author = author;
    if (dateRange) newParams.dateRange = dateRange;
    if (sort && sort !== 'relevance') newParams.sort = sort;
    if (tags.length > 0) newParams.tags = tags.join(',');
    if (page > 1) newParams.page = String(page);

    const currentQ = searchParams.get('q') || '';
    const currentType = searchParams.get('type') || 'snippets';
    const currentLang = searchParams.get('language') || '';
    const currentAuthor = searchParams.get('author') || '';
    const currentDateRange = searchParams.get('dateRange') || '';
    const currentSort = searchParams.get('sort') || 'relevance';
    const currentTags = searchParams.get('tags') || '';
    const currentPage = searchParams.get('page') || '1';

    const hasChanged =
      (newParams.q || '') !== currentQ ||
      (newParams.type || 'snippets') !== currentType ||
      (newParams.language || '') !== currentLang ||
      (newParams.author || '') !== currentAuthor ||
      (newParams.dateRange || '') !== currentDateRange ||
      (newParams.sort || 'relevance') !== currentSort ||
      (newParams.tags || '') !== currentTags ||
      (newParams.page || '1') !== currentPage;

    if (hasChanged) {
      setSearchParams(newParams, { replace: true });
    }
    handleSearch();
  }, [debouncedQuery, type, language, author, dateRange, sort, tags, page, searchParams, setSearchParams, handleSearch]);

  const handleTagToggle = (tag) => {
    setPage(1);
    setTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  const handleClearAllFilters = () => {
    setLanguage('');
    setAuthor('');
    setDateRange('');
    setSort('relevance');
    setTags([]);
    setPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      {/* Header */}
      <div className="mb-8 max-w-xl">
        <h1 className="text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-black dark:text-white leading-tight">
          Explore the <span className="text-[#7E3BED] dark:text-[#C6FF34]">library</span>
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 mt-2 text-base leading-relaxed">
          Search helper functions, algorithms, or snippets with weighted full-text matching.
        </p>
      </div>

      {/* Main Search Panel */}
      <form
        onSubmit={handleSearch}
        className="bg-white dark:bg-[#0f0f10] border border-black/[0.08] dark:border-white/[0.1] rounded-2xl p-5 sm:p-6 mb-8"
      >
        <div className="space-y-5">
          {/* Top Controls: Search Type + Advanced Filters Toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Segmented Control / Tab Switcher for Search Type */}
            <div className="flex items-center gap-1 p-1 bg-[#f4f4f5] dark:bg-[#0a0a0a] border border-black/[0.08] dark:border-white/[0.08] rounded-lg w-fit">
              <button
                type="button"
                onClick={() => {
                  setType('snippets');
                  setPage(1);
                }}
                className={`px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors duration-150 ${
                  type === 'snippets'
                    ? 'bg-[#7E3BED] text-white dark:bg-[#C6FF34] dark:text-black'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                }`}
              >
                Snippets
              </button>
              <button
                type="button"
                onClick={() => {
                  setType('collections');
                  setPage(1);
                }}
                className={`px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors duration-150 ${
                  type === 'collections'
                    ? 'bg-[#7E3BED] text-white dark:bg-[#C6FF34] dark:text-black'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                }`}
              >
                Collections
              </button>
            </div>

            {/* Advanced Filters Button (only for snippets) */}
            {type === 'snippets' && (
              <button
                type="button"
                onClick={() => setShowFilters(!showFilters)}
                className={`inline-flex items-center gap-1.5 text-sm font-medium px-3.5 py-1.5 rounded-lg transition-colors duration-150 ${
                  showFilters
                    ? 'bg-[#C6FF34]/30 text-black dark:bg-[#7E3BED]/25 dark:text-[#C6FF34]'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:bg-[#f4f4f5] dark:hover:bg-[#141415]'
                }`}
              >
                <FiSliders className="w-4 h-4" />
                {showFilters ? 'Hide filters' : 'Advanced filters'}
              </button>
            )}
          </div>

          {/* Search Query Input Bar */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400 dark:text-zinc-500">
                <FiSearch className="w-4 h-4" />
              </div>
              <input
                type="text"
                id="query"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder={
                  type === 'snippets'
                    ? 'Search code, titles, tags, descriptions...'
                    : 'Search collection names or descriptions...'
                }
                className="w-full pl-10 pr-10 py-2.5 bg-[#fafafa] dark:bg-[#0a0a0a] border border-black/[0.1] dark:border-white/[0.12] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E3BED]/40 dark:focus-visible:ring-[#C6FF34]/40 focus-visible:border-[#7E3BED] dark:focus-visible:border-[#C6FF34] text-black dark:text-white transition-[border-color,box-shadow] duration-150 placeholder-zinc-400 dark:placeholder-zinc-500 text-sm"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setPage(1);
                  }}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-400 hover:text-black dark:hover:text-white transition-colors duration-150"
                >
                  <FiX className="w-4 h-4" />
                </button>
              )}
            </div>
            <button type="submit" className="btn-primary shrink-0 py-2.5 px-5 text-sm">
              Search
            </button>
          </div>

          {/* Trending Search Topics */}
          {trending.length > 0 && (
            <div className="flex items-center gap-2 pt-1 overflow-x-auto text-xs">
              <span className="flex items-center gap-1.5 font-medium text-zinc-500 dark:text-zinc-400 shrink-0">
                <FiTrendingUp className="w-3.5 h-3.5" /> Trending
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                {trending.map((item, idx) => {
                  const term = typeof item === 'string' ? item : item?.term;
                  if (!term) return null;
                  return (
                    <button
                      key={`${term}-${idx}`}
                      type="button"
                      onClick={() => {
                        setQuery(term);
                        setPage(1);
                      }}
                      className="px-2.5 py-0.5 rounded-md bg-[#f4f4f5] dark:bg-[#141415] hover:border-[#7E3BED] dark:hover:border-[#C6FF34] text-zinc-700 dark:text-zinc-300 hover:text-[#7E3BED] dark:hover:text-[#C6FF34] transition-colors duration-150 border border-black/[0.08] dark:border-white/[0.08]"
                    >
                      {term}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Expandable Advanced Filters Section (Snippets Only) */}
          {type === 'snippets' && showFilters && (
            <div className="space-y-4 pt-4 border-t border-black/[0.08] dark:border-white/[0.08]">
              <SearchFilterPanel
                sort={sort}
                onSortChange={(s) => {
                  setSort(s);
                  setPage(1);
                }}
                language={language}
                onLanguageChange={(l) => {
                  setLanguage(l);
                  setPage(1);
                }}
                dateRange={dateRange}
                onDateRangeChange={(d) => {
                  setDateRange(d);
                  setPage(1);
                }}
                author={author}
                onAuthorChange={(a) => {
                  setAuthor(a);
                  setPage(1);
                }}
                onClearAll={handleClearAllFilters}
              />

              {/* Tag Input & Cloud */}
              <div className="p-5 bg-white dark:bg-[#0a0a0a] border border-black/[0.08] dark:border-white/[0.1] rounded-xl">
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Filter by tags
                </label>
                <TagInput
                  tags={tags}
                  onChange={(newTags) => {
                    setTags(newTags);
                    setPage(1);
                  }}
                  placeholder="Type tag and press enter or select below..."
                />
                <TagFilter
                  selectedTags={tags}
                  onTagToggle={handleTagToggle}
                  onClearAll={() => {
                    setTags([]);
                    setPage(1);
                  }}
                  className="mt-4"
                />
              </div>
            </div>
          )}
        </div>
      </form>

      {/* Results Header / Stats Info */}
      {results.length > 0 && !loading && (
        <div className="flex items-center justify-between mb-5 px-1 animate-fade-in">
          <h2 className="text-lg font-medium text-black dark:text-white tabular-nums">
            {type === 'snippets' ? 'Snippets' : 'Collections'} ({pagination.total})
          </h2>
          <span className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5 font-mono tabular-nums">
            <FiClock className="w-3.5 h-3.5" /> Resolved in {pagination.executionTimeMs}ms
          </span>
        </div>
      )}

      {/* Results Grid / Loading State / Empty State */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-64 rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-[#f4f4f5] dark:bg-[#0f0f10]"
            />
          ))}
        </div>
      ) : results.length > 0 ? (
        <div>
          {type === 'snippets' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
              {results.map((snippet) => (
                <SnippetCard
                  key={snippet._id}
                  snippet={snippet}
                  onTagClick={handleTagToggle}
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
              {results.map((collection) => (
                <div
                  key={collection._id}
                  className="group bg-white dark:bg-[#0f0f10] border border-black/[0.08] dark:border-white/[0.1] rounded-2xl p-5 card-hover flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <FiFolder className="w-4 h-4 text-[#7E3BED] dark:text-[#C6FF34]" />
                      <Link to={`/collections/${collection._id}`} className="flex-1 min-w-0">
                        <h3 className="text-base font-medium text-black dark:text-white group-hover:text-[#7E3BED] dark:group-hover:text-[#C6FF34] transition-colors duration-150 truncate">
                          {collection.name}
                        </h3>
                      </Link>
                    </div>
                    {collection.description && (
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4 line-clamp-2 leading-relaxed">
                        {collection.description}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-3 border-t border-black/[0.08] dark:border-white/[0.08]">
                    <span className="text-xs text-zinc-500 dark:text-zinc-400 font-mono tabular-nums">
                      By <span className="font-sans font-medium text-zinc-800 dark:text-zinc-200">{collection.owner?.username}</span> · {collection.snippets?.length || 0} snippets
                    </span>
                    <span
                      className={`px-2 py-0.5 text-[11px] font-medium rounded-md ${
                        collection.isPublic
                          ? 'bg-emerald-50 dark:bg-emerald-950/30 text-[#16a34a] dark:text-[#4cc38a]'
                          : 'bg-[#f4f4f5] dark:bg-[#141415] text-zinc-600 dark:text-zinc-400'
                      }`}
                    >
                      {collection.isPublic ? 'Public' : 'Private'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination Controls */}
          {pagination.totalPages > 1 && (
            <div className="mt-10">
              <Pagination
                currentPage={page}
                totalPages={pagination.totalPages}
                onPageChange={(newPage) => {
                  setPage(newPage);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </div>
          )}
        </div>
      ) : query || language || author || dateRange || tags.length > 0 ? (
        <div className="text-center py-16 bg-white dark:bg-[#0f0f10] border border-black/[0.08] dark:border-white/[0.1] rounded-2xl animate-fade-in">
          <div className="flex justify-center text-zinc-300 dark:text-zinc-600 mb-4">
            <FiFolder className="w-10 h-10" strokeWidth={1.5} />
          </div>
          <p className="text-black dark:text-white text-base font-medium">No results found</p>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1 max-w-xs mx-auto mb-4">
            We couldn&apos;t find matches for your search. Try refining your keywords or resetting filters.
          </p>
          <button type="button" onClick={handleClearAllFilters} className="btn-secondary text-xs">
            Reset All Filters
          </button>
        </div>
      ) : (
        /* Initial Search Page Info State */
        <div className="text-center py-20 bg-[#fafafa] dark:bg-[#0a0a0a] border border-black/[0.08] dark:border-white/[0.08] rounded-2xl animate-fade-in">
          <div className="flex justify-center text-zinc-300 dark:text-zinc-600 mb-4">
            <FiSearch className="w-10 h-10" strokeWidth={1.5} />
          </div>
          <h3 className="text-base font-medium text-black dark:text-white mb-1">
            Search the Library
          </h3>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm max-w-sm mx-auto">
            Choose whether to search for Code Snippets or Curated Collections above.
          </p>
        </div>
      )}
    </div>
  );
};

export default Search;
