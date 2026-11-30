import { useToast } from '../context/ToastContext';

const icons = {
  success: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  ),
  error: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  info: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 100 20A10 10 0 0012 2z" />
    </svg>
  ),
  warning: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    </svg>
  ),
};

const styles = {
  success: 'bg-white dark:bg-[#0f0f10] text-black dark:text-white border border-black/[0.08] dark:border-white/[0.12] [&>span:first-child]:text-[#16a34a] dark:[&>span:first-child]:text-[#4cc38a]',
  error: 'bg-white dark:bg-[#0f0f10] text-black dark:text-white border border-red-200 dark:border-red-900/50 [&>span:first-child]:text-[#dc2626] dark:[&>span:first-child]:text-[#e5484d]',
  info: 'bg-white dark:bg-[#0f0f10] text-black dark:text-white border border-black/[0.08] dark:border-white/[0.12] [&>span:first-child]:text-[#7E3BED] dark:[&>span:first-child]:text-[#C6FF34]',
  warning: 'bg-white dark:bg-[#0f0f10] text-black dark:text-white border border-black/[0.1] dark:border-white/[0.12] [&>span:first-child]:text-[#7E3BED] dark:[&>span:first-child]:text-[#C6FF34]',
};

const ToastItem = ({ toast, onRemove }) => (
  <div
    className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] dark:shadow-none min-w-[260px] max-w-sm animate-toast-slide cursor-pointer ${styles[toast.type]}`}
    onClick={() => onRemove(toast.id)}
    role="alert"
  >
    <span className="shrink-0">{icons[toast.type]}</span>
    <span className="text-sm font-medium flex-1">{toast.message}</span>
    <button className="shrink-0 text-zinc-400 hover:text-black dark:hover:text-white transition-colors duration-150 ml-1">
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>
  </div>
);

const Toast = () => {
  const { toasts, removeToast } = useToast();

  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
      {toasts.map(t => (
        <div key={t.id} className="pointer-events-auto">
          <ToastItem toast={t} onRemove={removeToast} />
        </div>
      ))}
    </div>
  );
};

export default Toast;
