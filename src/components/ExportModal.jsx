import { useState } from 'react';
import { FiDownload, FiCopy, FiFileText, FiCheck, FiX, FiTerminal, FiCode } from 'react-icons/fi';
import { downloadSnippetAsFile, downloadSnippetAsJson, formatAsMarkdown, getFileExtension } from '../utils/exportUtils';
import { useToast } from '../context/ToastContext';

const ExportModal = ({ isOpen, onClose, snippet }) => {
  const { toast } = useToast();
  const [copiedType, setCopiedType] = useState('');

  if (!isOpen || !snippet) return null;

  const rawApiUrl = `${window.location.origin}/api/snippets/${snippet._id}/raw`;
  const ext = getFileExtension(snippet.language);

  const handleCopyMarkdown = async () => {
    try {
      const md = formatAsMarkdown(snippet);
      await navigator.clipboard.writeText(md);
      setCopiedType('markdown');
      toast.success('Markdown copied to clipboard!');
      setTimeout(() => setCopiedType(''), 2000);
    } catch {
      toast.error('Failed to copy markdown');
    }
  };

  const handleCopyRawCode = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopiedType('code');
      toast.success('Code copied to clipboard!');
      setTimeout(() => setCopiedType(''), 2000);
    } catch {
      toast.error('Failed to copy code');
    }
  };

  const handleCopyCurl = async () => {
    try {
      const curlCommand = `curl -sL "${rawApiUrl}"`;
      await navigator.clipboard.writeText(curlCommand);
      setCopiedType('curl');
      toast.success('cURL command copied!');
      setTimeout(() => setCopiedType(''), 2000);
    } catch {
      toast.error('Failed to copy cURL command');
    }
  };

  const handleDownloadFile = () => {
    try {
      downloadSnippetAsFile(snippet);
      toast.success(`Downloaded .${ext} file!`);
    } catch {
      toast.error('Failed to download file');
    }
  };

  const handleDownloadJson = () => {
    try {
      downloadSnippetAsJson(snippet);
      toast.success('Downloaded snippet JSON!');
    } catch {
      toast.error('Failed to download JSON');
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-[#0f0f10] rounded-2xl max-w-md w-full shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:shadow-none border border-black/[0.08] dark:border-white/[0.12] p-6 animate-scale-in space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#C6FF34] text-black dark:bg-[#7E3BED] dark:text-white flex items-center justify-center text-sm">
              <FiDownload className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-medium text-black dark:text-white">Export Snippet</h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Save, copy, or stream this code</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-zinc-400 hover:text-black dark:hover:text-white hover:bg-[#f4f4f5] dark:hover:bg-[#1a1a1a] transition-colors duration-150">
            <FiX className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2">
          {/* Download file */}
          <button
            onClick={handleDownloadFile}
            className="w-full flex items-center justify-between p-3 rounded-xl border border-black/[0.08] dark:border-white/[0.1] hover:border-[#7E3BED] dark:hover:border-[#C6FF34] hover:bg-[#fafafa] dark:hover:bg-[#141415] transition-colors duration-150 text-left group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#f4f4f5] dark:bg-[#141415] border border-black/[0.08] dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 flex items-center justify-center font-mono font-medium text-xs">
                .{ext}
              </div>
              <div>
                <div className="font-medium text-sm text-black dark:text-white">Download as Source File</div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">Save as native .{ext} file</div>
              </div>
            </div>
            <FiDownload className="w-4 h-4 text-zinc-400 group-hover:text-[#7E3BED] dark:group-hover:text-[#C6FF34] transition-colors duration-150" />
          </button>

          {/* Copy Markdown */}
          <button
            onClick={handleCopyMarkdown}
            className="w-full flex items-center justify-between p-3 rounded-xl border border-black/[0.08] dark:border-white/[0.1] hover:border-[#7E3BED] dark:hover:border-[#C6FF34] hover:bg-[#fafafa] dark:hover:bg-[#141415] transition-colors duration-150 text-left group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#f4f4f5] dark:bg-[#141415] border border-black/[0.08] dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 flex items-center justify-center">
                <FiFileText className="w-4 h-4" />
              </div>
              <div>
                <div className="font-medium text-sm text-black dark:text-white">Copy as Formatted Markdown</div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">Formatted with fenced syntax highlighting</div>
              </div>
            </div>
            {copiedType === 'markdown' ? <FiCheck className="w-4 h-4 text-[#16a34a] dark:text-[#4cc38a]" /> : <FiCopy className="w-4 h-4 text-zinc-400 group-hover:text-[#7E3BED] dark:group-hover:text-[#C6FF34] transition-colors duration-150" />}
          </button>

          {/* Download JSON */}
          <button
            onClick={handleDownloadJson}
            className="w-full flex items-center justify-between p-3 rounded-xl border border-black/[0.08] dark:border-white/[0.1] hover:border-[#7E3BED] dark:hover:border-[#C6FF34] hover:bg-[#fafafa] dark:hover:bg-[#141415] transition-colors duration-150 text-left group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#f4f4f5] dark:bg-[#141415] border border-black/[0.08] dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 flex items-center justify-center font-mono font-medium text-xs">
                JSON
              </div>
              <div>
                <div className="font-medium text-sm text-black dark:text-white">Export Complete Metadata (JSON)</div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">Includes tags, author, and description</div>
              </div>
            </div>
            <FiDownload className="w-4 h-4 text-zinc-400 group-hover:text-[#7E3BED] dark:group-hover:text-[#C6FF34] transition-colors duration-150" />
          </button>

          {/* Copy Raw Code */}
          <button
            onClick={handleCopyRawCode}
            className="w-full flex items-center justify-between p-3 rounded-xl border border-black/[0.08] dark:border-white/[0.1] hover:border-[#7E3BED] dark:hover:border-[#C6FF34] hover:bg-[#fafafa] dark:hover:bg-[#141415] transition-colors duration-150 text-left group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#f4f4f5] dark:bg-[#141415] border border-black/[0.08] dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 flex items-center justify-center">
                <FiCode className="w-4 h-4" />
              </div>
              <div>
                <div className="font-medium text-sm text-black dark:text-white">Copy Plain Source Code</div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">Copy plain code text without markdown</div>
              </div>
            </div>
            {copiedType === 'code' ? <FiCheck className="w-4 h-4 text-[#16a34a] dark:text-[#4cc38a]" /> : <FiCopy className="w-4 h-4 text-zinc-400 group-hover:text-[#7E3BED] dark:group-hover:text-[#C6FF34] transition-colors duration-150" />}
          </button>

          {/* Copy cURL for CLI / Terminal */}
          <button
            onClick={handleCopyCurl}
            className="w-full flex items-center justify-between p-3 rounded-xl border border-black/[0.08] dark:border-white/[0.1] hover:border-[#7E3BED] dark:hover:border-[#C6FF34] hover:bg-[#fafafa] dark:hover:bg-[#141415] transition-colors duration-150 text-left group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#f4f4f5] dark:bg-[#141415] border border-black/[0.08] dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 flex items-center justify-center">
                <FiTerminal className="w-4 h-4" />
              </div>
              <div>
                <div className="font-medium text-sm text-black dark:text-white">Copy cURL Command</div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">Stream code directly into terminal</div>
              </div>
            </div>
            {copiedType === 'curl' ? <FiCheck className="w-4 h-4 text-[#16a34a] dark:text-[#4cc38a]" /> : <FiCopy className="w-4 h-4 text-zinc-400 group-hover:text-[#7E3BED] dark:group-hover:text-[#C6FF34] transition-colors duration-150" />}
          </button>
        </div>

        <div className="pt-2 flex justify-end">
          <button onClick={onClose} className="btn-secondary text-xs">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;
