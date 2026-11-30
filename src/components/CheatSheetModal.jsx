import { useState } from 'react';
import { FiX, FiBookOpen, FiCode, FiLayers, FiServer, FiTerminal } from 'react-icons/fi';

const TABS = [
  { id: 'bigo', label: 'Big-O Complexity', icon: FiLayers },
  { id: 'js', label: 'JavaScript Array & Async', icon: FiCode },
  { id: 'python', label: 'Python Idioms', icon: FiBookOpen },
  { id: 'git', label: 'Git Cheatsheet', icon: FiTerminal },
  { id: 'http', label: 'HTTP Status Codes', icon: FiServer },
];

const CheatSheetModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('bigo');

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-[#0f0f10] rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:shadow-none border border-black/[0.08] dark:border-white/[0.12] overflow-hidden animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/[0.08] dark:border-white/[0.08] bg-[#fafafa] dark:bg-[#0a0a0a]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#C6FF34] text-black dark:bg-[#7E3BED] dark:text-white flex items-center justify-center text-sm">
              <FiBookOpen className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-medium text-black dark:text-white">Developer &amp; Student Cheat Sheet</h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Quick syntax, Big-O reference, and daily shortcuts</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-black dark:hover:text-white hover:bg-[#f4f4f5] dark:hover:bg-[#1a1a1a] transition-colors duration-150"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>

        {/* Tab navigation */}
        <div className="px-6 pt-4 pb-1">
          <div className="flex items-center p-1 bg-[#f4f4f5] dark:bg-[#0a0a0a] rounded-xl gap-1 overflow-x-auto scrollbar-none border border-black/[0.08] dark:border-white/[0.08]">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap ${
                    isActive
                      ? 'bg-[#7E3BED] text-white dark:bg-[#C6FF34] dark:text-black'
                      : 'text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-sm">
          {activeTab === 'bigo' && (
            <div className="space-y-3">
              <h3 className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Time &amp; Space Complexity Reference</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-emerald-950/20">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-medium text-[#16a34a] dark:text-[#4cc38a] text-sm">O(1) - Constant</span>
                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-emerald-100/80 dark:bg-emerald-950 text-[#16a34a] dark:text-[#4cc38a] font-medium">Optimal</span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Array index access, hash map get/put, stack push/pop</p>
                </div>

                <div className="p-3.5 rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-emerald-950/20">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-medium text-[#16a34a] dark:text-[#4cc38a] text-sm">O(log n) - Logarithmic</span>
                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-emerald-100/80 dark:bg-emerald-950 text-[#16a34a] dark:text-[#4cc38a] font-medium">Fast</span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Binary search, balanced binary search tree lookup</p>
                </div>

                <div className="p-3.5 rounded-xl border border-black/[0.08] dark:border-white/[0.1] bg-[#fafafa] dark:bg-[#0a0a0a]">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-medium text-black dark:text-white text-sm">O(n) Linear</span>
                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-[#f4f4f5] dark:bg-[#141415] text-zinc-600 dark:text-zinc-300 font-medium">Fair</span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Iterating over an array, linear search, tree traversal</p>
                </div>

                <div className="p-3.5 rounded-xl border border-black/[0.08] dark:border-white/[0.1] bg-[#fafafa] dark:bg-[#0a0a0a]">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-medium text-black dark:text-white text-sm">O(n log n) Linearithmic</span>
                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-[#f4f4f5] dark:bg-[#141415] text-zinc-600 dark:text-zinc-300 font-medium">Good</span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Merge Sort, Quick Sort (average), Heap Sort</p>
                </div>

                <div className="p-3.5 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50/40 dark:bg-red-950/20">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-medium text-[#dc2626] dark:text-[#e5484d] text-sm">O(n²) Quadratic</span>
                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-red-100/80 dark:bg-red-950 text-[#dc2626] dark:text-[#e5484d] font-medium">Slow</span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Nested loops, bubble sort, pairwise comparisons</p>
                </div>

                <div className="p-3.5 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50/40 dark:bg-red-950/20">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-medium text-[#dc2626] dark:text-[#e5484d] text-sm">O(2ⁿ) Exponential</span>
                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-red-100/80 dark:bg-red-950 text-[#dc2626] dark:text-[#e5484d] font-medium">Avoid</span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Recursive Fibonacci without memoization, power set</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'js' && (
            <div className="space-y-3 font-mono text-xs">
              <div className="p-4 rounded-xl bg-[#0a0a0a] border border-black/[0.08] dark:border-white/[0.1] text-zinc-200 space-y-1.5">
                <p className="text-[#C6FF34]">// Array transformations</p>
                <p>const doubled = arr.map(x =&gt; x * 2);</p>
                <p>const evens = arr.filter(x =&gt; x % 2 === 0);</p>
                <p>const sum = arr.reduce((acc, curr) =&gt; acc + curr, 0);</p>
                <p>const exists = arr.some(x =&gt; x &gt; 10);</p>
                <p>const allPositive = arr.every(x =&gt; x &gt; 0);</p>
              </div>
              <div className="p-4 rounded-xl bg-[#0a0a0a] border border-black/[0.08] dark:border-white/[0.1] text-zinc-200 space-y-1.5">
                <p className="text-[#C6FF34]">// Promise &amp; async</p>
                <p>const [users, posts] = await Promise.all([fetchUsers(), fetchPosts()]);</p>
                <p>const result = await Promise.race([fetchData(), timeoutPromise]);</p>
              </div>
            </div>
          )}

          {activeTab === 'python' && (
            <div className="space-y-3 font-mono text-xs">
              <div className="p-4 rounded-xl bg-[#0a0a0a] border border-black/[0.08] dark:border-white/[0.1] text-zinc-200 space-y-1.5">
                <p className="text-[#C6FF34]"># Comprehensions &amp; utilities</p>
                <p>squares = [x**2 for x in range(10) if x % 2 == 0]</p>
                <p>lookup = &#123;item['id']: item for item in items&#125;</p>
                <p>for idx, val in enumerate(items, start=1): print(idx, val)</p>
                <p>for name, score in zip(names, scores): print(name, score)</p>
              </div>
              <div className="p-4 rounded-xl bg-[#0a0a0a] border border-black/[0.08] dark:border-white/[0.1] text-zinc-200 space-y-1.5">
                <p className="text-[#C6FF34]"># Collections &amp; functools</p>
                <p>from collections import defaultdict, Counter</p>
                <p>counts = Counter(['apple', 'banana', 'apple']) # Counter(&#123;'apple': 2&#125;)</p>
                <p>from functools import lru_cache</p>
                <p>@lru_cache(maxsize=128)</p>
                <p>def fib(n): return n if n &lt; 2 else fib(n-1) + fib(n-2)</p>
              </div>
            </div>
          )}

          {activeTab === 'git' && (
            <div className="space-y-3 font-mono text-xs">
              <div className="p-4 rounded-xl bg-[#0a0a0a] border border-black/[0.08] dark:border-white/[0.1] text-zinc-200 space-y-1.5">
                <p className="text-[#C6FF34]"># Daily Git workflow</p>
                <p>git checkout -b feature/my-branch</p>
                <p>git add -A &amp;&amp; git commit -m &quot;feat: implement feature&quot;</p>
                <p>git pull --rebase origin main</p>
                <p>git push -u origin feature/my-branch</p>
                <p className="text-[#C6FF34] pt-2"># Stashing &amp; cleanup</p>
                <p>git stash save &quot;WIP work&quot; &amp;&amp; git stash pop</p>
                <p>git reset --soft HEAD~1 # Undo commit, keep changes staged</p>
              </div>
            </div>
          )}

          {activeTab === 'http' && (
            <div className="space-y-2 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="p-3 rounded-lg border border-black/[0.08] dark:border-white/[0.1] bg-[#fafafa] dark:bg-[#0a0a0a]">
                  <span className="font-mono font-medium tabular-nums text-[#16a34a] dark:text-[#4cc38a]">200 OK</span>: Successful request
                </div>
                <div className="p-3 rounded-lg border border-black/[0.08] dark:border-white/[0.1] bg-[#fafafa] dark:bg-[#0a0a0a]">
                  <span className="font-mono font-medium tabular-nums text-[#16a34a] dark:text-[#4cc38a]">201 Created</span>: New resource created
                </div>
                <div className="p-3 rounded-lg border border-black/[0.08] dark:border-white/[0.1] bg-[#fafafa] dark:bg-[#0a0a0a]">
                  <span className="font-mono font-medium tabular-nums text-black dark:text-white">400 Bad Request</span>: Invalid payload
                </div>
                <div className="p-3 rounded-lg border border-black/[0.08] dark:border-white/[0.1] bg-[#fafafa] dark:bg-[#0a0a0a]">
                  <span className="font-mono font-medium tabular-nums text-black dark:text-white">401 Unauthorized</span>: Missing/invalid token
                </div>
                <div className="p-3 rounded-lg border border-black/[0.08] dark:border-white/[0.1] bg-[#fafafa] dark:bg-[#0a0a0a]">
                  <span className="font-mono font-medium tabular-nums text-[#dc2626] dark:text-[#e5484d]">403 Forbidden</span>: Insufficient permissions
                </div>
                <div className="p-3 rounded-lg border border-black/[0.08] dark:border-white/[0.1] bg-[#fafafa] dark:bg-[#0a0a0a]">
                  <span className="font-mono font-medium tabular-nums text-[#dc2626] dark:text-[#e5484d]">404 Not Found</span>: Endpoint or item missing
                </div>
                <div className="p-3 rounded-lg border border-black/[0.08] dark:border-white/[0.1] bg-[#fafafa] dark:bg-[#0a0a0a]">
                  <span className="font-mono font-medium tabular-nums text-[#dc2626] dark:text-[#e5484d]">429 Rate Limited</span>: Too many requests
                </div>
                <div className="p-3 rounded-lg border border-black/[0.08] dark:border-white/[0.1] bg-[#fafafa] dark:bg-[#0a0a0a]">
                  <span className="font-mono font-medium tabular-nums text-[#dc2626] dark:text-[#e5484d]">500 Server Error</span>: Unexpected backend error
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-black/[0.08] dark:border-white/[0.08] bg-[#fafafa] dark:bg-[#0a0a0a] flex justify-end">
          <button
            onClick={onClose}
            className="btn-secondary text-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheatSheetModal;
