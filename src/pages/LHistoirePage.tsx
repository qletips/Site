import { ImageWithFallback } from '../components/ImageWithFallback';
import { IMAGES, PRODUCERS, TIMELINE_MILESTONES } from '../data/menuData';
import type { PageRoute } from '../types';

interface LHistoirePageProps {
  onNavigate: (page: PageRoute) => void;
}

export function LHistoirePage({ onNavigate }: LHistoirePageProps) {
  return (
    <main className="flex-1">
      {/* Hero Banner: Portrait of Chef Working Near Open Flames */}
      <section className="relative w-full min-h-[540px] lg:min-h-[620px] flex items-end overflow-hidden bg-deep-charcoal">
        <ImageWithFallback
          src={IMAGES.chefOpenFlamesHero}
          alt="Portrait du chef Julien Moreau travaillant près des flammes du foyer ouvert"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/85 via-deep-charcoal/40 to-deep-charcoal/25"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-page-margin py-section-lg flex flex-col gap-gutter-md">
          <span className="font-label text-label-sm text-olive-soft">
            Notre Maison · Chef Julien Moreau
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-dark-olive text-balance max-w-3xl">
            De la flamme et de la terre
          </h1>
          <p className="font-body text-body-lg text-on-dark-olive/95 text-pretty max-w-prose">
            Né d&apos;une passion pour la cuisson ancestrale sur braise et les liens directs avec
            les artisans de notre région.
          </p>
        </div>
      </section>

      {/* Vertical Timeline of the Restaurant's Origins */}
      <section className="py-section-lg bg-surface">
        <div className="max-w-[1280px] mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-section-sm items-start">
          {/* Intro Left */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-md lg:sticky lg:top-28">
            <span className="font-label text-label-sm text-terracotta">Genèse</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Une histoire façonnée par le feu
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Des premières braises allumées dans les vignes jusqu&apos;à l&apos;ouverture de notre
              âtre au cœur de Lyon.
            </p>
          </div>

          {/* Vertical Timeline Right */}
          <div className="lg:col-span-8 flex flex-col">
            {TIMELINE_MILESTONES.map((milestone, idx) => {
              const isLast = idx === TIMELINE_MILESTONES.length - 1;
              return (
                <article
                  key={milestone.year}
                  className={`py-gutter-xl ${
                    isLast ? 'border-y' : 'border-t'
                  } border-border-subtle grid grid-cols-1 sm:grid-cols-12 gap-gutter-md items-baseline transition-colors duration-300 hover:bg-surface-container-low/50 sm:px-gutter-md`}
                >
                  <div className="sm:col-span-3">
                    <span className="font-body text-mono-md text-terracotta tabular-nums">
                      {milestone.year}
                    </span>
                  </div>
                  <div className="sm:col-span-9 flex flex-col gap-gutter-xs">
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      {milestone.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {milestone.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3-Column Grid: Local Partner Producers */}
      <section className="py-section-lg bg-surface-container-low border-t border-border-subtle">
        <div className="max-w-[1280px] mx-auto px-page-margin flex flex-col gap-section-sm">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm max-w-xl">
              <span className="font-label text-label-sm text-terracotta">
                Nos artisans partenaires
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Les mains derrière chaque assiette
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
              Sans leurs gestes patients et leurs terres préservées, notre feu resterait muet.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
            {PRODUCERS.map((producer) => (
              <article
                key={producer.id}
                className="bg-card rounded-sm overflow-hidden flex flex-col h-full border border-border-subtle hover:border-terracotta/50 transition-all duration-300 group"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-surface-container">
                  <ImageWithFallback
                    src={producer.image}
                    alt={producer.alt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <div className="flex items-center gap-gutter-xs font-label text-label-sm text-terracotta">
                    <span>{producer.role}</span>
                    <span className="text-on-surface-variant/50" aria-hidden="true">
                      ·
                    </span>
                    <span>{producer.location}</span>
                  </div>
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    {producer.name}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {producer.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Call-to-Action Banner */}
      <section className="py-section-lg bg-dark-olive text-on-dark-olive">
        <div className="max-w-[820px] mx-auto px-page-margin text-center flex flex-col items-center gap-gutter-lg">
          <span className="font-label text-label-sm text-olive-soft">À table</span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-dark-olive text-balance">
            Venez partager la chaleur du foyer
          </h2>
          <p className="font-body text-body-lg text-on-dark-olive/90 max-w-prose text-pretty">
            Nous vous accueillons du mercredi au dimanche pour le déjeuner et le dîner autour de
            notre cuisine à la braise.
          </p>
          <div className="pt-gutter-xs">
            <button
              type="button"
              onClick={() => onNavigate('reserver')}
              className="inline-flex items-center justify-center bg-terracotta hover:bg-terracotta-dark text-on-primary font-label text-label-lg px-gutter-xl py-gutter-md rounded-sm transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-dark-olive whitespace-nowrap"
            >
              Réserver une table
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
