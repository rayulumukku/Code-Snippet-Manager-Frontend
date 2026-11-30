import { useState, useEffect } from 'react';
import BrandLogo from './BrandLogo';

const Loader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // Loader will show for 2 seconds

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white dark:bg-black transition-opacity duration-300">
      <div className="relative flex flex-col items-center">
        {/* Logo Container */}
        <div className="relative h-16 w-16 flex items-center justify-center rounded-2xl border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#0f0f10]">
          <BrandLogo className="h-10 w-10" alt="Logo" />
        </div>
      </div>
    </div>
  );
};

export default Loader;
