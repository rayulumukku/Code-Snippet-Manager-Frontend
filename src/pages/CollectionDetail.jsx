import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { collectionsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import SnippetCard from '../components/SnippetCard';
import { FiEye, FiGitBranch, FiFolder, FiTrash2, FiAlertTriangle, FiArrowLeft } from 'react-icons/fi';

const CollectionDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const [collection, setCollection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (collection) {
      document.title = `${collection.name} | Code Snippet Manager`;
    } else {
      document.title = 'Collection | Code Snippet Manager';
    }
  }, [collection]);

  const fetchCollection = useCallback(async () => {
    try {
      const response = await collectionsAPI.getById(id);
      setCollection(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load collection');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchCollection();
  }, [fetchCollection]);

  const handleDeleteConfirm = async () => {
    setDeleting(true);
    try {
      await collectionsAPI.delete(id);
      toast.success('Collection deleted');
      navigate('/collections');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete collection');
      setError(err.response?.data?.message || 'Failed to delete collection');
    } finally {
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  const handleRemoveSnippet = async (snippetId) => {
    try {
      await collectionsAPI.removeSnippet(id, snippetId);
      toast.success('Snippet removed from collection');
      setCollection(prev => {
        if (!prev) return prev;
        return {
          ...prev,
          snippets: (prev.snippets || []).filter(s => (s._id || s) !== snippetId)
        };
      });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to remove snippet');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        {/* Header skeleton */}
        <div className="bg-white dark:bg-[#0f0f10] rounded-2xl p-6 mb-8 border border-black/[0.08] dark:border-white/[0.1]">
          <div className="h-8 w-1/3 bg-[#f4f4f5] dark:bg-white/[0.08] rounded-lg mb-3" />
          <div className="h-4 w-2/3 bg-[#f4f4f5] dark:bg-white/[0.06] rounded-md mb-4" />
          <div className="flex gap-4">
            <div className="h-4 w-24 bg-[#f4f4f5] dark:bg-white/[0.06] rounded-md" />
            <div className="h-4 w-24 bg-[#f4f4f5] dark:bg-white/[0.06] rounded-md" />
          </div>
        </div>

        {/* Snippets grid skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-64 rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-[#f4f4f5] dark:bg-[#0f0f10]"
            />
          ))}
        </div>
      </div>
    );
  }

  if (error && !collection) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-red-50/70 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-[#dc2626] dark:text-[#e5484d] px-6 py-4 rounded-xl flex items-center justify-between">
          <span className="text-sm">{error}</span>
          <Link to="/collections" className="btn-secondary text-xs">
            Back to collections
          </Link>
        </div>
      </div>
    );
  }

  if (!collection) return null;

  const isOwner = user && collection.owner && (collection.owner._id || collection.owner).toString() === user._id?.toString();

  const getCollectionStats = () => {
    const validSnippets = (collection.snippets || []).filter(Boolean);
    if (validSnippets.length === 0) {
      return { languages: {}, totalViews: 0, totalForks: 0 };
    }

    const languages = {};
    let totalViews = 0;
    let totalForks = 0;

    validSnippets.forEach((snippet) => {
      if (snippet.language) {
        languages[snippet.language] = (languages[snippet.language] || 0) + 1;
      }
      totalViews += snippet.views || 0;
      totalForks += snippet.forkCount || 0;
    });

    return { languages, totalViews, totalForks };
  };

  const stats = getCollectionStats();
  const validSnippets = (collection.snippets || []).filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Back button */}
      <Link
        to="/collections"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white mb-4 transition-colors duration-150"
      >
        <FiArrowLeft className="w-4 h-4" /> Back to collections
      </Link>

      {/* Collection Header card */}
      <div className="bg-white dark:bg-[#0f0f10] rounded-2xl p-6 mb-8 border border-black/[0.08] dark:border-white/[0.1]">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2.5 mb-2">
              <FiFolder className="w-5 h-5 text-[#7E3BED] dark:text-[#C6FF34] shrink-0" />
              <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-black dark:text-white">
                {collection.name}
              </h1>
            </div>
            {collection.description && (
              <p className="text-zinc-600 dark:text-zinc-300 text-sm sm:text-base mb-4 leading-relaxed">
                {collection.description}
              </p>
            )}
            <div className="flex items-center text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 flex-wrap gap-x-3 gap-y-1">
              <span>By <span className="font-medium text-black dark:text-white">{collection.owner?.username || 'Unknown'}</span></span>
              <span>·</span>
              <span className="font-mono tabular-nums">{validSnippets.length} {validSnippets.length === 1 ? 'snippet' : 'snippets'}</span>
              {stats.totalViews > 0 && (
                <>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                    <FiEye className="w-3.5 h-3.5" />
                    {stats.totalViews} views
                  </span>
                </>
              )}
              {stats.totalForks > 0 && (
                <>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                    <FiGitBranch className="w-3.5 h-3.5" />
                    {stats.totalForks} forks
                  </span>
                </>
              )}
            </div>

            {Object.keys(stats.languages).length > 0 && (
              <div className="mt-4 pt-3 border-t border-black/[0.08] dark:border-white/[0.08]">
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">Languages</div>
                <div className="flex flex-wrap gap-1.5">
                  {Object.entries(stats.languages)
                    .sort((a, b) => b[1] - a[1])
                    .map(([lang, count]) => (
                      <span
                        key={lang}
                        className="text-xs font-mono tabular-nums text-zinc-600 dark:text-zinc-400 capitalize"
                      >
                        {lang} ({count})
                      </span>
                    ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 self-start shrink-0">
            <span
              className={`px-2.5 py-1 text-xs font-medium rounded-md ${
                collection.isPublic
                  ? 'bg-emerald-50 dark:bg-emerald-950/30 text-[#16a34a] dark:text-[#4cc38a]'
                  : 'bg-[#f4f4f5] dark:bg-[#141415] text-zinc-600 dark:text-zinc-400'
              }`}
            >
              {collection.isPublic ? 'Public' : 'Private'}
            </span>
            {isOwner && (
              <button
                type="button"
                onClick={() => setShowDeleteModal(true)}
                className="px-3 py-1.5 bg-red-50/80 dark:bg-red-950/30 text-[#dc2626] dark:text-[#e5484d] border border-red-200 dark:border-red-900/50 rounded-lg hover:bg-red-100 dark:hover:bg-red-950/50 text-xs font-medium flex items-center gap-1.5 transition-colors duration-150"
              >
                <FiTrash2 className="w-3.5 h-3.5" />
                Delete
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Snippet Grid or Empty State */}
      {validSnippets.length > 0 ? (
        <div>
          <h2 className="text-lg font-medium text-black dark:text-white mb-4 tabular-nums">
            Snippets ({validSnippets.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
            {validSnippets.map((snippet) => (
              <div key={snippet._id} className="flex flex-col">
                <div className="flex-1">
                  <SnippetCard snippet={snippet} />
                </div>
                {isOwner && (
                  <div className="mt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleRemoveSnippet(snippet._id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#dc2626] dark:text-[#e5484d] bg-red-50/80 dark:bg-red-950/20 hover:bg-red-100 dark:hover:bg-red-950/40 border border-red-200 dark:border-red-900/40 rounded-lg transition-colors duration-150"
                    >
                      <FiTrash2 className="w-3.5 h-3.5" />
                      Remove from collection
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-16 bg-white dark:bg-[#0f0f10] rounded-2xl border border-black/[0.08] dark:border-white/[0.1]">
          <div className="flex justify-center mb-4">
            <FiFolder className="w-10 h-10 text-zinc-300 dark:text-zinc-600" strokeWidth={1.5} />
          </div>
          <p className="text-black dark:text-white font-medium text-base mb-1">This collection is empty</p>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-6">
            Add snippets to this collection from any snippet card.
          </p>
          <Link to="/" className="btn-primary text-xs">
            Browse snippets
          </Link>
        </div>
      )}

      {/* Delete Collection In-App Modal */}
      {showDeleteModal && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in"
          onClick={() => setShowDeleteModal(false)}
        >
          <div
            className="bg-white dark:bg-[#0f0f10] border border-black/[0.08] dark:border-white/[0.12] rounded-2xl p-6 max-w-md w-full shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:shadow-none animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-4 text-[#dc2626] dark:text-[#e5484d]">
              <div className="w-10 h-10 rounded-xl bg-red-50/80 dark:bg-red-950/30 flex items-center justify-center shrink-0">
                <FiAlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-base font-medium text-black dark:text-white">
                Delete collection?
              </h3>
            </div>
            <p className="text-zinc-600 dark:text-zinc-300 text-sm mb-6 leading-relaxed">
              Are you sure you want to delete <span className="font-medium text-black dark:text-white">{collection.name}</span>? Snippets inside this collection will not be deleted.
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                className="btn-secondary text-xs px-4 py-2"
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteConfirm}
                disabled={deleting}
                className="px-4 py-2 bg-[#dc2626] hover:bg-red-700 text-white rounded-lg text-xs font-medium transition-colors duration-150 disabled:opacity-50"
              >
                {deleting ? 'Deleting...' : 'Delete collection'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CollectionDetail;
