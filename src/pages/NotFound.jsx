import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = '404 — Page Not Found | Code Snippet Manager';
  }, []);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 animate-fade-in">
      <div className="text-center max-w-md">
        <div className="mb-6 select-none">
          <div className="text-7xl sm:text-8xl font-mono font-medium tabular-nums text-[#7E3BED] dark:text-[#C6FF34] leading-none animate-fade-in-up">
            404
          </div>
        </div>

        <h1 className="text-2xl font-medium text-black dark:text-white mb-2">
          Page not found
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8 text-sm sm:text-base">
          This route does not exist or may have moved.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={() => navigate(-1)} className="btn-secondary text-sm">
            ← Go back
          </button>
          <Link to="/" className="btn-primary text-sm">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l9-9 9 9M9 21V12h6v9" />
            </svg>
            Back to home
          </Link>
        </div>

        {/* Code block */}
        <div className="mt-10 mx-auto max-w-xs bg-[#0a0a0a] border border-black/[0.08] dark:border-white/[0.1] rounded-xl p-4 text-left font-mono text-xs">
          <div className="text-zinc-500 mb-1">// Page not found</div>
          <div><span className="text-[#7E3BED]">const</span> <span className="text-white">page</span> <span className="text-zinc-400">= </span><span className="text-[#C6FF34]">null</span><span className="text-zinc-400">;</span></div>
          <div><span className="text-[#7E3BED]">if</span> <span className="text-zinc-400">(!</span><span className="text-white">page</span><span className="text-zinc-400">) {'{'}</span></div>
          <div className="pl-4"><span className="text-[#e5484d]">throw</span> <span className="text-white">Error(</span><span className="text-[#C6FF34]">&apos;404&apos;</span><span className="text-white">);</span></div>
          <div><span className="text-zinc-400">{'}'}</span></div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
