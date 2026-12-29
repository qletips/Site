import { useState, type FormEvent } from 'react';
import { CheckCircle2, Facebook, Instagram, MapPin } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';
import type { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

const NEWSLETTER_KEY = 'terroir_braise_newsletter';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    setError(null);
    setFeedback(null);

    if (!EMAIL_REGEX.test(trimmed)) {
      setError('Veuillez saisir une adresse e-mail valide.');
      return;
    }

    try {
      const existing = JSON.parse(localStorage.getItem(NEWSLETTER_KEY) || '[]') as string[];
      if (!existing.includes(trimmed)) {
        localStorage.setItem(NEWSLETTER_KEY, JSON.stringify([...existing, trimmed]));
      }
    } catch {
      // Ignore storage errors
    }

    setFeedback(`Merci ! Votre inscription pour ${trimmed} est confirmée.`);
    setEmail('');
  };

  const handleSocialClick = (label: string) => {
    setSocialNotice(label);
    window.setTimeout(() => {
      setSocialNotice((prev) => (prev === label ? null : prev));
    }, 3500);
  };

  return (
    <footer id="contact" className="bg-surface border-t border-border-subtle py-section-lg">
      <div className="max-w-[1280px] mx-auto px-page-margin flex flex-col gap-section-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
          {/* Brand & Address */}
          <div className="md:col-span-4 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-sm text-on-surface">
              {RESTAURANT_INFO.name}
            </h2>
            <address className="not-italic font-body text-body-sm text-on-surface-variant flex flex-col gap-gutter-xs">
              <span>{RESTAURANT_INFO.addressLine1}</span>
              <span>{RESTAURANT_INFO.addressLine2}</span>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="hover:text-terracotta transition-colors duration-300 mt-gutter-xs w-fit tabular-nums"
              >
                {RESTAURANT_INFO.phoneDisplay}
              </a>
              <a
                href={`mailto:${RESTAURANT_INFO.email}`}
                className="hover:text-terracotta transition-colors duration-300 w-fit"
              >
                {RESTAURANT_INFO.email}
              </a>
            </address>
          </div>

          {/* Opening Hours */}
          <div className="md:col-span-3 flex flex-col gap-gutter-md">
            <h3 className="font-label text-label-lg text-on-surface">
              Horaires d&apos;ouverture
            </h3>
            <dl className="font-body text-body-sm text-on-surface-variant flex flex-col gap-gutter-xs">
              <div className="flex flex-col">
                <dt className="text-on-surface font-medium">{RESTAURANT_INFO.hoursWeek}</dt>
                <dd className="tabular-nums">{RESTAURANT_INFO.hoursWeekDetail}</dd>
              </div>
              <div className="flex flex-col mt-gutter-xs">
                <dt className="text-on-surface font-medium">{RESTAURANT_INFO.hoursSunday}</dt>
                <dd className="tabular-nums">{RESTAURANT_INFO.hoursSundayDetail}</dd>
              </div>
              <div className="flex flex-col mt-gutter-xs">
                <dt className="text-on-surface-variant">{RESTAURANT_INFO.hoursClosed}</dt>
              </div>
            </dl>
          </div>

          {/* Newsletter Signup */}
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <h3 className="font-label text-label-lg text-on-surface">Lettre de la maison</h3>
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-sm">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-variant">
                  Adresse e-mail
                </span>
                <div className="flex flex-col sm:flex-row gap-gutter-sm">
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="vous@exemple.fr"
                    aria-describedby="newsletter-hint"
                    className="flex-1 bg-card border border-border-subtle focus:border-terracotta focus:ring-1 focus:ring-terracotta focus:outline-none rounded-sm px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant/70 transition-colors duration-300"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center bg-terracotta hover:bg-terracotta-dark text-on-primary font-label text-label-lg px-gutter-lg py-gutter-sm rounded-sm transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-dark shrink-0 whitespace-nowrap"
                  >
                    S&apos;inscrire
                  </button>
                </div>
                <span id="newsletter-hint" className="font-body text-body-sm text-on-surface-variant">
                  Nouveaux menus de saison et dîners autour du feu.
                </span>
              </label>

              {error && (
                <p role="alert" className="font-body text-body-sm text-error">
                  {error}
                </p>
              )}

              {feedback && (
                <p
                  role="status"
                  className="inline-flex items-center gap-gutter-xs font-body text-body-sm text-dark-olive font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Social Icons */}
        <div className="pt-gutter-lg border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <p className="font-body text-body-sm text-on-surface-variant">
            © 2026 Terroir &amp; Braise. Tous droits réservés.
          </p>

          <div className="flex items-center gap-gutter-md">
            {socialNotice && (
              <span role="status" className="font-body text-body-sm text-secondary">
                {socialNotice}
              </span>
            )}
            <button
              type="button"
              aria-label="Instagram"
              onClick={() => handleSocialClick('@terroiretbraise sur Instagram')}
              className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-border-subtle text-on-surface hover:border-terracotta hover:text-terracotta transition-all duration-300"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Facebook"
              onClick={() => handleSocialClick('Terroir & Braise sur Facebook')}
              className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-border-subtle text-on-surface hover:border-terracotta hover:text-terracotta transition-all duration-300"
            >
              <Facebook className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Plan d'accès"
              onClick={() => onNavigate('reserver')}
              className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-border-subtle text-on-surface hover:border-terracotta hover:text-terracotta transition-all duration-300"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
