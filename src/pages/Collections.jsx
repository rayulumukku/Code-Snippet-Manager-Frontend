import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { collectionsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { hasProfanity } from '../utils/profanityFilter';
import { FiFolder, FiPlus, FiSearch, FiTrash2, FiAlertTriangle, FiX } from 'react-icons/fi';

const Collections = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [collections, setCollections] = useState([]);
  const [filteredCollections, setFilteredCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newCollection, setNewCollection] = useState({ name: '', description: '', isPublic: false });
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPublic, setFilterPublic] = useState('all');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    document.title = 'Collections | Code Snippet Manager';
  }, []);

  const fetchCollections = useCallback(async () => {
    try {
      const response = await collectionsAPI.getAll();
      setCollections(response.data || []);
      setFilteredCollections(response.data || []);
    } catch (error) {
      toast.error('Failed to load collections');
      console.error('Error fetching collections:', error);
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchCollections();
  }, [user, navigate, fetchCollections]);

  useEffect(() => {
    let filtered = collections;

    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (collection) =>
          collection.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          collection.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filterPublic === 'public') {
      filtered = filtered.filter((collection) => collection.isPublic);
    } else if (filterPublic === 'private') {
      filtered = filtered.filter((collection) => !collection.isPublic);
    }

    setFilteredCollections(filtered);
  }, [searchQuery, filterPublic, collections]);

  const handleCreate = async (e) => {
    e.preventDefault();

    if (hasProfanity(newCollection.name) || hasProfanity(newCollection.description)) {
      toast.error('Profanity detected in name or description. Please use appropriate language.');
      return;
    }

    try {
      await collectionsAPI.create(newCollection);
      toast.success('Collection created successfully!');
      setShowModal(false);
      setNewCollection({ name: '', description: '', isPublic: false });
      fetchCollections();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create collection');
      console.error('Error creating collection:', error);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeleting(true);

    try {
      await collectionsAPI.delete(deleteTarget._id);
      toast.success('Collection deleted successfully');
      setDeleteTarget(null);
      fetchCollections();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete collection');
      console.error('Error deleting collection:', error);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-black dark:text-white">
            Collections
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1 text-sm sm:text-base">
            Organize your code snippets into folders for access and sharing
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="btn-primary self-start sm:self-center shrink-0 flex items-center gap-2 px-4 py-2 text-sm"
        >
          <FiPlus className="w-4 h-4" />
          Create collection
        </button>
      </div>

      {/* Search & Filter Controls */}
      <div className="mb-8 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
            <FiSearch className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search collections"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#fafafa] dark:bg-[#0a0a0a] border border-black/[0.1] dark:border-white/[0.12] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E3BED]/40 dark:focus-visible:ring-[#C6FF34]/40 focus-visible:border-[#7E3BED] dark:focus-visible:border-[#C6FF34] text-black dark:text-white transition-[border-color,box-shadow] duration-150 text-sm placeholder-zinc-400"
          />
        </div>
        <div className="flex items-center gap-1 p-1 bg-[#f4f4f5] dark:bg-[#0a0a0a] border border-black/[0.08] dark:border-white/[0.08] rounded-lg self-start sm:self-center">
          {['all', 'public', 'private'].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilterPublic(f)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-colors duration-150 ${
                filterPublic === f
                  ? 'bg-[#7E3BED] text-white dark:bg-[#C6FF34] dark:text-black'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-48 rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-[#f4f4f5] dark:bg-[#0f0f10]"
            />
          ))}
        </div>
      ) : collections.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-[#0f0f10] rounded-2xl border border-black/[0.08] dark:border-white/[0.1]">
          <div className="flex justify-center text-zinc-300 dark:text-zinc-600 mb-4">
            <FiFolder className="w-10 h-10" strokeWidth={1.5} />
          </div>
          <p className="text-black dark:text-white text-base font-medium mb-1">No collections yet</p>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-6 max-w-sm mx-auto">
            Create collections to organize your code snippets into folders.
          </p>
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="btn-primary text-xs px-4 py-2"
          >
            Create your first collection
          </button>
        </div>
      ) : filteredCollections.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-[#0f0f10] rounded-2xl border border-black/[0.08] dark:border-white/[0.1]">
          <p className="text-black dark:text-white text-base font-medium">No collections match your search</p>
          <button
            type="button"
            onClick={() => { setSearchQuery(''); setFilterPublic('all'); }}
            className="btn-secondary text-xs mt-3 px-4 py-2"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
          {filteredCollections.map((collection) => {
            const validSnippets = (collection.snippets || []).filter(Boolean);
            const snippetCount = validSnippets.length;
            const isOwner = Boolean(user && (collection.owner?._id || collection.owner)?.toString() === user._id?.toString());

            return (
              <div
                key={collection._id}
                className="group bg-white dark:bg-[#0f0f10] rounded-2xl card-hover border border-black/[0.08] dark:border-white/[0.1] p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <FiFolder className="w-4 h-4 text-[#7E3BED] dark:text-[#C6FF34] shrink-0" />
                    <Link to={`/collections/${collection._id}`} className="flex-1 min-w-0">
                      <h3 className="text-base font-medium text-black dark:text-white group-hover:text-[#7E3BED] dark:group-hover:text-[#C6FF34] transition-colors duration-150 truncate">
                        {collection.name}
                      </h3>
                    </Link>
                  </div>
                  {collection.description && (
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4 line-clamp-2 leading-relaxed">
                      {collection.description}
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-black/[0.08] dark:border-white/[0.08] flex items-center justify-between gap-2 mt-auto">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                      {snippetCount} {snippetCount === 1 ? 'snippet' : 'snippets'}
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

                  {isOwner && (
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(collection)}
                      className="text-[#dc2626] dark:text-[#e5484d] text-xs font-medium flex items-center gap-1 px-2 py-1 rounded-md hover:bg-red-50/80 dark:hover:bg-red-950/30 transition-colors duration-150"
                      title="Delete Collection"
                    >
                      <FiTrash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create Collection In-App Modal */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white dark:bg-[#0f0f10] border border-black/[0.08] dark:border-white/[0.12] rounded-2xl p-6 max-w-md w-full shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:shadow-none animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-medium text-black dark:text-white">Create collection</h2>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-black dark:hover:text-white hover:bg-[#f4f4f5] dark:hover:bg-[#1a1a1a] transition-colors duration-150"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="React Custom Hooks"
                  value={newCollection.name}
                  onChange={(e) =>
                    setNewCollection({ ...newCollection, name: e.target.value })
                  }
                  className="input-style text-sm py-2"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Description
                </label>
                <textarea
                  value={newCollection.description}
                  onChange={(e) =>
                    setNewCollection({ ...newCollection, description: e.target.value })
                  }
                  placeholder="What code snippets belong in this collection"
                  rows="3"
                  className="input-style text-sm resize-none"
                />
              </div>
              <div className="flex items-center justify-between p-3.5 bg-[#fafafa] dark:bg-[#0a0a0a] rounded-xl border border-black/[0.08] dark:border-white/[0.1]">
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    id="isPublic"
                    checked={newCollection.isPublic}
                    onChange={(e) =>
                      setNewCollection({ ...newCollection, isPublic: e.target.checked })
                    }
                    className="h-4 w-4 accent-[#7E3BED] dark:accent-[#C6FF34] rounded cursor-pointer"
                  />
                  <label htmlFor="isPublic" className="text-xs font-medium text-black dark:text-white cursor-pointer">
                    {newCollection.isPublic ? 'Public collection' : 'Private collection'}
                  </label>
                </div>
                <span
                  className={`px-2 py-0.5 text-[11px] font-medium rounded-md ${
                    newCollection.isPublic
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 text-[#16a34a] dark:text-[#4cc38a]'
                      : 'bg-[#f4f4f5] dark:bg-[#141415] text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {newCollection.isPublic ? 'Public' : 'Private'}
                </span>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="btn-secondary text-xs px-4 py-2"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary text-xs px-5 py-2"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Collection Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in"
          onClick={() => setDeleteTarget(null)}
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
              Are you sure you want to delete <span className="font-medium text-black dark:text-white">{deleteTarget.name}</span>? Snippets inside will remain safe.
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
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

export default Collections;
