import { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { snippetsAPI, favoritesAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import SnippetCard from '../components/SnippetCard';
import TagFilter from '../components/TagFilter';
import PinnedSection from '../components/PinnedSection';
import Pagination from '../components/Pagination';
import { useToast } from '../context/ToastContext';
import { FiSearch, FiBookmark } from 'react-icons/fi';

const LANGUAGES = [
  'javascript', 'python', 'java', 'typescript', 'cpp', 'c',
  'csharp', 'go', 'rust', 'php', 'html', 'css', 'sql',
];

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'views', label: 'Most Viewed' },
  { value: 'likes', label: 'Most Liked' },
  { value: 'forks', label: 'Most Forked' },
];

const Home = () => {
  const { user, favoriteIds } = useAuth();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');
  const [snippets, setSnippets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(
    tabParam === 'mine' || tabParam === 'favorites' ? tabParam : 'all'
  );
  const [filters, setFilters] = useState({ language: '', tags: '', page: 1, limit: 12, sort: 'newest' });
  const [pagination, setPagination] = useState({});

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && ['all', 'mine', 'favorites'].includes(tab)) {
      setActiveTab(tab);
      setFilters((f) => ({ ...f, page: 1 }));
    }
  }, [searchParams]);

  useEffect(() => {
    document.title = 'Code Snippet Manager — Find, save and share code';
  }, []);

  const fetchSnippets = useCallback(async () => {
    if (!user && (activeTab === 'mine' || activeTab === 'favorites')) {
      setSnippets([]);
      setPagination({ totalPages: 1, currentPage: 1, total: 0 });
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const params = { ...filters };
      const response = activeTab === 'mine' && user
        ? await snippetsAPI.getMy(params)
        : activeTab === 'favorites' && user
        ? await favoritesAPI.getFavorites(params)
        : await snippetsAPI.getAll(params);

      const snips = response.data.snippets || [];
      const favList = favoriteIds || [];
      const hydrated = user && favList.length > 0
        ? snips.map(s => ({
            ...s,
            isFavorited: s.isFavorited !== undefined ? s.isFavorited : favList.includes(s._id?.toString()),
          }))
        : snips;

      setSnippets(hydrated);
      setPagination({
        totalPages: response.data.totalPages || 1,
        currentPage: response.data.currentPage || 1,
        total: response.data.total || 0,
      });
    } catch (error) {
      toast.error('Failed to load snippets');
      console.error('Error fetching snippets:', error);
    } finally {
      setLoading(false);
    }
  }, [filters, activeTab, user, favoriteIds, toast]);

  useEffect(() => {
    fetchSnippets();
  }, [fetchSnippets]);

  const handleSnippetDeleted = (deletedId) => {
    setSnippets(prev => prev.filter(s => s._id !== deletedId));
    toast.success('Snippet deleted');
  };

  const handleSnippetUpdated = (updatedSnippet) => {
    setSnippets(prev => prev.map(s => s._id === updatedSnippet._id ? updatedSnippet : s));
  };

  const handleLikeToggled = (snippetId, liked, likeCount) => {
    setSnippets(prev => prev.map(s =>
      s._id === snippetId ? { ...s, isLiked: liked, likeCount } : s
    ));
  };

  const handleLanguageFilter = (lang) => {
    setFilters(f => ({ ...f, language: f.language === lang ? '' : lang, page: 1 }));
  };

  const handleTagToggle = (tag) => {
    setFilters(f => {
      const currentTags = f.tags ? f.tags.split(',').map(t => t.trim()).filter(Boolean) : [];
      const updated = currentTags.includes(tag)
        ? currentTags.filter(t => t !== tag)
        : [...currentTags, tag];
      return { ...f, tags: updated.join(','), page: 1 };
    });
  };

  const handleClearTags = () => {
    setFilters(f => ({ ...f, tags: '', page: 1 }));
  };

  const handlePageChange = (page) => {
    setFilters(f => ({ ...f, page }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative bg-white dark:bg-black border-b border-black/[0.08] dark:border-white/[0.1]">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="max-w-2xl animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.025em] text-black dark:text-white mb-4 leading-[1.08]">
              Store, benchmark and share<br />
              <span className="text-[#7E3BED] dark:text-[#C6FF34]">reusable code snippets</span>
            </h1>
            <p className="text-zinc-600 dark:text-zinc-300 text-base sm:text-lg mb-6 max-w-xl leading-relaxed">
              A focused code library for developers and students. Organize collections, run active-recall quizzes, and export code anywhere.
            </p>
            <div className="flex flex-wrap gap-3">
              {user ? (
                <Link to="/create" className="btn-primary px-5 py-2.5 text-sm">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                    <line x1={12} y1={5} x2={12} y2={19} /><line x1={5} y1={12} x2={19} y2={12} />
                  </svg>
                  Create snippet
                </Link>
              ) : (
                <Link to="/register" className="btn-primary px-5 py-2.5 text-sm">Get started</Link>
              )}
              <Link to="/search" className="btn-secondary px-5 py-2.5 text-sm">
                <svg className="w-4 h-4 text-zinc-500 dark:text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                  <circle cx={11} cy={11} r={7} /><line x1={21} y1={21} x2={16.65} y2={16.65} />
                </svg>
                Browse library
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Pinned Snippets Banner */}
        <PinnedSection onTagClick={handleTagToggle} />

        {/* Tabs + Sort controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-1 p-1 bg-[#f4f4f5] dark:bg-[#0f0f10] border border-black/[0.08] dark:border-white/[0.1] rounded-lg w-fit">
            <button
              onClick={() => { setActiveTab('all'); setFilters(f => ({ ...f, page: 1 })); }}
              className={`px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors duration-150 ${
                activeTab === 'all'
                  ? 'bg-[#7E3BED] text-white dark:bg-[#C6FF34] dark:text-black'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
              }`}
            >
              All snippets
            </button>
            {user && (
              <>
                <button
                  onClick={() => { setActiveTab('mine'); setFilters(f => ({ ...f, page: 1 })); }}
                  className={`px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors duration-150 ${
                    activeTab === 'mine'
                      ? 'bg-[#7E3BED] text-white dark:bg-[#C6FF34] dark:text-black'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  My snippets
                </button>
                <button
                  onClick={() => { setActiveTab('favorites'); setFilters(f => ({ ...f, page: 1 })); }}
                  className={`px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors duration-150 flex items-center gap-1.5 ${
                    activeTab === 'favorites'
                      ? 'bg-[#7E3BED] text-white dark:bg-[#C6FF34] dark:text-black'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  <FiBookmark className="w-3.5 h-3.5" />
                  Favorites
                </button>
              </>
            )}
          </div>

          {/* Sort dropdown */}
          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 whitespace-nowrap">Sort by</label>
            <select
              id="sort-select"
              value={filters.sort}
              onChange={(e) => setFilters(f => ({ ...f, sort: e.target.value, page: 1 }))}
              className="text-sm px-3 py-1.5 rounded-lg border border-black/[0.1] dark:border-white/[0.12] bg-white dark:bg-[#0a0a0a] text-black dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E3BED]/40 dark:focus-visible:ring-[#C6FF34]/40"
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Tag filters */}
        <TagFilter
          selectedTags={filters.tags ? filters.tags.split(',').map(t => t.trim()).filter(Boolean) : []}
          onTagToggle={handleTagToggle}
          onClearAll={handleClearTags}
          className="mb-6 p-4 bg-white dark:bg-[#0f0f10] border border-black/[0.08] dark:border-white/[0.1] rounded-xl"
        />

        {/* Language filters */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleLanguageFilter('')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors duration-150 ${
                filters.language === ''
                  ? 'bg-[#7E3BED] text-white border-[#7E3BED] dark:bg-[#C6FF34] dark:text-black dark:border-[#C6FF34]'
                  : 'border-black/[0.1] dark:border-white/[0.1] bg-white dark:bg-[#0a0a0a] text-zinc-700 dark:text-zinc-300 hover:border-black/[0.25] dark:hover:border-white/[0.25]'
              }`}
            >
              All
            </button>
            {LANGUAGES.map(lang => (
              <button
                key={lang}
                onClick={() => handleLanguageFilter(lang)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize border transition-colors duration-150 ${
                  filters.language === lang
                    ? 'bg-[#7E3BED] text-white border-[#7E3BED] dark:bg-[#C6FF34] dark:text-black dark:border-[#C6FF34]'
                    : 'border-black/[0.1] dark:border-white/[0.1] bg-white dark:bg-[#0a0a0a] text-zinc-700 dark:text-zinc-300 hover:border-black/[0.25] dark:hover:border-white/[0.25]'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {/* Snippet grid or Guest Callout */}
        {!user && (activeTab === 'mine' || activeTab === 'favorites') ? (
          <div className="text-center py-14 px-6 bg-white dark:bg-[#0f0f10] border border-black/[0.08] dark:border-white/[0.1] rounded-2xl animate-fade-in max-w-lg mx-auto">
            <div className="w-12 h-12 rounded-xl bg-[#C6FF34] text-black dark:bg-[#7E3BED] dark:text-white flex items-center justify-center mx-auto mb-4">
              <FiBookmark className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-medium text-black dark:text-white mb-2">
              {activeTab === 'mine' ? 'Sign in to view your snippets' : 'Sign in to view your favorites'}
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 mb-6 text-sm leading-relaxed">
              {activeTab === 'mine'
                ? 'Create an account or sign in to save, organize, and manage your personal code snippets.'
                : 'Bookmark snippets across the library to access them anytime in your favorites list.'}
            </p>
            <div className="flex items-center justify-center gap-3">
              <Link to="/login" className="btn-primary px-4 py-2 text-sm">
                Sign in
              </Link>
              <Link to="/register" className="btn-secondary px-4 py-2 text-sm">
                Create account
              </Link>
            </div>
          </div>
        ) : loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-64 rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-[#f4f4f5] dark:bg-[#0f0f10]" />
            ))}
          </div>
        ) : snippets.length === 0 ? (
          <div className="text-center py-16 animate-fade-in">
            <div className="flex justify-center text-zinc-400 dark:text-zinc-600 mb-4">
              <FiSearch className="w-10 h-10" strokeWidth={1.5} />
            </div>
            <h3 className="text-lg font-medium text-black dark:text-white mb-2">No snippets found</h3>
            <p className="text-zinc-500 dark:text-zinc-400 mb-6 text-sm">
              {activeTab === 'mine' ? "You haven't created any snippets yet." : 'Try adjusting your filters.'}
            </p>
            {activeTab === 'mine' && (
              <Link to="/create" className="btn-primary">Create snippet</Link>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
              {snippets.map(snippet => (
                <SnippetCard
                  key={snippet._id}
                  snippet={snippet}
                  onDeleted={handleSnippetDeleted}
                  onUpdated={handleSnippetUpdated}
                  onLikeToggled={handleLikeToggled}
                  onTagClick={handleTagToggle}
                />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-10">
              <Pagination
                currentPage={pagination.currentPage || 1}
                totalPages={pagination.totalPages || 1}
                onPageChange={handlePageChange}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
