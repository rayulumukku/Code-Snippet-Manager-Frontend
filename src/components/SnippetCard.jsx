import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { snippetsAPI, collectionsAPI, pinnedAPI } from '../services/api';
import { useState, useEffect, useRef } from 'react';
import { useToast } from '../context/ToastContext';
import LazySyntaxHighlighter from './LazySyntaxHighlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useIntersectionObserver } from '../utils/useIntersectionObserver';
import TagChip from './TagChip';
import FavoriteButton from './FavoriteButton';
import PinnedBadge, { PinIcon } from './PinnedBadge';
import { FiFolder } from 'react-icons/fi';

const SnippetCard = ({ snippet, onDeleted, onUpdated, onLikeToggled, onTagClick }) => {
  const codePreview = snippet.code ? snippet.code.substring(0, 150) : '';
  const { user, isFavorited, toggleFavoriteId } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [forking, setForking] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [liking, setLiking] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showAddToCollection, setShowAddToCollection] = useState(false);
  const [userCollections, setUserCollections] = useState([]);
  const [addingToCollection, setAddingToCollection] = useState(false);

  const containerRef = useRef(null);
  const isIntersecting = useIntersectionObserver(containerRef, { triggerOnce: true });

  const authorId = snippet.author?._id || snippet.author;
  const isOwner = user && authorId && authorId.toString() === user._id?.toString();

  useEffect(() => {
    if (showAddToCollection && user) {
      collectionsAPI.getAll()
        .then(r => setUserCollections(r.data.filter(c => c.owner?._id === user?._id)))
        .catch(console.error);
    }
  }, [showAddToCollection, user]);

  const handleCopy = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy');
    }
  };

  const handleDelete = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!window.confirm('Delete this snippet? This cannot be undone.')) return;
    setDeleting(true);
    try {
      await snippetsAPI.delete(snippet._id);
      onDeleted?.(snippet._id);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete');
    } finally {
      setDeleting(false);
    }
  };

  const handleTogglePublic = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setUpdating(true);
    try {
      const res = await snippetsAPI.update(snippet._id, { isPublic: !snippet.isPublic });
      onUpdated?.(res.data);
      toast.success(res.data.isPublic ? 'Snippet is now public' : 'Snippet is now private');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update');
    } finally {
      setUpdating(false);
    }
  };

  const handleFork = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) { navigate('/login'); return; }
    if (isOwner || !snippet.isPublic) return;
    setForking(true);
    try {
      const res = await snippetsAPI.fork(snippet._id);
      toast.success('Snippet forked! Redirecting to editor...');
      setTimeout(() => navigate(`/snippets/${res.data._id}/edit`), 800);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to fork');
    } finally {
      setForking(false);
    }
  };

  const handleLike = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) { navigate('/login'); return; }
    setLiking(true);
    try {
      if (snippet.isLiked) {
        const res = await snippetsAPI.unlike(snippet._id);
        onLikeToggled?.(snippet._id, false, res.data.likeCount);
      } else {
        const res = await snippetsAPI.like(snippet._id);
        onLikeToggled?.(snippet._id, true, res.data.likeCount);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update like');
    } finally {
      setLiking(false);
    }
  };

  const handleAddToCollection = async (collectionId, e) => {
    e.preventDefault();
    e.stopPropagation();
    setAddingToCollection(true);
    try {
      await collectionsAPI.addSnippet(collectionId, snippet._id);
      setShowAddToCollection(false);
      toast.success('Added to collection!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add to collection');
    } finally {
      setAddingToCollection(false);
    }
  };

  const handleTogglePin = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isOwner) return;
    try {
      if (snippet.isPinned) {
        const res = await pinnedAPI.unpin(snippet._id);
        onUpdated?.(res.data.snippet);
        toast.success('Snippet unpinned');
      } else {
        const res = await pinnedAPI.pin(snippet._id);
        onUpdated?.(res.data.snippet);
        toast.success('Snippet pinned!');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update pin status');
    }
  };

  return (
    <div className="group bg-white dark:bg-[#0f0f10] border border-black/[0.08] dark:border-white/[0.1] rounded-2xl card-hover overflow-hidden animate-fade-in">
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-2.5">
          <Link to={`/snippets/${snippet._id}`} className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-base font-medium text-black dark:text-white group-hover:text-[#7E3BED] dark:group-hover:text-[#C6FF34] transition-colors duration-150 truncate">
                {snippet.title}
              </h3>
              {snippet.isPinned && !isOwner && <PinnedBadge />}
            </div>
          </Link>
          <div className="flex items-center gap-1.5 shrink-0">
            {isOwner && (
              <>
                <button
                  onClick={handleTogglePin}
                  className={`group/pinbtn relative p-1.5 rounded-md transition-colors duration-150 ${
                    snippet.isPinned
                      ? 'text-[#7E3BED] dark:text-[#C6FF34] hover:bg-[#f4f4f5] dark:hover:bg-[#1a1a1a]'
                      : 'text-zinc-400 hover:text-[#7E3BED] dark:hover:text-[#C6FF34] hover:bg-[#f4f4f5] dark:hover:bg-[#1a1a1a]'
                  }`}
                  title={snippet.isPinned ? 'Unpin' : 'Pin'}
                  aria-label={snippet.isPinned ? 'Unpin' : 'Pin'}
                >
                  <PinIcon className={`w-3.5 h-3.5 ${snippet.isPinned ? 'rotate-45' : ''}`} filled={snippet.isPinned} />
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute top-full right-0 mt-1.5 px-2 py-0.5 rounded-md bg-black dark:bg-white text-white dark:text-black text-[11px] font-medium whitespace-nowrap opacity-0 group-hover/pinbtn:opacity-100 transition-opacity duration-150 z-20"
                  >
                    {snippet.isPinned ? 'Unpin' : 'Pin'}
                  </span>
                </button>
                <button
                  onClick={handleTogglePublic}
                  disabled={updating}
                  className="p-1.5 rounded-md bg-[#f4f4f5] dark:bg-[#1a1a1a] hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 disabled:opacity-50 transition-colors duration-150"
                  title={snippet.isPublic ? 'Make Private' : 'Make Public'}
                >
                  {snippet.isPublic ? (
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path d="M17 8l4 4-4 4M3 12h18" /><path d="M3 6h7m0 12H3" /></svg>
                  ) : (
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><rect x={3} y={11} width={18} height={11} rx={2} /><path d="M7 11V7a5 5 0 0110 0v4" /></svg>
                  )}
                </button>
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="p-1.5 rounded-md bg-red-50/80 dark:bg-red-950/30 hover:bg-red-100 dark:hover:bg-red-900/40 text-[#dc2626] dark:text-[#e5484d] disabled:opacity-50 transition-colors duration-150"
                  title="Delete"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                    <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6M14 11v6" /><path d="M9 6V4h6v2" />
                  </svg>
                </button>
              </>
            )}
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 capitalize">
              {snippet.language}
            </span>
          </div>
        </div>

        {/* Description */}
        {snippet.description && (
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3 line-clamp-2 leading-relaxed">{snippet.description}</p>
        )}

        {/* Code preview */}
        <div ref={containerRef} className="relative rounded-lg overflow-hidden border border-black/[0.08] dark:border-white/[0.08] mb-4 group/code min-h-[90px]">
          {isIntersecting ? (
            <LazySyntaxHighlighter
              language={snippet.language === 'other' ? 'text' : snippet.language}
              style={oneDark}
              customStyle={{ margin: 0, borderRadius: '0.5rem', fontSize: '0.75rem', maxHeight: '120px', overflow: 'hidden' }}
              showLineNumbers={false}
            >
              {codePreview}
            </LazySyntaxHighlighter>
          ) : (
            <pre
              className="font-mono text-xs p-4 bg-[#0a0a0a] text-zinc-300 rounded-lg overflow-hidden leading-relaxed whitespace-pre font-normal select-none"
              style={{ margin: 0, borderRadius: '0.5rem', fontSize: '0.75rem', maxHeight: '120px', overflow: 'hidden' }}
            >
              <code>{codePreview}</code>
            </pre>
          )}
          <button
            onClick={handleCopy}
            className="absolute top-2 right-2 p-1.5 bg-zinc-800/90 hover:bg-zinc-700 text-white rounded-md opacity-0 group-hover/code:opacity-100 transition-opacity duration-150"
            title="Copy"
          >
            {copied
              ? <svg className="w-3.5 h-3.5 text-[#4cc38a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
              : <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><rect x={9} y={9} width={13} height={13} rx={2} /><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" /></svg>
            }
          </button>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
            {/* Author */}
            <span className="flex items-center gap-1.5">
              <div className="w-5 h-5 rounded-full bg-[#7E3BED] dark:bg-[#C6FF34] flex items-center justify-center text-white dark:text-black text-[10px] font-medium">
                {snippet.author?.username?.slice(0, 1).toUpperCase() || '?'}
              </div>
              <span className="text-zinc-700 dark:text-zinc-300">{snippet.author?.username || 'Unknown'}</span>
            </span>
            {/* Views */}
            {snippet.views > 0 && (
              <span className="flex items-center gap-1 font-mono tabular-nums text-[11px]">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx={12} cy={12} r={3} /></svg>
                {snippet.views}
              </span>
            )}
            {/* Forks */}
            {snippet.forkCount > 0 && (
              <span className="flex items-center gap-1 font-mono tabular-nums text-[11px]">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><circle cx={18} cy={18} r={3} /><circle cx={6} cy={6} r={3} /><circle cx={18} cy={6} r={3} /><path d="M6 9v3a3 3 0 003 3h6" /><path d="M18 9v3" /></svg>
                {snippet.forkCount}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1">
            {/* Favorite button */}
            <FavoriteButton
              snippetId={snippet._id}
              initialFavorited={
                snippet.isFavorited !== undefined
                  ? Boolean(snippet.isFavorited)
                  : Boolean(isFavorited?.(snippet._id))
              }
              initialCount={snippet.favoriteCount || 0}
              onToggle={(id, nextFav) => toggleFavoriteId?.(id, nextFav)}
              size="sm"
            />

            {/* Like button */}
            <button
              onClick={handleLike}
              disabled={liking}
              className={`flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium transition-colors duration-150 ${
                snippet.isLiked
                  ? 'bg-red-50/80 dark:bg-red-950/30 text-[#dc2626] dark:text-[#e5484d]'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-[#dc2626] dark:hover:text-[#e5484d] hover:bg-[#f4f4f5] dark:hover:bg-[#1a1a1a]'
              }`}
              title={snippet.isLiked ? 'Unlike' : 'Like'}
            >
              <svg className="w-3.5 h-3.5" fill={snippet.isLiked ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {snippet.likeCount > 0 && <span className="font-mono tabular-nums">{snippet.likeCount}</span>}
            </button>

            {/* Fork */}
            {!isOwner && snippet.isPublic && user && (
              <button
                onClick={handleFork}
                disabled={forking}
                className="flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-[#f4f4f5] dark:hover:bg-[#1a1a1a] transition-colors duration-150"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><circle cx={18} cy={18} r={3} /><circle cx={6} cy={6} r={3} /><circle cx={18} cy={6} r={3} /><path d="M6 9v3a3 3 0 003 3h6" /><path d="M18 9v3" /></svg>
                {forking ? '...' : 'Fork'}
              </button>
            )}

            {/* Add to collection */}
            {user && (
              <button
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); setShowAddToCollection(true); }}
                className="flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-[#f4f4f5] dark:hover:bg-[#1a1a1a] transition-colors duration-150"
                title="Add to Collection"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><line x1={12} y1={5} x2={12} y2={19} /><line x1={5} y1={12} x2={19} y2={12} /></svg>
              </button>
            )}

            {/* Visibility badge */}
            <span className={`text-[11px] font-medium ${snippet.isPublic ? 'text-[#16a34a] dark:text-[#4cc38a]' : 'text-zinc-500 dark:text-zinc-400'}`}>
              {snippet.isPublic ? 'Public' : 'Private'}
            </span>
          </div>
        </div>

        {/* Tags */}
        {snippet.tags?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {snippet.tags.slice(0, 4).map((tag, i) => (
              <TagChip
                key={i}
                tag={tag}
                onClick={onTagClick ? () => onTagClick(tag) : () => navigate(`/search?tags=${encodeURIComponent(tag)}`)}
                size="sm"
              />
            ))}
            {snippet.tags.length > 4 && (
              <span className="text-xs px-2 py-0.5 font-mono tabular-nums rounded-md bg-[#f4f4f5] dark:bg-[#141415] text-zinc-500 dark:text-zinc-400 border border-black/[0.08] dark:border-white/[0.08]">
                +{snippet.tags.length - 4}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Add to Collection modal */}
      {showAddToCollection && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in"
          onClick={() => setShowAddToCollection(false)}
        >
          <div
            className="glass-strong rounded-2xl p-6 max-w-md w-full shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:shadow-none animate-scale-in"
            onClick={e => e.stopPropagation()}
          >
            <h2 className="text-lg font-medium text-black dark:text-white mb-4">Add to collection</h2>
            {userCollections.length === 0 ? (
              <div className="text-center py-8">
                <div className="flex justify-center text-zinc-400 mb-3">
                  <FiFolder className="w-10 h-10" strokeWidth={1.5} />
                </div>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-4">No collections yet.</p>
                <Link
                  to="/collections"
                  onClick={e => { e.stopPropagation(); setShowAddToCollection(false); }}
                  className="btn-primary text-sm"
                >
                  Create collection
                </Link>
              </div>
            ) : (
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {userCollections
                  .filter(c => snippet.isPublic || !c.isPublic)
                  .map(c => {
                    const inCollection = c.snippets?.some(s => (typeof s === 'object' ? s._id : s) === snippet._id);
                    return (
                      <button
                        key={c._id}
                        onClick={e => !inCollection && handleAddToCollection(c._id, e)}
                        disabled={inCollection || addingToCollection}
                        className={`w-full text-left p-3 rounded-lg border transition-colors duration-150 ${
                          inCollection
                            ? 'border-black/[0.08] dark:border-white/[0.08] bg-[#f4f4f5] dark:bg-[#141415] cursor-not-allowed opacity-60'
                            : 'border-black/[0.08] dark:border-white/[0.1] hover:border-[#7E3BED] dark:hover:border-[#C6FF34]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium text-sm text-black dark:text-white">{c.name}</div>
                            <div className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400 mt-0.5">{c.snippets?.length || 0} snippets</div>
                          </div>
                          {inCollection && <span className="text-[#16a34a] dark:text-[#4cc38a] text-xs font-medium">Added</span>}
                        </div>
                      </button>
                    );
                  })}
              </div>
            )}
            <div className="flex justify-end mt-4">
              <button onClick={() => setShowAddToCollection(false)} className="btn-secondary text-sm">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SnippetCard;
