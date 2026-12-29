import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LaCartePage } from './pages/LaCartePage';
import { LandingPage } from './pages/LandingPage';
import { LHistoirePage } from './pages/LHistoirePage';
import { ReserverPage } from './pages/ReserverPage';
import type { MenuCategoryId, PageRoute } from './types';

function parseRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (hash === 'carte' || hash === 'histoire' || hash === 'reserver') {
    return hash;
  }
  return 'home';
}

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Terroir & Braise — Cuisine au feu de bois',
  carte: 'La Carte — Terroir & Braise',
  histoire: "L'Histoire — Terroir & Braise",
  reserver: 'Réserver une table — Terroir & Braise',
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseRouteFromHash());
  const [menuCategory, setMenuCategory] = useState<MenuCategoryId>('entrees');
  const [prefillNote, setPrefillNote] = useState<string>('');

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(parseRouteFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = useCallback(
    (
      page: PageRoute,
      options?: { menuCategory?: MenuCategoryId; prefillNote?: string },
    ) => {
      if (options?.menuCategory) {
        setMenuCategory(options.menuCategory);
      }
      if (options?.prefillNote !== undefined) {
        setPrefillNote(options.prefillNote);
      } else if (page === 'reserver') {
        setPrefillNote('');
      }

      setCurrentPage(page);
      window.location.hash = page === 'home' ? '' : `#/${page}`;
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [],
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <div key={currentPage} className="flex-1 flex flex-col animate-page-enter">
        {currentPage === 'home' && <LandingPage onNavigate={handleNavigate} />}
        {currentPage === 'carte' && (
          <LaCartePage initialCategory={menuCategory} onNavigate={handleNavigate} />
        )}
        {currentPage === 'histoire' && <LHistoirePage onNavigate={handleNavigate} />}
        {currentPage === 'reserver' && (
          <ReserverPage prefillNote={prefillNote} onNavigate={handleNavigate} />
        )}
      </div>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
