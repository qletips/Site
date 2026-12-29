import { Fish, Sprout, Wheat } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { IMAGES, PRODUCERS, TIMELINE_MILESTONES } from '../data/menuData';
import type { PageRoute, ProducerKind } from '../types';

interface LHistoirePageProps {
  onNavigate: (page: PageRoute) => void;
}

const PRODUCER_META: Record<
  ProducerKind,
  { icon: typeof Sprout; bandClass: string; iconClass: string }
> = {
  maraicher: {
    icon: Sprout,
    bandClass: 'bg-olive-soft',
    iconClass: 'text-dark-olive',
  },
  pecheur: {
    icon: Fish,
    bandClass: 'bg-[#eef1f2]',
    iconClass: 'text-[#354b52]',
  },
  boulanger: {
    icon: Wheat,
    bandClass: 'bg-[#f6efe7]',
    iconClass: 'text-terracotta-dark',
  },
};

export function LHistoirePage({ onNavigate }: LHistoirePageProps) {
  return (
    <main className="flex-1">
      {/* Hero Banner: Portrait of Chef Working Near Open Flames */}
      <section className="relative w-full min-h-[480px] sm:min-h-[540px] lg:min-h-[620px] flex items-end overflow-hidden bg-deep-charcoal">
        <ImageWithFallback
          src={IMAGES.chefOpenFlamesHero}
          alt="Portrait du chef Julien Moreau travaillant près des flammes du foyer ouvert"
          className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/90 via-deep-charcoal/45 to-deep-charcoal/20"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-6 py-12 sm:py-16 lg:py-20 flex flex-col gap-3.5 sm:gap-4">
          <span className="font-label text-label-sm text-olive-soft">
            Notre Maison · Chef Julien Moreau
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-dark-olive text-balance max-w-3xl">
            De la flamme et de la terre
          </h1>
          <p className="font-body text-body-md sm:text-body-lg text-on-dark-olive/95 text-pretty max-w-prose">
            Né d&apos;une passion pour la cuisson ancestrale sur braise et les liens directs avec
            les artisans de notre région.
          </p>
        </div>
      </section>

      {/* Vertical Timeline of the Restaurant's Origins */}
      <section className="py-14 sm:py-20 bg-surface">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
          {/* Intro Left */}
          <div className="lg:col-span-4 flex flex-col gap-3.5 sm:gap-4 lg:sticky lg:top-28">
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
                  className={`py-7 sm:py-8 ${
                    isLast ? 'border-y' : 'border-t'
                  } border-border-subtle grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline transition-colors duration-300 hover:bg-surface-container-low/50 sm:px-4`}
                >
                  <div className="sm:col-span-3">
                    <span className="font-body text-mono-md text-terracotta tabular-nums">
                      {milestone.year}
                    </span>
                  </div>
                  <div className="sm:col-span-9 flex flex-col gap-2">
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

      {/* 3-Column Grid: Local Partner Producers (Editorial Typographic Cards) */}
      <section className="py-14 sm:py-20 bg-surface-container-low border-t border-border-subtle">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 flex flex-col gap-10 sm:gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
            <div className="flex flex-col gap-2.5 max-w-xl">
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {PRODUCERS.map((producer) => {
              const meta = PRODUCER_META[producer.kind];
              const Icon = meta.icon;
              return (
                <article
                  key={producer.id}
                  className="bg-card rounded-sm flex flex-col h-full border border-border-subtle p-6 sm:p-7 gap-5 transition-all duration-300 hover:border-terracotta/50"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className={`w-12 h-12 rounded-sm flex items-center justify-center shrink-0 ${meta.bandClass}`}
                    >
                      <Icon className={`w-6 h-6 ${meta.iconClass}`} aria-hidden="true" />
                    </div>
                    <span className="font-label text-label-sm text-terracotta text-right">
                      {producer.role}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2 flex-1">
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {producer.location}
                    </span>
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      {producer.name}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant text-pretty pt-1">
                      {producer.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border-subtle font-body text-body-sm text-on-surface">
                    {producer.specialty}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing Call-to-Action Banner */}
      <section className="py-14 sm:py-20 bg-dark-olive text-on-dark-olive">
        <div className="max-w-[820px] mx-auto px-5 sm:px-6 text-center flex flex-col items-center gap-5 sm:gap-6">
          <span className="font-label text-label-sm text-olive-soft">À table</span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-dark-olive text-balance">
            Venez partager la chaleur du foyer
          </h2>
          <p className="font-body text-body-md sm:text-body-lg text-on-dark-olive/90 max-w-prose text-pretty">
            Nous vous accueillons du mercredi au dimanche pour le déjeuner et le dîner autour de
            notre cuisine à la braise.
          </p>
          <div className="w-full sm:w-auto pt-2">
            <button
              type="button"
              onClick={() => onNavigate('reserver')}
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center bg-terracotta hover:bg-terracotta-dark text-on-primary font-label text-label-lg px-8 py-3.5 rounded-sm transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-dark-olive whitespace-nowrap"
            >
              Réserver une table
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
