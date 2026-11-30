import React, { useState } from 'react';
import { FiShare2, FiX, FiCopy, FiCheck, FiCode, FiExternalLink, FiTerminal } from 'react-icons/fi';
import { useToast } from '../context/ToastContext';

const ShareEmbedModal = ({ isOpen, onClose, snippet }) => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('link'); // 'link' | 'embed' | 'markdown' | 'raw'
  const [copiedKey, setCopiedKey] = useState(null);

  if (!isOpen || !snippet) return null;

  const currentUrl = window.location.href;
  const baseUrl = window.location.origin;
  const rawApiUrl = `${baseUrl.replace(':5173', ':5000')}/api/snippets/${snippet._id}/raw`;
  
  const iframeCode = `<iframe 
  src="${currentUrl}?embed=true" 
  width="100%" 
  height="450" 
  frameborder="0" 
  style="border-radius: 16px; border: 1px solid rgba(0,0,0,0.1); overflow: hidden;"
  title="${snippet.title}"
></iframe>`;

  const markdownBadge = `[![Code Snippet - ${snippet.title}](https://img.shields.io/badge/Snippet-${encodeURIComponent(snippet.language || 'Code')}-ff4500?style=for-the-badge&logo=code)](${currentUrl})`;

  const curlCommand = `curl -sL "${rawApiUrl}"`;

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: snippet.title,
          text: snippet.description || `Check out this ${snippet.language} snippet!`,
          url: currentUrl,
        });
      } catch (err) {
        if (err.name !== 'AbortError') {
          copyToClipboard(currentUrl, 'native');
        }
      }
    } else {
      copyToClipboard(currentUrl, 'native');
    }
  };

  const TABS = [
    { id: 'link', label: 'Share Link', icon: FiShare2 },
    { id: 'embed', label: 'HTML Embed', icon: FiCode },
    { id: 'markdown', label: 'Markdown Badge', icon: FiExternalLink },
    { id: 'raw', label: 'cURL & CLI', icon: FiTerminal },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-xl bg-white dark:bg-[#0f0f10] border border-black/[0.08] dark:border-white/[0.12] rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:shadow-none overflow-hidden flex flex-col max-h-[90vh] animate-scale-up">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/[0.08] dark:border-white/[0.08] bg-[#fafafa] dark:bg-[#0a0a0a]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#C6FF34] text-black dark:bg-[#7E3BED] dark:text-white flex items-center justify-center">
              <FiShare2 className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-medium text-black dark:text-white leading-tight">
                Share &amp; embed snippet
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Generate embed codes, links, or CLI streams
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[#f4f4f5] dark:hover:bg-[#1a1a1a] text-zinc-400 hover:text-black dark:hover:text-white transition-colors duration-150"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="px-6 pt-4 pb-2">
          <div className="flex items-center p-1 bg-[#f4f4f5] dark:bg-[#0a0a0a] rounded-xl gap-1 overflow-x-auto scrollbar-none border border-black/[0.08] dark:border-white/[0.08]">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap ${
                    isActive
                      ? 'bg-[#7E3BED] text-white dark:bg-[#C6FF34] dark:text-black'
                      : 'text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Body */}
        <div className="p-6 overflow-y-auto space-y-4 text-sm flex-1">
          {activeTab === 'link' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">
                  Direct snippet URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    readOnly
                    value={currentUrl}
                    className="flex-1 px-3.5 py-2 rounded-lg border border-black/[0.1] dark:border-white/[0.12] bg-[#fafafa] dark:bg-[#0a0a0a] text-zinc-800 dark:text-zinc-200 font-mono text-xs outline-none select-all"
                  />
                  <button
                    type="button"
                    onClick={() => copyToClipboard(currentUrl, 'url')}
                    className="btn-primary py-2 px-4 rounded-lg text-xs shrink-0"
                  >
                    {copiedKey === 'url' ? <FiCheck className="w-4 h-4" /> : <FiCopy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {navigator.share && (
                <button
                  type="button"
                  onClick={handleNativeShare}
                  className="w-full btn-secondary py-2 text-xs rounded-lg flex items-center justify-center gap-2"
                >
                  <FiShare2 className="w-4 h-4 text-zinc-500" /> Share via system dialog
                </button>
              )}
            </div>
          )}

          {activeTab === 'embed' && (
            <div className="space-y-3">
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Responsive iframe embed
              </label>
              <textarea
                rows={5}
                readOnly
                value={iframeCode}
                className="w-full p-3.5 rounded-xl border border-black/[0.1] dark:border-white/[0.12] bg-[#fafafa] dark:bg-[#0a0a0a] text-zinc-800 dark:text-zinc-200 font-mono text-xs outline-none select-all"
              />
              <button
                type="button"
                onClick={() => copyToClipboard(iframeCode, 'embed')}
                className="btn-primary w-full py-2 text-xs rounded-lg flex items-center justify-center gap-1.5"
              >
                {copiedKey === 'embed' ? <FiCheck className="w-4 h-4" /> : <FiCopy className="w-4 h-4" />}
                Copy iframe Embed Code
              </button>
            </div>
          )}

          {activeTab === 'markdown' && (
            <div className="space-y-3">
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400">
                GitHub README &amp; docs badge
              </label>
              <textarea
                rows={3}
                readOnly
                value={markdownBadge}
                className="w-full p-3.5 rounded-xl border border-black/[0.1] dark:border-white/[0.12] bg-[#fafafa] dark:bg-[#0a0a0a] text-zinc-800 dark:text-zinc-200 font-mono text-xs outline-none select-all"
              />
              <button
                type="button"
                onClick={() => copyToClipboard(markdownBadge, 'markdown')}
                className="btn-primary w-full py-2 text-xs rounded-lg flex items-center justify-center gap-1.5"
              >
                {copiedKey === 'markdown' ? <FiCheck className="w-4 h-4" /> : <FiCopy className="w-4 h-4" />}
                Copy Markdown Badge
              </button>
            </div>
          )}

          {activeTab === 'raw' && (
            <div className="space-y-3">
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Terminal / Bash One-Liner
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={curlCommand}
                  className="flex-1 px-3.5 py-2 rounded-lg border border-black/[0.1] dark:border-white/[0.12] bg-[#0a0a0a] text-[#C6FF34] font-mono text-xs outline-none select-all"
                />
                <button
                  type="button"
                  onClick={() => copyToClipboard(curlCommand, 'curl')}
                  className="btn-primary py-2 px-4 rounded-lg text-xs shrink-0"
                >
                  {copiedKey === 'curl' ? <FiCheck className="w-4 h-4" /> : <FiCopy className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Streams raw code in plaintext directly to stdout. Pipe into node or python: <code className="text-black dark:text-white">curl -sL &quot;{rawApiUrl}&quot; | node</code>
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-black/[0.08] dark:border-white/[0.08] bg-[#fafafa] dark:bg-[#0a0a0a] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary text-xs py-2 px-4 rounded-lg"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShareEmbedModal;
