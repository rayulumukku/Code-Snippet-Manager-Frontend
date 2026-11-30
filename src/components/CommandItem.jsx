import { FiFileText, FiFolder, FiTag, FiUser, FiCornerDownLeft } from 'react-icons/fi';

const CommandItem = ({ item, isSelected, onClick, onMouseEnter }) => {
  const iconClass = `w-4 h-4 shrink-0 ${isSelected ? 'text-[#7E3BED] dark:text-[#C6FF34]' : 'text-zinc-500 dark:text-zinc-400'}`;
  const getIcon = () => {
    if (item.type === 'snippet') return <FiFileText className={iconClass} />;
    if (item.type === 'collection') return <FiFolder className={iconClass} />;
    if (item.type === 'tag') return <FiTag className={iconClass} />;
    if (item.type === 'author') return <FiUser className={iconClass} />;
    return <FiCornerDownLeft className={iconClass} />;
  };

  return (
    <div
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      className={`group flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer text-sm transition-colors duration-150 ${
        isSelected
          ? 'bg-[#7E3BED]/10 dark:bg-[#C6FF34]/15 text-[#7E3BED] dark:text-[#C6FF34] font-medium'
          : 'text-zinc-700 dark:text-zinc-200 hover:bg-[#f4f4f5] dark:hover:bg-[#141415]'
      }`}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        {getIcon()}
        <span className="truncate">{item.title}</span>
        {item.badge && (
          <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-[#f4f4f5] dark:bg-[#141415] text-zinc-500 dark:text-zinc-400 border border-black/[0.08] dark:border-white/[0.08] shrink-0 capitalize">
            {item.badge}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {item.shortcut && (
          <kbd className="px-1.5 py-0.5 text-[11px] font-mono font-normal text-zinc-500 dark:text-zinc-400 bg-white dark:bg-black border border-black/[0.08] dark:border-white/[0.1] rounded">
            {item.shortcut}
          </kbd>
        )}
        <span className={`text-xs ${isSelected ? 'opacity-100 text-[#7E3BED] dark:text-[#C6FF34]' : 'opacity-0 group-hover:opacity-100 text-zinc-400'} transition-opacity duration-150`}>
          ↵
        </span>
      </div>
    </div>
  );
};

export default CommandItem;
