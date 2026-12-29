import { useEffect, useState, type KeyboardEvent } from 'react';
import { Check, Leaf, WheatOff } from 'lucide-react';
import { DIETARY_FILTERS, MENU_CATEGORIES, TASTING_MENU } from '../data/menuData';
import type { DietaryTag, MenuCategoryId, PageRoute } from '../types';

interface LaCartePageProps {
  initialCategory?: MenuCategoryId;
  onNavigate: (page: PageRoute, options?: { prefillNote?: string }) => void;
}

export function LaCartePage({ initialCategory = 'entrees', onNavigate }: LaCartePageProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<MenuCategoryId>(initialCategory);
  const [selectedDietary, setSelectedDietary] = useState<DietaryTag[]>([]);

  useEffect(() => {
    setActiveCategoryId(initialCategory);
  }, [initialCategory]);

  const activeCategory =
    MENU_CATEGORIES.find((cat) => cat.id === activeCategoryId) ?? MENU_CATEGORIES[0];

  const filteredItems =
    selectedDietary.length === 0
      ? activeCategory.items
      : activeCategory.items.filter((item) =>
          selectedDietary.every((tag) => item.tags?.includes(tag)),
        );

  const toggleDietary = (tag: DietaryTag) => {
    setSelectedDietary((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    );
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = MENU_CATEGORIES[(index + 1) % MENU_CATEGORIES.length];
      setActiveCategoryId(next.id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = MENU_CATEGORIES[(index - 1 + MENU_CATEGORIES.length) % MENU_CATEGORIES.length];
      setActiveCategoryId(prev.id);
    }
  };

  return (
    <main className="flex-1">
      {/* Refined Page Header */}
      <section className="pt-12 sm:pt-20 pb-8 sm:pb-12 bg-surface">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 text-center flex flex-col items-center gap-3.5 sm:gap-4">
          <span className="font-label text-label-sm text-terracotta">
            Cuisine au feu de bois · Édition Décembre
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Notre Carte de Saison
          </h1>
          <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Notre carte évolue chaque mois au gré des récoltes, de la criée et de nos producteurs
            partenaires.
          </p>
        </div>
      </section>

      {/* Tabs, Dietary Filters, 2-Column Dish Grid & Tasting Menu Callout */}
      <section className="pb-14 sm:pb-20 bg-surface">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 flex flex-col gap-7 sm:gap-8">
          {/* Primary Category Tabs (edge-to-edge scroll on mobile) */}
          <div className="border-b border-border-subtle overflow-x-auto -mx-5 px-5 sm:mx-0 sm:px-0">
            <div
              role="tablist"
              aria-label="Catégories de la carte"
              className="flex items-center justify-start md:justify-center gap-6 sm:gap-8 min-w-max"
            >
              {MENU_CATEGORIES.map((category, index) => {
                const isActive = category.id === activeCategoryId;
                return (
                  <button
                    key={category.id}
                    id={`tab-${category.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    aria-controls={`panel-${category.id}`}
                    onClick={() => setActiveCategoryId(category.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`py-3 sm:pb-4 border-b-2 font-label text-label-lg transition-all duration-300 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'border-terracotta text-on-surface'
                        : 'border-transparent text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Secondary Dietary Filters */}
          <div className="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-body text-body-sm text-on-surface-variant mr-1 w-full sm:w-auto">
                Filtrer par régime :
              </span>
              {DIETARY_FILTERS.map((tag) => {
                const active = selectedDietary.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleDietary(tag)}
                    className={`min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm border font-label text-label-sm transition-all duration-300 whitespace-nowrap ${
                      active
                        ? 'bg-dark-olive border-dark-olive text-on-dark-olive'
                        : 'bg-card border-border-subtle text-on-surface-variant hover:border-dark-olive hover:text-on-surface'
                    }`}
                  >
                    {active ? (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : tag === 'Végétarien' ? (
                      <Leaf className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <WheatOff className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{tag}</span>
                  </button>
                );
              })}
              {selectedDietary.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedDietary([])}
                  className="font-body text-body-sm text-terracotta hover:text-terracotta-dark underline underline-offset-2 ml-1 transition-colors duration-300 py-1"
                >
                  Réinitialiser
                </button>
              )}
            </div>

            <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
              {filteredItems.length} {filteredItems.length > 1 ? 'suggestions' : 'suggestion'}
            </span>
          </div>

          {/* 2-Column Dish Cards Grid */}
          <div
            id={`panel-${activeCategory.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeCategory.id}`}
          >
            {filteredItems.length === 0 ? (
              <div className="bg-card border border-border-subtle rounded-sm p-8 text-center flex flex-col items-center gap-3">
                <p className="font-body text-body-md text-on-surface-variant">
                  Aucun plat de cette catégorie ne correspond à tous les filtres sélectionnés.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedDietary([])}
                  className="font-label text-label-lg text-terracotta hover:text-terracotta-dark underline underline-offset-2"
                >
                  Afficher toute la catégorie
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {filteredItems.map((item) => (
                  <article
                    key={item.id}
                    className="bg-card border border-border-subtle hover:border-terracotta/50 rounded-sm p-5 sm:p-6 flex flex-col justify-between gap-2.5 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h2 className="font-headline text-headline-sm text-on-surface min-w-0">
                        {item.name}
                      </h2>
                      <span className="font-body text-mono-md text-terracotta tabular-nums shrink-0">
                        {item.price}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                      {item.description}
                    </p>
                    {item.tags && item.tags.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2 text-label-sm font-label text-dark-olive pt-1">
                        {item.tags.map((tag, idx) => (
                          <span key={tag} className="inline-flex items-center gap-2">
                            {idx > 0 && (
                              <span className="text-on-surface-variant/50" aria-hidden="true">
                                ·
                              </span>
                            )}
                            <span>{tag}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Highlighted Callout Box: Menu Dégustation en 5 temps — 78€ */}
          <aside className="mt-4 bg-card border border-border-subtle rounded-sm p-6 sm:p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-label text-label-sm text-terracotta">
                Expérience du Chef
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                {TASTING_MENU.title} —{' '}
                <span className="text-terracotta tabular-nums">{TASTING_MENU.price}</span>
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {TASTING_MENU.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-between gap-4 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-border-subtle">
              <div className="flex flex-col lg:items-end gap-1">
                <span className="font-headline text-headline-md text-on-surface tabular-nums">
                  {TASTING_MENU.price} / personne
                </span>
                <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                  {TASTING_MENU.pairingNote}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  onNavigate('reserver', {
                    prefillNote: `${TASTING_MENU.title} (${TASTING_MENU.price} / personne)`,
                  })
                }
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center bg-terracotta hover:bg-terracotta-dark text-on-primary font-label text-label-lg px-8 py-3.5 rounded-sm transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-dark whitespace-nowrap"
              >
                Réserver ce menu
              </button>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
