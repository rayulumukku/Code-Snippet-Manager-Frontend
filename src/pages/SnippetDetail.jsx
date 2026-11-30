import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { snippetsAPI, collectionsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import CodeExecutor from '../components/CodeExecutor';
import TagChip from '../components/TagChip';
import FavoriteButton from '../components/FavoriteButton';
import PinnedBadge from '../components/PinnedBadge';
import VersionHistoryDrawer from '../components/VersionHistoryDrawer';
import ExportModal from '../components/ExportModal';
import CheatSheetModal from '../components/CheatSheetModal';
import CodeMetricsModal from '../components/CodeMetricsModal';
import StudentQuizModal from '../components/StudentQuizModal';
import ShareEmbedModal from '../components/ShareEmbedModal';
import { FiFrown, FiFolder, FiGlobe, FiLock, FiGitBranch, FiDownload, FiBookOpen, FiActivity, FiAward, FiShare2 } from 'react-icons/fi';

const SnippetDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();

  const [snippet, setSnippet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [forking, setForking] = useState(false);
  const [liking, setLiking] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showAddToCollection, setShowAddToCollection] = useState(false);
  const [userCollections, setUserCollections] = useState([]);
  const [addingToCollection, setAddingToCollection] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [cheatSheetOpen, setCheatSheetOpen] = useState(false);
  const [metricsOpen, setMetricsOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    document.title = snippet ? `${snippet.title} | Code Snippet Manager` : 'Snippet | Code Snippet Manager';
  }, [snippet]);

  const fetchSnippet = useCallback(async () => {
    try {
      const res = await snippetsAPI.getById(id);
      setSnippet(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load snippet');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchSnippet();
  }, [fetchSnippet]);

  useEffect(() => {
    if (showAddToCollection && user) {
      collectionsAPI.getAll()
        .then(r => setUserCollections(r.data.filter(c => c.owner?._id === user?._id)))
        .catch(console.error);
    }
  }, [showAddToCollection, user]);

  const handleDelete = async () => {
    if (!window.confirm('Delete this snippet? This cannot be undone.')) return;
    try {
      await snippetsAPI.delete(id);
      toast.success('Snippet deleted');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete');
    }
  };

  const handleFork = async () => {
    if (!user) { navigate('/login'); return; }
    setForking(true);
    try {
      const res = await snippetsAPI.fork(id);
      toast.success('Snippet forked! Opening editor...');
      setTimeout(() => navigate(`/snippets/${res.data._id}/edit`), 800);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to fork');
    } finally {
      setForking(false);
    }
  };

  const handleLike = async () => {
    if (!user) { navigate('/login'); return; }
    setLiking(true);
    try {
      if (snippet.isLiked) {
        const res = await snippetsAPI.unlike(id);
        setSnippet(s => ({ ...s, isLiked: false, likeCount: res.data.likeCount }));
      } else {
        const res = await snippetsAPI.like(id);
        setSnippet(s => ({ ...s, isLiked: true, likeCount: res.data.likeCount }));
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update like');
    } finally {
      setLiking(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy code');
    }
  };

  const handleAddToCollection = async (collectionId) => {
    setAddingToCollection(true);
    try {
      await collectionsAPI.addSnippet(collectionId, id);
      setShowAddToCollection(false);
      toast.success('Added to collection!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add to collection');
    } finally {
      setAddingToCollection(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-black">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-[#7E3BED] dark:border-[#C6FF34] border-t-transparent dark:border-t-transparent rounded-full animate-spin" />
          <p className="text-zinc-500 dark:text-zinc-400 text-sm">Loading snippet</p>
        </div>
      </div>
    );
  }

  if (error || !snippet) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center animate-fade-in">
        <div className="flex justify-center text-zinc-400 mb-4">
          <FiFrown className="w-12 h-12" strokeWidth={1.5} />
        </div>
        <h2 className="text-xl font-medium text-black dark:text-white mb-2">Snippet not found</h2>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-6">{error || 'This snippet may have been deleted or is private.'}</p>
        <Link to="/" className="btn-primary text-sm">← Back to home</Link>
      </div>
    );
  }

  const authorId = snippet.author?._id || snippet.author;
  const isOwner = user && authorId && authorId.toString() === user._id?.toString();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Back */}
      <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white mb-6 transition-colors duration-150 group">
        <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-150" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
        Back
      </button>

      {/* Main card */}
      <div className="bg-white dark:bg-[#0f0f10] border border-black/[0.08] dark:border-white/[0.1] rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2.5 mb-3">
                <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-black dark:text-white leading-tight">
                  {snippet.title}
                </h1>
                {snippet.isPinned && <PinnedBadge size="md" />}
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-500 dark:text-zinc-400">
                <span className="flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300">
                  <div className="w-6 h-6 rounded-full bg-[#7E3BED] dark:bg-[#C6FF34] flex items-center justify-center text-white dark:text-black text-[11px] font-medium">
                    {snippet.author?.username?.slice(0, 1).toUpperCase() || '?'}
                  </div>
                  {snippet.author?.username || 'Unknown'}
                </span>
                <span className="flex items-center gap-1.5 font-mono tabular-nums text-xs">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx={12} cy={12} r={3} /></svg>
                  {snippet.views} views
                </span>
                {snippet.forkCount > 0 && (
                  <span className="flex items-center gap-1.5 font-mono tabular-nums text-xs">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><circle cx={18} cy={18} r={3} /><circle cx={6} cy={6} r={3} /><circle cx={18} cy={6} r={3} /><path d="M6 9v3a3 3 0 003 3h6" /><path d="M18 9v3" /></svg>
                    {snippet.forkCount} forks
                  </span>
                )}
                {snippet.forkedFrom && (
                  <Link to={`/snippets/${snippet.forkedFrom._id}`} className="text-[#7E3BED] dark:text-[#C6FF34] hover:underline text-xs font-medium">
                    Forked from {snippet.forkedFrom.title}
                  </Link>
                )}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Favorite Button */}
              <FavoriteButton
                snippetId={id}
                initialFavorited={Boolean(snippet.isFavorited)}
                initialCount={snippet.favoriteCount || 0}
                size="md"
              />

              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md ${
                snippet.isPublic
                  ? 'bg-emerald-50 dark:bg-emerald-950/30 text-[#16a34a] dark:text-[#4cc38a] border border-emerald-200 dark:border-emerald-900/50'
                  : 'bg-[#f4f4f5] dark:bg-[#141415] text-zinc-600 dark:text-zinc-400 border border-black/[0.08] dark:border-white/[0.1]'
              }`}>
                {snippet.isPublic ? <FiGlobe className="w-3.5 h-3.5" /> : <FiLock className="w-3.5 h-3.5" />}
                {snippet.isPublic ? 'Public' : 'Private'}
              </span>
              <span className="lang-badge capitalize">{snippet.language}</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Description */}
          {snippet.description && (
            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed whitespace-pre-wrap text-sm sm:text-base">{snippet.description}</p>
          )}

          {/* Tags */}
          {snippet.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {snippet.tags.map((tag, i) => (
                <TagChip
                  key={i}
                  tag={tag}
                  onClick={() => navigate(`/search?tags=${encodeURIComponent(tag)}`)}
                  size="md"
                />
              ))}
            </div>
          )}

          {/* Code block */}
          <div className="relative rounded-xl overflow-hidden border border-black/[0.08] dark:border-white/[0.1] group/code">
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#141415] border-b border-white/[0.08]">
              <span className="text-xs text-zinc-400 font-mono capitalize">{snippet.language}</span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors duration-150"
              >
                {copied ? (
                  <>
                    <svg className="w-3.5 h-3.5 text-[#4cc38a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    <span className="text-[#4cc38a]">Copied</span>
                  </>
                ) : (
                  <>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><rect x={9} y={9} width={13} height={13} rx={2} /><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" /></svg>
                    Copy
                  </>
                )}
              </button>
            </div>
            <SyntaxHighlighter
              language={snippet.language === 'other' ? 'text' : snippet.language}
              style={oneDark}
              showLineNumbers
              customStyle={{ margin: 0, borderRadius: '0 0 0.75rem 0.75rem', fontSize: '0.8125rem' }}
            >
              {snippet.code}
            </SyntaxHighlighter>
          </div>

          {/* Code executor */}
          <CodeExecutor code={snippet.code} language={snippet.language} />

          {/* Footer actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-4 border-t border-black/[0.08] dark:border-white/[0.08] gap-4">
            <div className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
              Created {new Date(snippet.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
              {snippet.updatedAt !== snippet.createdAt && (
                <span> · Updated {new Date(snippet.updatedAt).toLocaleDateString()}</span>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {/* Like */}
              <button
                onClick={handleLike}
                disabled={liking}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors duration-150 ${
                  snippet.isLiked
                    ? 'bg-red-50/80 dark:bg-red-950/30 text-[#dc2626] dark:text-[#e5484d] border border-red-200 dark:border-red-900/50'
                    : 'btn-secondary text-xs py-2 px-3'
                }`}
              >
                <svg className="w-4 h-4" fill={snippet.isLiked ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {snippet.isLiked ? 'Liked' : 'Like'}
                {snippet.likeCount > 0 && <span className="font-mono tabular-nums ml-0.5">{snippet.likeCount}</span>}
              </button>

              {/* Version History Button */}
              <button
                type="button"
                onClick={() => setHistoryOpen(true)}
                className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5"
                title="View Version History & Line Diffs"
              >
                <FiGitBranch className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                Version history
              </button>

              {/* 1-Click Export Suite */}
              <button
                type="button"
                onClick={() => setExportOpen(true)}
                className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5"
                title="Export or download snippet"
              >
                <FiDownload className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                Export
              </button>

              {/* Developer & Student Cheat Sheet */}
              <button
                type="button"
                onClick={() => setCheatSheetOpen(true)}
                className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5"
                title="Quick syntax & Big-O cheat sheet"
              >
                <FiBookOpen className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                Cheat sheet
              </button>

              {/* Code Complexity & Metrics */}
              <button
                type="button"
                onClick={() => setMetricsOpen(true)}
                className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5"
                title="Code health, branching & cyclomatic complexity metrics"
              >
                <FiActivity className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                Metrics
              </button>

              {/* Student Practice & Quiz Mode */}
              <button
                type="button"
                onClick={() => setQuizOpen(true)}
                className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5"
                title="Student active-recall practice & quiz"
              >
                <FiAward className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                Quiz me
              </button>

              {/* Share & Embed Modal */}
              <button
                type="button"
                onClick={() => setShareOpen(true)}
                className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5"
                title="Share link, responsive embed code, or CLI stream"
              >
                <FiShare2 className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                Share &amp; embed
              </button>

              {/* Add to collection */}
              {user && (
                <button onClick={() => setShowAddToCollection(true)} className="btn-secondary text-xs py-2 px-3">
                  <svg className="w-4 h-4 text-zinc-500 dark:text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><line x1={12} y1={5} x2={12} y2={19} /><line x1={5} y1={12} x2={19} y2={12} /></svg>
                  Add to collection
                </button>
              )}

              {/* Owner actions */}
              {isOwner && (
                <>
                  <Link to={`/snippets/${id}/edit`} className="btn-primary text-xs py-2 px-3.5">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                    Edit
                  </Link>
                  <button onClick={handleDelete} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-red-50/80 dark:bg-red-950/30 text-[#dc2626] dark:text-[#e5484d] border border-red-200 dark:border-red-900/50 hover:bg-red-100 dark:hover:bg-red-950/50 transition-colors duration-150">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6M14 11v6M9 6V4h6v2" /></svg>
                    Delete
                  </button>
                </>
              )}

              {/* Fork */}
              {!isOwner && snippet.isPublic && (
                <button
                  onClick={user ? handleFork : () => navigate('/login')}
                  disabled={forking}
                  className="btn-secondary text-xs py-2 px-3"
                >
                  <svg className="w-4 h-4 text-zinc-500 dark:text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><circle cx={18} cy={18} r={3} /><circle cx={6} cy={6} r={3} /><circle cx={18} cy={6} r={3} /><path d="M6 9v3a3 3 0 003 3h6" /><path d="M18 9v3" /></svg>
                  {forking ? 'Forking...' : (user ? 'Fork' : 'Login to fork')}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Add to Collection modal */}
      {showAddToCollection && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in"
          onClick={() => setShowAddToCollection(false)}
        >
          <div className="bg-white dark:bg-[#0f0f10] border border-black/[0.08] dark:border-white/[0.12] rounded-2xl p-6 max-w-md w-full shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:shadow-none animate-scale-in" onClick={e => e.stopPropagation()}>
            <h2 className="text-base font-medium text-black dark:text-white mb-4">Add to collection</h2>
            {userCollections.length === 0 ? (
              <div className="text-center py-8">
                <div className="flex justify-center text-zinc-400 mb-3">
                  <FiFolder className="w-10 h-10" strokeWidth={1.5} />
                </div>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-4">No collections yet.</p>
                <Link to="/collections" onClick={() => setShowAddToCollection(false)} className="btn-primary text-xs">Create collection</Link>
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
                        onClick={() => !inCollection && handleAddToCollection(c._id)}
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
              <button onClick={() => setShowAddToCollection(false)} className="btn-secondary text-xs">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Version History Drawer */}
      <VersionHistoryDrawer
        snippetId={id}
        currentSnippet={snippet}
        isOpen={historyOpen}
        onClose={() => setHistoryOpen(false)}
        onSnippetRestored={async () => {
          await fetchSnippet();
        }}
        isOwner={isOwner}
      />

      {/* 1-Click Export Suite Modal */}
      <ExportModal
        isOpen={exportOpen}
        onClose={() => setExportOpen(false)}
        snippet={snippet}
      />

      {/* Developer & Student Cheat Sheet Modal */}
      <CheatSheetModal
        isOpen={cheatSheetOpen}
        onClose={() => setCheatSheetOpen(false)}
      />

      {/* Code Health & Complexity Metrics Modal */}
      <CodeMetricsModal
        isOpen={metricsOpen}
        onClose={() => setMetricsOpen(false)}
        code={snippet?.code}
        language={snippet?.language}
      />

      {/* Student Active-Recall & Quiz Modal */}
      <StudentQuizModal
        isOpen={quizOpen}
        onClose={() => setQuizOpen(false)}
        snippet={snippet}
      />

      {/* Share & Responsive Embed Modal */}
      <ShareEmbedModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        snippet={snippet}
      />
    </div>
  );
};

export default SnippetDetail;
