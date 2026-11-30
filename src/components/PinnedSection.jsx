import { useState, useEffect } from 'react';
import SnippetCard from './SnippetCard';
import { PinIcon } from './PinnedBadge';
import { pinnedAPI } from '../services/api';

const PinnedSection = ({ onTagClick }) => {
  const [pinnedSnippets, setPinnedSnippets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPinned();
  }, []);

  const fetchPinned = async () => {
    try {
      const res = await pinnedAPI.getPinned();
      setPinnedSnippets(res.data || []);
    } catch (err) {
      console.error('Failed to load pinned snippets:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading || pinnedSnippets.length === 0) return null;

  return (
    <div className="mb-8 p-5 sm:p-6 bg-[#fafafa] dark:bg-[#0a0a0a] border border-black/[0.08] dark:border-white/[0.1] rounded-2xl animate-fade-in">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#C6FF34] text-black dark:bg-[#7E3BED] dark:text-white flex items-center justify-center">
            <PinIcon className="w-4 h-4 rotate-45" filled />
          </div>
          <div>
            <h2 className="text-base font-medium text-black dark:text-white leading-tight">
              Featured pinned snippets
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Curated snippets pinned for quick access
            </p>
          </div>
        </div>

        <span className="text-xs font-mono font-medium tabular-nums bg-[#C6FF34] text-black dark:bg-[#7E3BED] dark:text-white px-2.5 py-1 rounded-md">
          {pinnedSnippets.length} pinned
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pinnedSnippets.map((snippet) => (
          <SnippetCard
            key={snippet._id}
            snippet={snippet}
            onTagClick={onTagClick}
          />
        ))}
      </div>
    </div>
  );
};

export default PinnedSection;
