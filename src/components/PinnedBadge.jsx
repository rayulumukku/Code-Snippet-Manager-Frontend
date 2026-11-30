const PinIcon = ({ className = 'w-3.5 h-3.5', filled = true }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth={filled ? 1.5 : 1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 17v5" />
    <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
  </svg>
);

const PinnedBadge = ({ className = '', size = 'sm', tooltip = 'Pinned' }) => {
  const sizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
  };

  return (
    <span
      className={`group/pin relative inline-flex items-center justify-center shrink-0 text-[#7E3BED] dark:text-[#C6FF34] ${className}`}
      title={tooltip}
      aria-label={tooltip}
      role="img"
    >
      <PinIcon className={`${sizes[size] || sizes.sm} rotate-45`} filled />
      <span
        role="tooltip"
        className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-1.5 px-2 py-0.5 rounded-md bg-black dark:bg-white text-white dark:text-black text-[11px] font-medium whitespace-nowrap opacity-0 group-hover/pin:opacity-100 transition-opacity duration-150 z-20"
      >
        {tooltip}
      </span>
    </span>
  );
};

export { PinIcon };
export default PinnedBadge;
