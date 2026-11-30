import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import { FiCode, FiSearch, FiFolder, FiBookmark, FiExternalLink, FiHeart } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-black transition-colors duration-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Brand Info */}
          <div className="space-y-3">
            <Link to="/" className="flex items-center gap-2.5 w-fit">
              <BrandLogo className="w-7 h-7" />
              <span className="text-base font-medium text-black dark:text-white tracking-tight">
                Code Snippet Manager
              </span>
            </Link>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              A code library built for developers and students to store, analyze, and share reusable snippets.
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h3 className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-3">
              Quick navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-zinc-700 dark:text-zinc-300 hover:text-[#7E3BED] dark:hover:text-[#C6FF34] transition-colors duration-150 inline-flex items-center gap-2">
                  <FiCode className="w-4 h-4 text-zinc-500 dark:text-zinc-400" /> Home
                </Link>
              </li>
              <li>
                <Link to="/search" className="text-zinc-700 dark:text-zinc-300 hover:text-[#7E3BED] dark:hover:text-[#C6FF34] transition-colors duration-150 inline-flex items-center gap-2">
                  <FiSearch className="w-4 h-4 text-zinc-500 dark:text-zinc-400" /> Search library
                </Link>
              </li>
              <li>
                <Link to="/collections" className="text-zinc-700 dark:text-zinc-300 hover:text-[#7E3BED] dark:hover:text-[#C6FF34] transition-colors duration-150 inline-flex items-center gap-2">
                  <FiFolder className="w-4 h-4 text-zinc-500 dark:text-zinc-400" /> Collections
                </Link>
              </li>
              <li>
                <Link to="/create" className="text-zinc-700 dark:text-zinc-300 hover:text-[#7E3BED] dark:hover:text-[#C6FF34] transition-colors duration-150 inline-flex items-center gap-2">
                  <FiBookmark className="w-4 h-4 text-zinc-500 dark:text-zinc-400" /> Create snippet
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Popular Languages */}
          <div>
            <h3 className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-3">
              Popular languages
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {['javascript', 'python', 'typescript', 'cpp', 'java', 'react', 'go', 'html', 'css', 'sql'].map((lang) => (
                <Link
                  key={lang}
                  to={`/search?language=${lang}`}
                  className="px-2.5 py-1 text-xs font-normal rounded-md bg-[#f4f4f5] dark:bg-[#141415] border border-black/[0.08] dark:border-white/[0.1] text-zinc-800 dark:text-zinc-200 hover:border-[#7E3BED] hover:text-[#7E3BED] dark:hover:border-[#C6FF34] dark:hover:text-[#C6FF34] transition-colors duration-150 capitalize"
                >
                  {lang}
                </Link>
              ))}
            </div>
          </div>

          {/* Col 4: Portfolio Developer Card */}
          <div className="p-5 rounded-xl bg-[#fafafa] dark:bg-[#0f0f10] border border-black/[0.08] dark:border-white/[0.1] flex flex-col justify-between gap-4">
            <div>
              <h4 className="text-sm font-medium text-black dark:text-white mb-1">
                Developer portfolio
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Built with structured indexing, local code execution, and active-recall testing.
              </p>
            </div>
            <a
              href="https://rayulumukku.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs py-2 px-3.5"
            >
              Visit portfolio <FiExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Credits Bar */}
        <div className="pt-6 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <div>
            © 2025 Code Snippet Manager
          </div>

          <div className="flex items-center gap-1.5">
            <span>Developed by</span>
            <a
              href="https://rayulumukku.com"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer font-medium text-[#7E3BED] dark:text-[#C6FF34] hover:underline inline-flex items-center gap-1 transition-colors duration-150"
              title="Visit Rayulu Mukku's Portfolio (rayulumukku.com)"
            >
              Rayulu Mukku
              <FiExternalLink className="w-3 h-3 inline-block" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
