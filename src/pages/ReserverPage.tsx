import { useEffect, useState, type FormEvent } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Hash,
  Home,
  Pencil,
  Phone,
  Users,
  Wine,
} from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { IMAGES, RESTAURANT_INFO } from '../data/menuData';
import type { PageRoute, ReservationRecord } from '../types';

interface ReserverPageProps {
  prefillNote?: string;
  onNavigate: (page: PageRoute) => void;
}

const PARTY_SIZES = ['1', '2', '3', '4', '5', '6', '7', '8+'] as const;
const DINNER_SLOTS = ['19:00', '19:30', '20:00', '20:30', '21:00'] as const;
const SUNDAY_LUNCH_SLOTS = ['12:00', '12:30', '13:00', '13:30', '14:00'] as const;
const LATEST_RESERVATION_KEY = 'terroir_braise_latest_reservation';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getNextOpenDateIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  while (d.getDay() === 1 || d.getDay() === 2) {
    d.setDate(d.getDate() + 1);
  }
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getDayOfWeek(dateStr: string): number | null {
  if (!dateStr) return null;
  const parsed = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.getDay();
}

function formatFrenchDate(dateStr: string): string {
  const parsed = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function generateReference(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `TB-${num}`;
}

function loadSavedReservation(): ReservationRecord | null {
  try {
    const raw = localStorage.getItem(LATEST_RESERVATION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ReservationRecord;
    if (parsed && parsed.reference && parsed.name && parsed.date) {
      return parsed;
    }
  } catch {
    // Ignore storage errors
  }
  return null;
}

export function ReserverPage({ prefillNote = '', onNavigate }: ReserverPageProps) {
  const todayIso = getTodayIso();
  const initialSaved = loadSavedReservation();

  const [confirmedReservation, setConfirmedReservation] = useState<ReservationRecord | null>(
    () => (prefillNote ? null : initialSaved),
  );
  const [selectedParty, setSelectedParty] = useState<string>(initialSaved?.party ?? '2');
  const [date, setDate] = useState<string>(() => {
    if (initialSaved?.date && initialSaved.date >= todayIso) {
      return initialSaved.date;
    }
    return getNextOpenDateIso();
  });
  const [selectedTime, setSelectedTime] = useState<string>('19:30');
  const [guestName, setGuestName] = useState<string>(initialSaved?.name ?? '');
  const [guestEmail, setGuestEmail] = useState<string>(initialSaved?.email ?? '');
  const [guestPhone, setGuestPhone] = useState<string>(initialSaved?.phone ?? '');
  const [guestNotes, setGuestNotes] = useState<string>(prefillNote || initialSaved?.notes || '');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (prefillNote) {
      setConfirmedReservation(null);
      setGuestNotes(prefillNote);
    }
  }, [prefillNote]);

  const dayOfWeek = getDayOfWeek(date);
  const isClosedDay = dayOfWeek === 1 || dayOfWeek === 2;
  const isPastDate = date !== '' && date < todayIso;
  const isSunday = dayOfWeek === 0;
  const availableSlots: readonly string[] = isSunday ? SUNDAY_LUNCH_SLOTS : DINNER_SLOTS;
  const fullSlot = isSunday ? '13:00' : '20:00';

  useEffect(() => {
    if (!availableSlots.includes(selectedTime) || selectedTime === fullSlot) {
      setSelectedTime(isSunday ? '12:30' : '19:30');
    }
  }, [availableSlots, fullSlot, isSunday, selectedTime]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!date || isPastDate) {
      setErrorMsg('Veuillez choisir une date à venir.');
      return;
    }

    if (isClosedDay) {
      setErrorMsg(
        'Le restaurant est fermé le lundi et le mardi. Veuillez choisir une date du mercredi au dimanche.',
      );
      return;
    }

    if (selectedTime === fullSlot) {
      setErrorMsg('Ce créneau est complet. Veuillez en sélectionner un autre.');
      return;
    }

    if (!guestName.trim()) {
      setErrorMsg('Veuillez indiquer votre nom complet.');
      return;
    }

    if (!EMAIL_REGEX.test(guestEmail.trim())) {
      setErrorMsg('Veuillez saisir une adresse e-mail valide.');
      return;
    }

    if (guestPhone.trim().length < 8) {
      setErrorMsg('Veuillez indiquer un numéro de téléphone valide.');
      return;
    }

    const record: ReservationRecord = {
      reference: generateReference(),
      party: selectedParty,
      date,
      time: selectedTime,
      name: guestName.trim(),
      email: guestEmail.trim(),
      phone: guestPhone.trim(),
      notes: guestNotes.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(LATEST_RESERVATION_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage errors
    }

    setConfirmedReservation(record);
  };

  const handleEdit = () => {
    if (confirmedReservation) {
      setSelectedParty(confirmedReservation.party);
      setDate(confirmedReservation.date);
      setSelectedTime(confirmedReservation.time);
      setGuestName(confirmedReservation.name);
      setGuestEmail(confirmedReservation.email);
      setGuestPhone(confirmedReservation.phone);
      setGuestNotes(confirmedReservation.notes);
    }
    setConfirmedReservation(null);
  };

  return (
    <main className="flex-1 py-section-sm md:py-section-lg bg-surface">
      <div className="max-w-[1280px] mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-section-sm items-start">
        {/* Left Column: Atmospheric Photo & Practical Info */}
        <aside className="lg:col-span-5 flex flex-col gap-gutter-xl">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-md bg-surface-container border border-border-subtle">
            <ImageWithFallback
              src={IMAGES.diningRoomCandlelight}
              alt="Salle du restaurant Terroir & Braise éclairée à la bougie"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-terracotta">
                18 Rue des Forges · Lyon
              </span>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Réserver votre table
              </h1>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Installez-vous face à l&apos;âtre pour le déjeuner ou le dîner. Les réservations
                ouvrent trente jours à l&apos;avance.
              </p>
            </div>

            <div className="pt-gutter-lg border-t border-border-subtle flex flex-col gap-gutter-md">
              <div className="flex items-start gap-gutter-md">
                <Clock className="w-5 h-5 text-terracotta mt-0.5 shrink-0" aria-hidden="true" />
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-label text-label-lg text-on-surface">
                    Horaires d&apos;ouverture
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    Mercredi – Samedi : 12h00 – 14h30 · 19h00 – 22h30
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    Dimanche : 12h00 – 15h30 · Fermé lundi et mardi
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <Phone className="w-5 h-5 text-terracotta mt-0.5 shrink-0" aria-hidden="true" />
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-label text-label-lg text-on-surface">Téléphone</h2>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="font-body text-mono-md text-on-surface hover:text-terracotta transition-colors duration-300 tabular-nums"
                  >
                    {RESTAURANT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="bg-surface-container-low border border-border-subtle rounded-sm p-gutter-md flex items-start gap-gutter-md">
                <Wine className="w-5 h-5 text-dark-olive mt-0.5 shrink-0" aria-hidden="true" />
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-label text-label-lg text-on-surface">
                    Salon privé &amp; grandes tables
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    Pour les groupes de plus de 8 convives ou la privatisation de notre salon
                    attenant au foyer, merci de nous joindre par téléphone.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Column: Interactive White Booking Card / Saved Confirmation */}
        <section aria-label="Formulaire de réservation" className="lg:col-span-7">
          {confirmedReservation ? (
            <div className="bg-card border border-border-subtle rounded-md p-gutter-xl md:p-section-sm flex flex-col gap-gutter-lg animate-page-enter">
              <div className="flex items-start gap-gutter-md">
                <div className="w-12 h-12 rounded-full bg-olive-soft flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-dark-olive" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-dark-olive">
                    Réservation confirmée
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Votre table est retenue, {confirmedReservation.name}
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Un récapitulatif vient d&apos;être envoyé à{' '}
                    <span className="font-medium text-on-surface">
                      {confirmedReservation.email}
                    </span>
                    .
                  </p>
                </div>
              </div>

              <dl className="border-y border-border-subtle py-gutter-lg grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                <div className="flex items-start gap-gutter-sm">
                  <Hash className="w-4 h-4 text-terracotta mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="font-label text-label-sm text-on-surface-variant">
                      Numéro de dossier
                    </dt>
                    <dd className="font-body text-mono-md text-on-surface tabular-nums">
                      {confirmedReservation.reference}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-sm">
                  <Users className="w-4 h-4 text-terracotta mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="font-label text-label-sm text-on-surface-variant">Convives</dt>
                    <dd className="font-body text-mono-md text-on-surface tabular-nums">
                      {confirmedReservation.party}{' '}
                      {confirmedReservation.party === '1' ? 'personne' : 'personnes'}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-sm">
                  <Calendar className="w-4 h-4 text-terracotta mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="font-label text-label-sm text-on-surface-variant">Date</dt>
                    <dd className="font-body text-body-md font-medium text-on-surface capitalize">
                      {formatFrenchDate(confirmedReservation.date)}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-sm">
                  <Clock className="w-4 h-4 text-terracotta mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="font-label text-label-sm text-on-surface-variant">Horaire</dt>
                    <dd className="font-body text-mono-md text-on-surface tabular-nums">
                      {confirmedReservation.time}
                    </dd>
                  </div>
                </div>

                {confirmedReservation.notes && (
                  <div className="sm:col-span-2 pt-gutter-xs">
                    <dt className="font-label text-label-sm text-on-surface-variant">
                      Demandes particulières
                    </dt>
                    <dd className="font-body text-body-sm text-on-surface mt-0.5">
                      {confirmedReservation.notes}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="flex flex-col sm:flex-row gap-gutter-sm">
                <button
                  type="button"
                  onClick={handleEdit}
                  className="flex-1 inline-flex items-center justify-center gap-gutter-xs border border-border-subtle hover:border-terracotta text-on-surface font-label text-label-lg px-gutter-lg py-gutter-md rounded-sm transition-all duration-300"
                >
                  <Pencil className="w-4 h-4" aria-hidden="true" />
                  <span>Modifier la réservation</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="flex-1 inline-flex items-center justify-center gap-gutter-xs bg-terracotta hover:bg-terracotta-dark text-on-primary font-label text-label-lg px-gutter-lg py-gutter-md rounded-sm transition-all duration-300"
                >
                  <Home className="w-4 h-4" aria-hidden="true" />
                  <span>Retour à l&apos;accueil</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-card border border-border-subtle rounded-md p-gutter-xl md:p-section-sm">
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-xl">
                {/* Step 1: Party Size Selector */}
                <fieldset className="flex flex-col gap-gutter-sm">
                  <legend className="font-label text-label-lg text-on-surface mb-gutter-xs">
                    1. Nombre de convives
                  </legend>
                  <div
                    className="flex flex-wrap items-center gap-gutter-sm"
                    role="radiogroup"
                    aria-label="Nombre de convives"
                  >
                    {PARTY_SIZES.map((size) => {
                      const active = selectedParty === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedParty(size)}
                          className={`h-10 ${
                            size === '8+' ? 'min-w-[52px]' : 'min-w-[44px]'
                          } px-gutter-md rounded-full border font-label text-label-lg tabular-nums transition-all duration-300 ${
                            active
                              ? 'border-terracotta bg-terracotta text-on-primary'
                              : 'border-border-subtle bg-surface text-on-surface hover:border-terracotta'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                  {selectedParty === '8+' && (
                    <p className="font-body text-body-sm text-terracotta">
                      Pour plus de 8 convives, vous pouvez aussi nous appeler directement au{' '}
                      <a href={RESTAURANT_INFO.phoneHref} className="underline tabular-nums">
                        {RESTAURANT_INFO.phoneDisplay}
                      </a>
                      .
                    </p>
                  )}
                </fieldset>

                {/* Step 2: Date Picker & Time Slots */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg pt-gutter-md border-t border-border-subtle">
                  {/* Date Picker */}
                  <div className="md:col-span-5">
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-lg text-on-surface">2. Date</span>
                      <input
                        id="booking-date"
                        type="date"
                        min={todayIso}
                        value={date}
                        onChange={(e) => {
                          setDate(e.target.value);
                          setErrorMsg(null);
                        }}
                        required
                        className="w-full bg-surface border border-border-subtle focus:border-terracotta focus:ring-1 focus:ring-terracotta focus:outline-none rounded-sm px-gutter-md py-gutter-sm font-body text-body-md text-on-surface tabular-nums transition-colors duration-300"
                      />
                    </label>
                    {isPastDate && (
                      <p className="font-body text-body-sm text-error mt-gutter-xs">
                        Veuillez choisir une date future.
                      </p>
                    )}
                    {isClosedDay && (
                      <p className="font-body text-body-sm text-error mt-gutter-xs">
                        Fermé lundi et mardi.
                      </p>
                    )}
                  </div>

                  {/* Time Slot Buttons with one simulated full slot */}
                  <fieldset className="md:col-span-7 flex flex-col gap-gutter-xs">
                    <legend className="font-label text-label-lg text-on-surface mb-gutter-xs">
                      3. Créneau horaire {isSunday ? '(Déjeuner)' : ''}
                    </legend>
                    <div
                      className="flex flex-wrap items-center gap-gutter-sm"
                      role="radiogroup"
                      aria-label="Créneau horaire"
                    >
                      {availableSlots.map((slot) => {
                        const isFull = slot === fullSlot;
                        const active = !isFull && selectedTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            aria-pressed={active}
                            disabled={isClosedDay || isFull}
                            onClick={() => setSelectedTime(slot)}
                            className={`px-gutter-md py-gutter-sm rounded-sm border font-label text-label-lg tabular-nums transition-all duration-300 flex items-center gap-1.5 ${
                              isFull
                                ? 'border-border-subtle bg-surface-container-low text-on-surface-variant/60 line-through cursor-not-allowed'
                                : active
                                  ? 'border-terracotta bg-terracotta text-on-primary'
                                  : 'border-border-subtle bg-surface text-on-surface hover:border-terracotta disabled:opacity-45 disabled:cursor-not-allowed'
                            }`}
                            title={isFull ? 'Créneau complet' : `Choisir ${slot}`}
                          >
                            <span>{slot}</span>
                            {isFull && (
                              <span className="no-underline inline-block text-[11px] font-normal text-on-surface-variant">
                                Complet
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                </div>

                {/* Step 3: Guest Details & Special Requests */}
                <div className="flex flex-col gap-gutter-lg pt-gutter-md border-t border-border-subtle">
                  <span className="font-label text-label-lg text-on-surface">
                    4. Vos coordonnées
                  </span>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                    <label className="flex flex-col gap-gutter-xs md:col-span-2">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        Nom complet *
                      </span>
                      <input
                        id="guest-name"
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Camille Laurent"
                        className="w-full bg-surface border border-border-subtle focus:border-terracotta focus:ring-1 focus:ring-terracotta focus:outline-none rounded-sm px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 transition-colors duration-300"
                      />
                    </label>

                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        Adresse e-mail *
                      </span>
                      <input
                        id="guest-email"
                        type="email"
                        required
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder="camille@exemple.fr"
                        className="w-full bg-surface border border-border-subtle focus:border-terracotta focus:ring-1 focus:ring-terracotta focus:outline-none rounded-sm px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 transition-colors duration-300"
                      />
                    </label>

                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        Téléphone *
                      </span>
                      <input
                        id="guest-phone"
                        type="tel"
                        required
                        inputMode="tel"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder="+33 6 12 34 56 78"
                        className="w-full bg-surface border border-border-subtle focus:border-terracotta focus:ring-1 focus:ring-terracotta focus:outline-none rounded-sm px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 transition-colors duration-300"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-on-surface-variant">
                      Demandes particulières (allergies, occasion)
                    </span>
                    <textarea
                      id="guest-notes"
                      rows={3}
                      value={guestNotes}
                      onChange={(e) => setGuestNotes(e.target.value)}
                      placeholder="Allergie aux fruits à coque, anniversaire, table près de l'âtre…"
                      className="w-full bg-surface border border-border-subtle focus:border-terracotta focus:ring-1 focus:ring-terracotta focus:outline-none rounded-sm px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 transition-colors duration-300"
                    />
                  </label>
                </div>

                {/* Error & Submit Button */}
                <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
                  {errorMsg && (
                    <p
                      role="alert"
                      className="font-body text-body-sm text-error bg-terracotta-soft border border-error/25 rounded-sm px-gutter-md py-gutter-sm"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center bg-terracotta hover:bg-terracotta-dark text-on-primary font-label text-label-lg px-gutter-xl py-gutter-md rounded-sm transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-dark"
                  >
                    Confirmer la réservation
                  </button>
                </div>
              </form>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
