import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiBookmark } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { favoritesAPI } from '../services/api';

const FavoriteButton = ({
  snippetId,
  initialFavorited = false,
  initialCount = 0,
  onToggle,
  size = 'md',
  showCount = true,
  className = '',
}) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [isFavorited, setIsFavorited] = useState(initialFavorited);
  const [favoriteCount, setFavoriteCount] = useState(initialCount);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsFavorited(initialFavorited);
  }, [initialFavorited]);

  useEffect(() => {
    setFavoriteCount(initialCount);
  }, [initialCount]);

  const handleToggle = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      toast.error('Please log in to save favorites');
      navigate('/login');
      return;
    }

    if (loading) return;

    // Optimistic UI Update
    const prevFavorited = isFavorited;
    const prevCount = favoriteCount;
    const nextFavorited = !prevFavorited;
    const nextCount = nextFavorited ? prevCount + 1 : Math.max(0, prevCount - 1);

    setIsFavorited(nextFavorited);
    setFavoriteCount(nextCount);
    onToggle?.(snippetId, nextFavorited, nextCount);

    setLoading(true);

    try {
      if (nextFavorited) {
        await favoritesAPI.favorite(snippetId);
        toast.success('Added to favorites!');
      } else {
        await favoritesAPI.unfavorite(snippetId);
        toast.success('Removed from favorites');
      }
    } catch (err) {
      // Revert Optimistic State on Failure
      setIsFavorited(prevFavorited);
      setFavoriteCount(prevCount);
      onToggle?.(snippetId, prevFavorited, prevCount);
      toast.error(err.response?.data?.message || 'Failed to update favorite');
    } finally {
      setLoading(false);
    }
  };

  const iconSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const buttonPadding = {
    sm: 'px-2 py-1 text-xs gap-1',
    md: 'px-2.5 py-1.5 text-xs sm:text-sm gap-1.5',
    lg: 'px-3.5 py-2 text-sm gap-2',
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={loading}
      className={`inline-flex items-center font-medium rounded-md transition-colors duration-150 ${
        buttonPadding[size] || buttonPadding.md
      } ${
        isFavorited
          ? 'bg-[#C6FF34]/30 text-black border border-[#b0e628] dark:bg-[#7E3BED]/25 dark:text-[#C6FF34] dark:border-[#7E3BED]/60'
          : 'text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:bg-[#f4f4f5] dark:hover:bg-[#1a1a1a]'
      } ${className}`}
      title={isFavorited ? 'Remove from Favorites' : 'Add to Favorites'}
      aria-label={isFavorited ? 'Remove from Favorites' : 'Add to Favorites'}
    >
      <FiBookmark
        className={`${iconSizes[size] || iconSizes.md} ${
          isFavorited ? 'fill-current' : ''
        }`}
      />
      {showCount && (
        <span className="font-mono tabular-nums">{favoriteCount > 0 ? favoriteCount : ''}</span>
      )}
    </button>
  );
};

export default FavoriteButton;
