const BrandLogo = ({ className = 'w-7 h-7', alt = 'CSM Logo' }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      role="img"
      aria-label={alt}
      className={`shrink-0 ${className}`}
    >
      <title>{alt}</title>
      <g>
        <path
          className="fill-black dark:fill-white"
          d="M 56 28 H 200 L 156 72 H 72 V 156 L 28 200 V 56 A 28 28 0 0 1 56 28 Z"
        />
        <path
          className="fill-black dark:fill-white"
          d="M 200 228 H 56 L 100 184 H 184 V 100 L 228 56 V 200 A 28 28 0 0 1 200 228 Z"
        />
        <path
          className="fill-[#7E3BED] dark:fill-[#C6FF34]"
          d="M 104 104 H 132 L 152 124 V 152 H 104 Z"
        />
      </g>
    </svg>
  );
};

export default BrandLogo;
