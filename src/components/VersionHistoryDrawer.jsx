import { useState, useEffect, useCallback } from 'react';
import { versionsAPI } from '../services/api';
import VersionCard from './VersionCard';
import CodeDiffView from './CodeDiffView';
import { useToast } from '../context/ToastContext';
import { FiX, FiClock, FiRotateCcw, FiGitBranch } from 'react-icons/fi';

const VersionHistoryDrawer = ({ snippetId, currentSnippet, isOpen, onClose, onSnippetRestored, isOwner = false }) => {
  const { toast } = useToast();

  const [versions, setVersions] = useState([]);
  const [selectedVersion, setSelectedVersion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [restoring, setRestoring] = useState(false);
  const [confirmRestoreVersion, setConfirmRestoreVersion] = useState(null);

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    try {
      const res = await versionsAPI.getHistory(snippetId);
      setVersions(res.data.versions || []);
      if (res.data.versions?.length > 0) {
        setSelectedVersion(res.data.versions[0]);
      }
    } catch (err) {
      console.error('Failed to load version history:', err);
      toast.error('Failed to load version history');
    } finally {
      setLoading(false);
    }
  }, [snippetId, toast]);

  useEffect(() => {
    if (isOpen && snippetId) {
      fetchHistory();
    } else {
      setSelectedVersion(null);
      setConfirmRestoreVersion(null);
    }
  }, [isOpen, snippetId, fetchHistory]);

  const handleRestore = async (version) => {
    setRestoring(true);
    try {
      const res = await versionsAPI.restore(snippetId, version._id);
      toast.success(res.data.message || 'Snippet restored successfully!');
      setConfirmRestoreVersion(null);
      onClose();
      onSnippetRestored?.(res.data.snippet);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to restore version');
    } finally {
      setRestoring(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-fade-in p-0 sm:p-3">
      <div className="relative w-full max-w-3xl bg-white dark:bg-[#0f0f10] border border-black/[0.08] dark:border-white/[0.12] rounded-none sm:rounded-2xl h-full shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:shadow-none flex flex-col overflow-hidden animate-slide-left">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/[0.08] dark:border-white/[0.08] bg-[#fafafa] dark:bg-[#0a0a0a]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#C6FF34] text-black dark:bg-[#7E3BED] dark:text-white flex items-center justify-center">
              <FiGitBranch className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-medium text-black dark:text-white leading-tight">
                Version history
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Compare line diffs or restore past snapshots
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

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-[#f4f4f5] dark:bg-[#0a0a0a]" />
              ))}
            </div>
          ) : versions.length === 0 ? (
            <div className="text-center py-16">
              <FiClock className="w-10 h-10 text-zinc-300 dark:text-zinc-600 mx-auto mb-3" strokeWidth={1.5} />
              <h3 className="text-base font-medium text-black dark:text-white">
                No past versions recorded
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Version history is logged when code is edited.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Diff Comparison Panel if a version is selected */}
              {selectedVersion && currentSnippet && (
                <div>
                  <h3 className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">
                    Line diff (Active code vs v{selectedVersion.versionNumber})
                  </h3>
                  <CodeDiffView
                    oldCode={selectedVersion.code}
                    newCode={currentSnippet.code}
                    oldTitle={`v${selectedVersion.versionNumber} (${new Date(selectedVersion.createdAt).toLocaleDateString()})`}
                    newTitle="Active current snippet"
                  />
                </div>
              )}

              {/* Version History Cards Timeline */}
              <div>
                <h3 className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-3">
                  Snapshots ({versions.length})
                </h3>
                <div className="space-y-3">
                  {versions.map((ver) => (
                    <VersionCard
                      key={ver._id}
                      version={ver}
                      isCurrent={false}
                      isComparing={selectedVersion?._id === ver._id}
                      onSelectCompare={(v) => setSelectedVersion(v)}
                      onRestore={(v) => setConfirmRestoreVersion(v)}
                      isOwner={isOwner}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Restore Confirmation Modal */}
        {confirmRestoreVersion && (
          <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <div className="bg-white dark:bg-[#0f0f10] border border-black/[0.08] dark:border-white/[0.12] p-6 rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:shadow-none max-w-sm w-full animate-scale-up text-center space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#C6FF34] text-black dark:bg-[#7E3BED] dark:text-white flex items-center justify-center mx-auto">
                <FiRotateCcw className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base font-medium text-black dark:text-white">
                  Restore version v{confirmRestoreVersion.versionNumber}?
                </h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                  This updates the active snippet code to v{confirmRestoreVersion.versionNumber} and records a snapshot.
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmRestoreVersion(null)}
                  className="btn-secondary flex-1 py-2 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleRestore(confirmRestoreVersion)}
                  disabled={restoring}
                  className="btn-primary flex-1 py-2 text-xs"
                >
                  {restoring ? 'Restoring...' : 'Confirm restore'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VersionHistoryDrawer;
