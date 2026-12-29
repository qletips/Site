import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../types';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  const navLinkClass = (active: boolean) =>
    `relative font-label text-label-lg py-1 transition-all duration-300 whitespace-nowrap shrink-0 ${
      active
        ? 'text-terracotta border-b-2 border-terracotta'
        : 'text-on-surface hover:text-terracotta border-b-2 border-transparent'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-border-subtle">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4 sm:gap-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-headline text-[20px] sm:text-headline-sm text-on-surface tracking-tight shrink-0 whitespace-nowrap hover:text-terracotta transition-colors duration-300"
        >
          Terroir &amp; Braise
        </button>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-8"
        >
          <button
            type="button"
            aria-current={currentPage === 'home' ? 'page' : undefined}
            onClick={() => handleLinkClick('home')}
            className={navLinkClass(currentPage === 'home')}
          >
            Accueil
          </button>
          <button
            type="button"
            aria-current={currentPage === 'carte' ? 'page' : undefined}
            onClick={() => handleLinkClick('carte')}
            className={navLinkClass(currentPage === 'carte')}
          >
            La Carte
          </button>
          <button
            type="button"
            aria-current={currentPage === 'histoire' ? 'page' : undefined}
            onClick={() => handleLinkClick('histoire')}
            className={navLinkClass(currentPage === 'histoire')}
          >
            L&apos;Histoire
          </button>
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('reserver')}
            className="hidden sm:inline-flex items-center justify-center bg-terracotta hover:bg-terracotta-dark text-on-primary font-label text-label-lg px-5 py-2.5 rounded-sm transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-dark whitespace-nowrap shrink-0"
          >
            Réserver une table
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-border-subtle text-on-surface hover:bg-surface-container-low transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-dark"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigation mobile"
          className="md:hidden border-t border-border-subtle bg-surface px-5 py-5 flex flex-col gap-2"
        >
          <button
            type="button"
            aria-current={currentPage === 'home' ? 'page' : undefined}
            onClick={() => handleLinkClick('home')}
            className={`text-left font-label text-body-md py-3 px-2 rounded-sm transition-colors duration-300 ${
              currentPage === 'home'
                ? 'text-terracotta bg-terracotta-soft/50'
                : 'text-on-surface hover:bg-surface-container-low'
            }`}
          >
            Accueil
          </button>
          <button
            type="button"
            aria-current={currentPage === 'carte' ? 'page' : undefined}
            onClick={() => handleLinkClick('carte')}
            className={`text-left font-label text-body-md py-3 px-2 rounded-sm transition-colors duration-300 ${
              currentPage === 'carte'
                ? 'text-terracotta bg-terracotta-soft/50'
                : 'text-on-surface hover:bg-surface-container-low'
            }`}
          >
            La Carte
          </button>
          <button
            type="button"
            aria-current={currentPage === 'histoire' ? 'page' : undefined}
            onClick={() => handleLinkClick('histoire')}
            className={`text-left font-label text-body-md py-3 px-2 rounded-sm transition-colors duration-300 ${
              currentPage === 'histoire'
                ? 'text-terracotta bg-terracotta-soft/50'
                : 'text-on-surface hover:bg-surface-container-low'
            }`}
          >
            L&apos;Histoire
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('reserver')}
            className="mt-2 inline-flex items-center justify-center bg-terracotta hover:bg-terracotta-dark text-on-primary font-label text-label-lg px-6 py-3.5 rounded-sm transition-all duration-300 min-h-[48px]"
          >
            Réserver une table
          </button>
        </nav>
      )}
    </header>
  );
}
