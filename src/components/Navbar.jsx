import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import CommandPalette from './CommandPalette';
import CheatSheetModal from './CheatSheetModal';
import BrandLogo from './BrandLogo';
import { FiSearch, FiCommand, FiBookOpen } from 'react-icons/fi';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { darkMode, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [cheatSheetOpen, setCheatSheetOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const avatarInitials = user?.username
    ? user.username.slice(0, 2).toUpperCase()
    : '??';

  const navLinks = [
    {
      to: '/',
      label: 'Home',
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l9-9 9 9M9 21V12h6v9" />
        </svg>
      ),
    },
    {
      to: '/search',
      label: 'Search',
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <circle cx={11} cy={11} r={7} />
          <line x1={21} y1={21} x2={16.65} y2={16.65} />
        </svg>
      ),
    },
    ...(user
      ? [{
          to: '/collections',
          label: 'Collections',
          icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 12 12 17 22 12" />
              <polyline points="2 17 12 22 22 17" />
            </svg>
          ),
        }]
      : []),
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 dark:bg-black/95 backdrop-blur-md border-b border-black/[0.08] dark:border-white/[0.1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo on the Left */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E3BED] dark:focus-visible:ring-[#C6FF34] rounded-lg">
            <BrandLogo className="w-7 h-7" />
            <span className="text-sm sm:text-base font-medium text-black dark:text-white tracking-tight">
              Code Snippet Manager
            </span>
          </Link>

          {/* Desktop Nav Links (Center) */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label, icon }) => (
              <Link
                key={to}
                to={to}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-[#141415] hover:text-black dark:hover:text-white transition-colors duration-150"
              >
                {icon}
                {label}
              </Link>
            ))}
          </div>

          {/* Right side controls */}
          <div className="flex items-center gap-2">
            {/* Quick Search Button */}
            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              className="inline-flex items-center gap-2 p-2 sm:px-3 sm:py-1.5 rounded-lg text-xs font-medium text-zinc-600 dark:text-zinc-300 bg-[#f4f4f5] dark:bg-[#141415] border border-black/[0.08] dark:border-white/[0.1] hover:border-black/[0.2] dark:hover:border-white/[0.2] hover:text-black dark:hover:text-white transition-colors duration-150"
              title="Quick Search (Cmd+K or Ctrl+K)"
              aria-label="Quick Search"
            >
              <FiSearch className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[11px] font-mono font-normal text-zinc-500 dark:text-zinc-400 bg-white dark:bg-black border border-black/[0.08] dark:border-white/[0.1] rounded">
                ⌘K
              </kbd>
            </button>

            {/* Cheat Sheet Button */}
            <button
              type="button"
              onClick={() => setCheatSheetOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-600 dark:text-zinc-300 bg-[#f4f4f5] dark:bg-[#141415] border border-black/[0.08] dark:border-white/[0.1] hover:border-black/[0.2] dark:hover:border-white/[0.2] hover:text-black dark:hover:text-white transition-colors duration-150"
              title="Developer & Student Cheat Sheet (Big-O, JS, Python, Git)"
              aria-label="Cheat Sheet"
            >
              <FiBookOpen className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
              <span>Cheat sheet</span>
            </button>

            {/* Theme toggle (Desktop only) */}
            <button
              onClick={toggleTheme}
              className="hidden md:inline-flex p-2 rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-[#141415] hover:text-black dark:hover:text-white transition-colors duration-150"
              aria-label="Toggle theme"
            >
              {darkMode ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <circle cx={12} cy={12} r={4} />
                  <line x1={12} y1={1} x2={12} y2={3} />
                  <line x1={12} y1={21} x2={12} y2={23} />
                  <line x1={4.22} y1={4.22} x2={5.64} y2={5.64} />
                  <line x1={18.36} y1={18.36} x2={19.78} y2={19.78} />
                  <line x1={1} y1={12} x2={3} y2={12} />
                  <line x1={21} y1={12} x2={23} y2={12} />
                  <line x1={4.22} y1={19.78} x2={5.64} y2={18.36} />
                  <line x1={18.36} y1={5.64} x2={19.78} y2={4.22} />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            {/* Desktop Auth Section */}
            <div className="hidden md:flex items-center gap-2">
              {user ? (
                <>
                  <Link
                    to="/create"
                    className="btn-primary py-1.5 px-3.5 text-sm"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <line x1={12} y1={5} x2={12} y2={19} />
                      <line x1={5} y1={12} x2={19} y2={12} />
                    </svg>
                    <span>New Snippet</span>
                  </Link>

                  {/* Desktop Avatar Dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                      className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg hover:bg-slate-100 dark:hover:bg-[#141415] transition-colors duration-150"
                    >
                      <div className="w-7 h-7 rounded-full bg-[#7E3BED] dark:bg-[#C6FF34] flex items-center justify-center text-white dark:text-black text-xs font-medium">
                        {avatarInitials}
                      </div>
                      <span className="text-sm font-medium text-black dark:text-white">
                        {user.username}
                      </span>
                      <svg className={`w-4 h-4 text-zinc-400 transition-transform duration-150 ${profileMenuOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>

                    {profileMenuOpen && (
                      <div className="absolute right-0 mt-2 w-48 glass-strong rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] dark:shadow-none animate-scale-in overflow-hidden">
                        <Link
                          to="/profile"
                          onClick={() => setProfileMenuOpen(false)}
                          className="flex items-center gap-2 px-3.5 py-2 text-sm text-zinc-700 dark:text-zinc-200 hover:bg-[#f4f4f5] dark:hover:bg-[#141415] transition-colors duration-150"
                        >
                          <svg className="w-4 h-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                            <circle cx={12} cy={8} r={4} />
                            <path strokeLinecap="round" d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                          </svg>
                          My profile
                        </Link>
                        <div className="border-t border-black/[0.08] dark:border-white/[0.08]" />
                        <button
                          onClick={() => { setProfileMenuOpen(false); handleLogout(); }}
                          className="w-full flex items-center gap-2 px-3.5 py-2 text-sm text-[#dc2626] dark:text-[#e5484d] hover:bg-red-50/60 dark:hover:bg-red-950/30 transition-colors duration-150"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                            <path strokeLinecap="round" d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
                            <polyline points="16 17 21 12 16 7" />
                            <line x1={21} y1={12} x2={9} y2={12} />
                          </svg>
                          Sign out
                        </button>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-3">
                  <Link to="/login" className="px-2.5 py-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-colors duration-150">Sign in</Link>
                  <Link to="/register" className="btn-primary py-1.5 px-3.5 text-sm">Get started</Link>
                </div>
              )}
            </div>

            {/* Mobile Hamburger Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-[#141415] transition-colors duration-150"
              aria-label="Toggle menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                {mobileMenuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        {mobileMenuOpen && (
          <div className="md:hidden py-3 border-t border-black/[0.08] dark:border-white/[0.08] animate-fade-in bg-white dark:bg-black">
            <div className="flex flex-col gap-1">
              {navLinks.map(({ to, label, icon }) => (
                <Link
                  key={to}
                  onClick={() => setMobileMenuOpen(false)}
                  to={to}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-[#f4f4f5] dark:hover:bg-[#141415] transition-colors duration-150"
                >
                  {icon}
                  {label}
                </Link>
              ))}

              <div className="border-t border-black/[0.08] dark:border-white/[0.08] my-2" />

              {/* Theme Toggle (Mobile Menu) */}
              <button
                onClick={() => { toggleTheme(); }}
                className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-[#f4f4f5] dark:hover:bg-[#141415] transition-colors duration-150"
              >
                <div className="flex items-center gap-2.5">
                  {darkMode ? (
                    <>
                      <svg className="w-4 h-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                        <circle cx={12} cy={12} r={4} />
                        <line x1={12} y1={1} x2={12} y2={3} />
                        <line x1={12} y1={21} x2={12} y2={23} />
                        <line x1={4.22} y1={4.22} x2={5.64} y2={5.64} />
                        <line x1={18.36} y1={18.36} x2={19.78} y2={19.78} />
                        <line x1={1} y1={12} x2={3} y2={12} />
                        <line x1={21} y1={12} x2={23} y2={12} />
                        <line x1={4.22} y1={19.78} x2={5.64} y2={18.36} />
                        <line x1={18.36} y1={5.64} x2={19.78} y2={4.22} />
                      </svg>
                      <span>Light mode</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                      </svg>
                      <span>Dark mode</span>
                    </>
                  )}
                </div>
                <div className={`w-9 h-5 rounded-full p-0.5 transition-colors duration-150 cursor-pointer ${darkMode ? 'bg-[#C6FF34]' : 'bg-zinc-200 dark:bg-zinc-700'}`}>
                  <div className={`w-4 h-4 ${darkMode ? 'bg-black' : 'bg-white'} rounded-full transition-transform duration-150 ${darkMode ? 'translate-x-4' : 'translate-x-0'}`} />
                </div>
              </button>

              <div className="border-t border-black/[0.08] dark:border-white/[0.08] my-2" />

              {user ? (
                <>
                  {/* Logged in User Badge inside Mobile Menu */}
                  <div className="flex items-center gap-3 px-3 py-2 mb-1">
                    <div className="w-8 h-8 rounded-full bg-[#7E3BED] dark:bg-[#C6FF34] flex items-center justify-center text-white dark:text-black text-xs font-medium">
                      {avatarInitials}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-black dark:text-white">{user.username}</div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400">{user.email}</div>
                    </div>
                  </div>

                  <Link
                    onClick={() => setMobileMenuOpen(false)}
                    to="/profile"
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-[#f4f4f5] dark:hover:bg-[#141415] transition-colors duration-150"
                  >
                    <svg className="w-4 h-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                      <circle cx={12} cy={8} r={4} />
                      <path strokeLinecap="round" d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                    </svg>
                    My profile
                  </Link>

                  <Link
                    onClick={() => setMobileMenuOpen(false)}
                    to="/create"
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-[#f4f4f5] dark:hover:bg-[#141415] transition-colors duration-150"
                  >
                    <svg className="w-4 h-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                      <line x1={12} y1={5} x2={12} y2={19} />
                      <line x1={5} y1={12} x2={19} y2={12} />
                    </svg>
                    New snippet
                  </Link>

                  <button
                    onClick={() => { setMobileMenuOpen(false); handleLogout(); }}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-[#dc2626] dark:text-[#e5484d] hover:bg-red-50/60 dark:hover:bg-red-950/30 transition-colors duration-150 text-left"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                      <path strokeLinecap="round" d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
                      <polyline points="16 17 21 12 16 7" />
                      <line x1={21} y1={12} x2={9} y2={12} />
                    </svg>
                    Sign out
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-2 pt-2 px-3">
                  <Link
                    onClick={() => setMobileMenuOpen(false)}
                    to="/login"
                    className="btn-secondary w-full text-sm py-2 text-center rounded-lg"
                  >
                    Sign in
                  </Link>
                  <Link
                    onClick={() => setMobileMenuOpen(false)}
                    to="/register"
                    className="btn-primary w-full text-sm py-2 text-center rounded-lg"
                  >
                    Get started
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <CommandPalette
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
      />

      <CheatSheetModal
        isOpen={cheatSheetOpen}
        onClose={() => setCheatSheetOpen(false)}
      />
    </nav>
  );
};

export default Navbar;
