import { useEffect, useState } from 'react';
import { ArrowRight, Quote } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { IMAGES, SIGNATURE_DISHES } from '../data/menuData';
import type { MenuCategoryId, PageRoute } from '../types';

interface LandingPageProps {
  onNavigate: (page: PageRoute, options?: { menuCategory?: MenuCategoryId }) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const [parallaxOffset, setParallaxOffset] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleScroll = () => {
      const y = window.scrollY;
      if (y <= 900) {
        setParallaxOffset(Math.round(y * 0.18));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="flex-1">
      {/* Full-Width Hero Section with subtle parallax */}
      <section className="relative w-full min-h-[540px] sm:min-h-[640px] lg:min-h-[760px] flex items-center justify-center overflow-hidden bg-deep-charcoal">
        <div
          className="absolute inset-x-0 -top-10 -bottom-10 will-change-transform"
          style={{ transform: `translate3d(0, ${parallaxOffset}px, 0)` }}
        >
          <ImageWithFallback
            src={IMAGES.heroWoodfiredTable}
            alt="Plats gastronomiques cuits au feu de bois servis sur une table en chêne rustique"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-b from-deep-charcoal/50 via-deep-charcoal/55 to-deep-charcoal/70"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-[900px] mx-auto px-5 sm:px-6 py-16 sm:py-20 text-center flex flex-col items-center gap-6 sm:gap-7">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-dark-olive text-balance">
            Le goût brut, élevé à la braise
          </h1>

          <p className="font-body text-body-md sm:text-body-lg text-on-dark-olive/95 text-pretty max-w-prose">
            Une cuisine bistronomique de la terre à l&apos;assiette, portée par la flamme de chêne
            et les récoltes vivantes de nos producteurs locaux.
          </p>

          <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('carte')}
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center bg-dark-olive hover:bg-deep-charcoal text-on-secondary border border-on-dark-olive/30 font-label text-label-lg px-8 py-3.5 rounded-sm transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-dark-olive whitespace-nowrap"
            >
              Découvrir la carte
            </button>

            <button
              type="button"
              onClick={() => onNavigate('reserver')}
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center bg-terracotta hover:bg-terracotta-dark text-on-primary font-label text-label-lg px-8 py-3.5 rounded-sm transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-dark-olive whitespace-nowrap"
            >
              Réserver
            </button>
          </div>
        </div>
      </section>

      {/* Split Section: Chef's Philosophy & Local Sourcing */}
      <section className="py-14 sm:py-20 bg-surface">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
          {/* Image Left */}
          <div className="lg:col-span-6">
            <div className="aspect-[3/4] sm:aspect-[4/5] max-h-[600px] w-full overflow-hidden rounded-sm bg-surface-container border border-border-subtle">
              <ImageWithFallback
                src={IMAGES.chefHearthSourcing}
                alt="Le chef Julien Moreau devant le foyer à bois entouré de légumes frais du terroir"
                className="w-full h-full object-cover object-[center_20%]"
              />
            </div>
          </div>

          {/* Text Right */}
          <div className="lg:col-span-6 flex flex-col gap-5 sm:gap-6 lg:pl-8">
            <span className="font-label text-label-sm text-terracotta">
              Philosophie &amp; circuits courts
            </span>

            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Le feu vivant comme premier assaisonnement
            </h2>

            <div className="flex flex-col gap-4 max-w-prose">
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Chez Terroir &amp; Braise, la carte s&apos;écrit chaque matin au rythme des
                arrivages. Le chef Julien Moreau travaille exclusivement avec des maraîchers,
                éleveurs et pêcheurs situés à moins de soixante kilomètres de notre table.
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Dans notre âtre ouvert, le bois de chêne et les sarments de vigne sculptent les
                saveurs : saisie franche sur la flamme, cuisson lente sous la cendre ou fumage à
                froid. Chaque geste cherche la justesse du produit brut, sans artifice.
              </p>
            </div>

            <div className="pt-6 mt-1 border-t border-border-subtle grid grid-cols-2 gap-6 max-w-md">
              <div className="flex flex-col gap-1.5">
                <span className="font-headline text-headline-sm text-on-surface tabular-nums">
                  100 %
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Producteurs locaux en circuit court
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="font-headline text-headline-sm text-on-surface">
                  Chêne &amp; Vigne
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Cuisson exclusive au feu de bois
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('histoire')}
                className="inline-flex items-center gap-2 font-label text-label-lg text-terracotta hover:text-terracotta-dark transition-colors duration-300 py-1"
              >
                <span>Découvrir notre histoire</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Dishes Grid (3 Dishes) */}
      <section className="py-14 sm:py-20 bg-surface-container-low border-y border-border-subtle">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 flex flex-col gap-10 sm:gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
            <div className="flex flex-col gap-2.5 max-w-xl">
              <span className="font-label text-label-sm text-terracotta">La carte du moment</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Trois signatures de la braise
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
              Sélection de saison servie midi et soir, accompagnée de nos pains au levain cuits sur
              pierre.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {SIGNATURE_DISHES.map((dish) => (
              <article
                key={dish.id}
                onClick={() => onNavigate('carte', { menuCategory: dish.targetCategory })}
                className="bg-card rounded-sm overflow-hidden flex flex-col h-full border border-border-subtle hover:border-terracotta/60 transition-all duration-300 cursor-pointer group"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-surface-container">
                  <ImageWithFallback
                    src={dish.image}
                    alt={dish.alt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-5 sm:p-6 flex flex-col gap-2.5 flex-1">
                  <header className="flex items-start justify-between gap-4">
                    <h3 className="font-headline text-headline-sm text-on-surface group-hover:text-terracotta transition-colors duration-300 min-w-0">
                      {dish.title}
                    </h3>
                    <span className="font-body text-mono-md text-terracotta tabular-nums shrink-0">
                      {dish.price}
                    </span>
                  </header>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {dish.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Food Critic Quote Block on Dark Olive Background */}
      <section className="py-14 sm:py-20 bg-dark-olive text-on-dark-olive">
        <div className="max-w-[860px] mx-auto px-5 sm:px-6 text-center flex flex-col items-center gap-6">
          <Quote className="w-9 h-9 sm:w-10 sm:h-10 text-on-dark-olive/70" aria-hidden="true" />
          <blockquote className="font-headline text-[24px] leading-[34px] sm:text-headline-md md:text-headline-lg font-medium italic text-on-dark-olive text-balance">
            « Une maîtrise rare du feu vivant. Chaque assiette chez Terroir &amp; Braise révèle la
            vérité du produit brut avec une élégance bouleversante. »
          </blockquote>
          <cite className="not-italic font-label text-label-sm text-olive-soft">
            Claire Delacroix — Chronique Gastronomique
          </cite>
        </div>
      </section>
    </main>
  );
}
