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
    `relative font-label text-label-lg py-gutter-xs transition-all duration-300 whitespace-nowrap shrink-0 ${
      active
        ? 'text-terracotta border-b-2 border-terracotta'
        : 'text-on-surface hover:text-terracotta border-b-2 border-transparent'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-border-subtle">
      <div className="max-w-[1280px] mx-auto px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-headline text-headline-sm text-on-surface tracking-tight shrink-0 whitespace-nowrap hover:text-terracotta transition-colors duration-300"
        >
          Terroir &amp; Braise
        </button>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-gutter-xl"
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
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('reserver')}
            className="hidden sm:inline-flex items-center justify-center bg-terracotta hover:bg-terracotta-dark text-on-primary font-label text-label-lg px-gutter-lg py-gutter-sm rounded-sm transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-dark whitespace-nowrap shrink-0"
          >
            Réserver une table
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-border-subtle text-on-surface hover:bg-surface-container-low transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-dark"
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
          className="md:hidden border-t border-border-subtle bg-surface px-page-margin py-gutter-lg flex flex-col gap-gutter-md"
        >
          <button
            type="button"
            aria-current={currentPage === 'home' ? 'page' : undefined}
            onClick={() => handleLinkClick('home')}
            className={`text-left font-label text-label-lg py-gutter-xs transition-colors duration-300 ${
              currentPage === 'home' ? 'text-terracotta' : 'text-on-surface'
            }`}
          >
            Accueil
          </button>
          <button
            type="button"
            aria-current={currentPage === 'carte' ? 'page' : undefined}
            onClick={() => handleLinkClick('carte')}
            className={`text-left font-label text-label-lg py-gutter-xs transition-colors duration-300 ${
              currentPage === 'carte' ? 'text-terracotta' : 'text-on-surface'
            }`}
          >
            La Carte
          </button>
          <button
            type="button"
            aria-current={currentPage === 'histoire' ? 'page' : undefined}
            onClick={() => handleLinkClick('histoire')}
            className={`text-left font-label text-label-lg py-gutter-xs transition-colors duration-300 ${
              currentPage === 'histoire' ? 'text-terracotta' : 'text-on-surface'
            }`}
          >
            L&apos;Histoire
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('reserver')}
            className="inline-flex items-center justify-center bg-terracotta hover:bg-terracotta-dark text-on-primary font-label text-label-lg px-gutter-lg py-gutter-md rounded-sm transition-all duration-300"
          >
            Réserver une table
          </button>
        </nav>
      )}
    </header>
  );
}
