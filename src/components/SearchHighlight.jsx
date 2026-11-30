import React from 'react';

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const SearchHighlight = ({ text, query, className = '' }) => {
  if (!text || typeof text !== 'string') return null;
  if (!query || typeof query !== 'string' || !query.trim()) {
    return <span className={className}>{text}</span>;
  }

  const terms = query.trim().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return <span className={className}>{text}</span>;

  const pattern = new RegExp(`(${terms.map(escapeRegExp).join('|')})`, 'gi');
  const parts = text.split(pattern);

  const isMatch = (part) => terms.some(term => term.toLowerCase() === part.toLowerCase());

  return (
    <span className={className}>
      {parts.map((part, i) =>
        isMatch(part) ? (
          <mark
            key={i}
            className="bg-[#C6FF34] text-black font-medium rounded-sm px-0.5"
          >
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </span>
  );
};

export default React.memo(SearchHighlight);
