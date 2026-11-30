import React from 'react';

const sizeStyles = {
  sm: 'text-xs px-2.5 py-0.5 gap-1',
  md: 'text-sm px-3 py-1 gap-1.5',
  lg: 'text-base px-3.5 py-1.5 gap-2',
};

const TagChip = ({
  tag,
  count,
  onClick,
  onRemove,
  selected = false,
  size = 'sm',
  className = '',
}) => {
  const isClickable = Boolean(onClick);
  const isRemovable = Boolean(onRemove);

  const handleClick = (e) => {
    if (isClickable) {
      e.preventDefault();
      e.stopPropagation();
      onClick(tag);
    }
  };

  const handleRemove = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isRemovable) {
      onRemove(tag);
    }
  };

  const baseStyle = `inline-flex items-center font-normal rounded-md transition-colors duration-150 select-none ${sizeStyles[size] || sizeStyles.sm}`;

  const colorStyle = selected
    ? 'bg-[#7E3BED] text-white dark:bg-[#C6FF34] dark:text-black border border-[#7E3BED] dark:border-[#C6FF34] font-medium'
    : isClickable
    ? 'bg-[#f4f4f5] dark:bg-[#141415] text-zinc-800 dark:text-zinc-200 border border-black/[0.08] dark:border-white/[0.1] hover:border-[#7E3BED] hover:text-[#7E3BED] dark:hover:border-[#C6FF34] dark:hover:text-[#C6FF34]'
    : 'bg-[#f4f4f5] dark:bg-[#141415] text-zinc-800 dark:text-zinc-200 border border-black/[0.08] dark:border-white/[0.1]';

  return (
    <span
      onClick={isClickable ? handleClick : undefined}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onKeyDown={
        isClickable
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleClick(e);
              }
            }
          : undefined
      }
      className={`${baseStyle} ${colorStyle} ${isClickable ? 'cursor-pointer' : ''} ${className}`}
    >
      <span className="truncate">#{tag}</span>

      {count !== undefined && (
        <span
          className={`text-[11px] font-mono tabular-nums px-1 rounded ${
            selected
              ? 'bg-black/15 text-white dark:text-black'
              : 'text-zinc-500 dark:text-zinc-400'
          }`}
        >
          {count}
        </span>
      )}

      {isRemovable && (
        <button
          type="button"
          onClick={handleRemove}
          className="ml-0.5 p-0.5 hover:bg-black/10 dark:hover:bg-white/20 rounded-full transition-colors leading-none focus:outline-none"
          title={`Remove #${tag}`}
          aria-label={`Remove tag ${tag}`}
        >
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </span>
  );
};

export default React.memo(TagChip);
