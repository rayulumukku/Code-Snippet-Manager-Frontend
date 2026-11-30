import { FiClock, FiRotateCcw, FiGitCommit, FiEye } from 'react-icons/fi';

const VersionCard = ({
  version,
  isCurrent = false,
  isComparing = false,
  onSelectCompare,
  onRestore,
  isOwner = false,
}) => {
  return (
    <div
      className={`p-4 rounded-xl border transition-colors duration-150 ${
        isComparing
          ? 'bg-[#fafafa] dark:bg-[#141415] border-[#7E3BED] dark:border-[#C6FF34]'
          : 'bg-white dark:bg-[#0a0a0a] border-black/[0.08] dark:border-white/[0.1] hover:border-black/[0.2] dark:hover:border-white/[0.2]'
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-md text-xs font-mono tabular-nums font-medium bg-[#f4f4f5] dark:bg-[#141415] text-black dark:text-white border border-black/[0.08] dark:border-white/[0.08]">
            v{version.versionNumber}
          </span>
          {isCurrent && (
            <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-emerald-100/80 dark:bg-emerald-950/40 text-[#16a34a] dark:text-[#4cc38a]">
              Active
            </span>
          )}
          {version.isRestorePoint && (
            <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#C6FF34] text-black dark:bg-[#7E3BED] dark:text-white flex items-center gap-1">
              <FiRotateCcw className="w-3 h-3" /> Restore point
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onSelectCompare(version)}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors duration-150 flex items-center gap-1 ${
              isComparing
                ? 'bg-[#7E3BED] text-white dark:bg-[#C6FF34] dark:text-black'
                : 'bg-[#f4f4f5] dark:bg-[#141415] text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white'
            }`}
          >
            <FiEye className="w-3.5 h-3.5" /> {isComparing ? 'Comparing' : 'Compare'}
          </button>
          {isOwner && !isCurrent && (
            <button
              type="button"
              onClick={() => onRestore(version)}
              className="px-2.5 py-1 rounded-md text-xs font-medium border border-black/[0.1] dark:border-white/[0.1] bg-white dark:bg-[#0a0a0a] text-zinc-700 dark:text-zinc-300 hover:border-[#7E3BED] dark:hover:border-[#C6FF34] transition-colors duration-150 flex items-center gap-1"
            >
              <FiRotateCcw className="w-3.5 h-3.5" /> Restore
            </button>
          )}
        </div>
      </div>

      <p className="text-xs font-medium text-black dark:text-white mb-2 truncate">
        {version.changeSummary || version.title}
      </p>

      <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400 pt-2 border-t border-black/[0.08] dark:border-white/[0.08]">
        <span className="flex items-center gap-1">
          <FiGitCommit className="w-3.5 h-3.5" />
          By {version.createdBy?.username || 'Author'}
        </span>
        <span className="flex items-center gap-1 font-mono tabular-nums">
          <FiClock className="w-3 h-3" />
          {new Date(version.createdAt).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};

export default VersionCard;
