import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href="#accueil"
      aria-label="Remonter en haut de page"
      className={`fixed bottom-6 right-6 z-30 flex h-11 w-11 items-center justify-center rounded-xl border border-sky-500/40 bg-obsidian-900/90 text-sky-300 shadow-lg shadow-black/40 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 hover:bg-sky-500/15 hover:text-white ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </a>
  );
}
