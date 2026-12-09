import { useMemo, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';
import { Search, Phone, Clock } from 'lucide-react';
import {
  CARDIOLOGY_SCHEDULE,
  HDBA_IMAGES,
  HDBA_INSTITUTION,
  MEDICAL_SERVICES,
  MEDICINE_CONTACTS,
  ServiceCategory,
  getServiceImage,
} from '../data/hdbaData';
import { EcgDivider } from '../components/EcgDivider';
import { SafeImage } from '../components/SafeImage';
import { OfficialScansGallery } from '../components/OfficialScansGallery';
import { TiltCard } from '../components/TiltCard';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ServicesPage() {
  const { t, i18n } = useTranslation();
  const isFr = i18n.language !== 'en';
  const [category, setCategory] = useState<'all' | ServiceCategory>('all');
  const [query, setQuery] = useState('');
  const pageRef = useRef<HTMLDivElement>(null);

  const todayWeekday = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('fr-CM', {
        timeZone: 'Africa/Douala',
        weekday: 'long',
      })
        .format(new Date())
        .toLowerCase();
    } catch {
      return '';
    }
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const groups = pageRef.current?.querySelectorAll('[data-reveal-group]') ?? [];
      groups.forEach((group) => {
        const items = group.querySelectorAll('[data-reveal-item]');
        if (!items.length) return;
        gsap.from(items, {
          y: 20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: group, start: 'top 86%', once: true },
        });
      });
    },
    { scope: pageRef }
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MEDICAL_SERVICES.filter((srv) => {
      const catMatch = category === 'all' || srv.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      const inName = (isFr ? srv.nameFr : srv.nameEn).toLowerCase().includes(q);
      const inDoc = srv.doctors.some(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          (isFr ? d.days : d.daysEn).some((day) => day.toLowerCase().includes(q))
      );
      return inName || inDoc;
    });
  }, [category, query, isFr]);

  const filterTabs: { id: 'all' | ServiceCategory; label: string }[] = [
    { id: 'all', label: t('services.filterAll') },
    { id: 'urgences', label: t('services.filterUrgences') },
    { id: 'medecine', label: t('services.filterMedecine') },
    { id: 'chirurgie', label: t('services.filterChirurgie') },
    { id: 'mere-enfant', label: t('services.filterMereEnfant') },
    { id: 'plateau', label: t('services.filterPlateau') },
  ];

  const getCategoryLabel = (cat: ServiceCategory) => {
    switch (cat) {
      case 'urgences':
        return isFr ? 'Urgences 24h/24' : '24/7 Emergency';
      case 'medecine':
        return isFr ? 'Médecine spécialisée' : 'Specialized Medicine';
      case 'chirurgie':
        return isFr ? 'Chirurgie' : 'Surgery';
      case 'mere-enfant':
        return isFr ? 'Mère-Enfant' : 'Mother & Child';
      case 'plateau':
        return isFr ? 'Imagerie & Labo' : 'Imaging & Lab';
    }
  };

  return (
    <div ref={pageRef} className="py-8 md:py-14 space-y-12 md:space-y-14">
      <Helmet>
        <title>
          {isFr ? 'Services & Consultations Spécialisées — HDBA Yaoundé' : 'Services & Specialist Schedules — HDBA'}
        </title>
        <meta name="description" content={t('services.subtitle')} />
      </Helmet>

      {/* Header & Search */}
      <section className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3 min-w-0">
            <p className="text-xs md:text-sm font-semibold" style={{ color: 'var(--hdba-primary)' }}>
              {t('services.kicker')}
            </p>
            <h1 className="type-hero font-display font-semibold">
              {isFr ? 'Programme complet des spécialités & médecins' : 'Complete specialist schedule & physicians'}
            </h1>
            <p className="text-sm md:text-base leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
              {isFr ? HDBA_INSTITUTION.consultationHoursRuleFr : HDBA_INSTITUTION.consultationHoursRuleEn}
            </p>
          </div>
          <div className="lg:col-span-5">
            <TiltCard className="aspect-[16/10] rounded-[24px] overflow-hidden hdba-surface">
              <SafeImage
                src={HDBA_IMAGES.cardiologyEcho}
                alt={isFr ? 'Explorations fonctionnelles et hospitalisations HDBA' : 'HDBA functional explorations and unit'}
                className="w-full h-full object-cover"
              />
            </TiltCard>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
          <div className="relative flex-1 max-w-xl min-w-0">
            <Search
              className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--hdba-muted)' }}
            />
            <label htmlFor="service-search" className="sr-only">
              {t('services.searchPlaceholder')}
            </label>
            <input
              id="service-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('services.searchPlaceholder')}
              className="w-full pl-11 pr-4 py-3 rounded-[16px] hdba-surface text-sm focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {filterTabs.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className="relative px-4 py-2.5 min-h-[40px] rounded-[14px] text-xs md:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  style={{
                    color: active ? '#FFFFFF' : 'var(--hdba-ink)',
                    border: active ? '1px solid transparent' : '1px solid var(--hdba-border)',
                    backgroundColor: active ? 'transparent' : 'var(--hdba-surface)',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="servicesPageTabIndicator"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-[14px]"
                      style={{ backgroundColor: 'var(--hdba-primary)' }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Cards */}
      <section className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8">
        {filtered.length === 0 ? (
          <div className="p-8 rounded-[24px] hdba-surface text-center space-y-2">
            <p className="font-display text-lg font-semibold">
              {isFr ? 'Aucun résultat trouvé' : 'No matching specialty found'}
            </p>
            <p className="text-sm" style={{ color: 'var(--hdba-muted)' }}>
              {isFr
                ? 'Essayez un autre mot-clé (ex. Pédiatrie, Cardiologie, Lundi) ou réinitialisez le filtre.'
                : 'Try another keyword (e.g. Pediatrics, Cardiology, Monday) or reset the filter.'}
            </p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((srv) => (
              <motion.article
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.22 }}
                key={srv.id}
                className="rounded-[24px] hdba-surface overflow-hidden flex flex-col justify-between min-w-0 group"
              >
                <div className="relative h-40 w-full overflow-hidden">
                  <SafeImage
                    src={getServiceImage(srv.id, srv.category)}
                    alt={isFr ? srv.nameFr : srv.nameEn}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" aria-hidden="true" />
                  <span
                    className="absolute bottom-3 left-4 px-2.5 py-1 rounded-full text-[11px] font-semibold text-white backdrop-blur-sm"
                    style={{
                      backgroundColor: srv.category === 'urgences' ? 'rgba(215, 38, 61, 0.85)' : 'rgba(14, 107, 92, 0.85)',
                    }}
                  >
                    {getCategoryLabel(srv.category)}
                  </span>
                </div>

                <div className="p-5 sm:p-6 md:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
                      <span className="flex items-center gap-1" style={{ color: 'var(--hdba-muted)' }}>
                        <Clock className="w-3.5 h-3.5" />
                        {srv.category === 'urgences'
                          ? isFr
                            ? '24h/24 · 7j/7'
                            : '24/7'
                          : isFr
                          ? '7h30 – 15h30'
                          : '7:30 AM – 3:30 PM'}
                      </span>
                    </div>
                    <h2 className="font-display text-lg sm:text-xl font-semibold">
                      {isFr ? srv.nameFr : srv.nameEn}
                    </h2>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
                      {isFr ? srv.summaryFr : srv.summaryEn}
                    </p>
                  </div>

                  <div className="pt-4 border-t space-y-2.5" style={{ borderColor: 'var(--hdba-border)' }}>
                    {srv.doctors.map((doc) => (
                      <div
                        key={doc.name}
                        className="flex flex-wrap items-baseline justify-between gap-2 text-sm py-1"
                      >
                        <div className="min-w-0">
                          <span className="font-semibold">{doc.name}</span>
                          {(isFr ? doc.note : doc.noteEn) && (
                            <span className="block text-xs" style={{ color: 'var(--hdba-muted)' }}>
                              {isFr ? doc.note : doc.noteEn}
                            </span>
                          )}
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-medium tabular-nums block" style={{ color: 'var(--hdba-primary)' }}>
                            {(isFr ? doc.days : doc.daysEn).join(' · ')}
                          </span>
                          {doc.phone && (
                            <a
                              href={`tel:+237${doc.phone.replace(/\s+/g, '')}`}
                              className="text-xs tabular-nums hover:underline"
                              style={{ color: 'var(--hdba-muted)' }}
                            >
                              {doc.phone}
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        )}
      </section>

      <div className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8">
        <EcgDivider />
      </div>

      {/* Dedicated Cardiology Weekly Matrix — Responsive mobile cards + desktop table */}
      <section className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 space-y-5">
        <div className="space-y-1">
          <h2 className="type-h2 font-display font-semibold">{t('services.cardioTitle')}</h2>
          <p className="text-sm" style={{ color: 'var(--hdba-muted)' }}>
            {isFr
              ? 'Organisation hebdomadaire des consultations ECG / MAPA / Holter-ECG et des échographies cardiaques.'
              : 'Weekly organization of ECG / ABPM / Holter-ECG consultations and cardiac ultrasounds.'}
          </p>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="sm:hidden space-y-3">
          {CARDIOLOGY_SCHEDULE.map((row) => (
            <div key={row.dayFr} className="p-4 rounded-[20px] hdba-surface space-y-2 text-sm">
              <p className="font-display font-semibold text-base" style={{ color: 'var(--hdba-primary)' }}>
                {isFr ? row.dayFr : row.dayEn}
              </p>
              <div>
                <p className="text-xs" style={{ color: 'var(--hdba-muted)' }}>{t('services.cardioConsult')}</p>
                <p className="font-medium">{row.consultationDoctors.join(' · ')}</p>
              </div>
              <div>
                <p className="text-xs" style={{ color: 'var(--hdba-muted)' }}>{t('services.cardioEcho')}</p>
                <p className="font-semibold" style={{ color: 'var(--hdba-primary)' }}>{row.echoDoctor}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet & Desktop Table */}
        <div className="hidden sm:block rounded-[24px] hdba-surface overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--hdba-border)' }}>
                <th className="py-4 px-5 font-semibold">{isFr ? 'Jour' : 'Day'}</th>
                <th className="py-4 px-5 font-semibold">{t('services.cardioConsult')}</th>
                <th className="py-4 px-5 font-semibold">{t('services.cardioEcho')}</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--hdba-border)' }}>
              {CARDIOLOGY_SCHEDULE.map((row) => {
                const isToday = row.dayFr.toLowerCase() === todayWeekday;
                return (
                  <tr
                    key={row.dayFr}
                    style={{
                      borderColor: 'var(--hdba-border)',
                      backgroundColor: isToday ? 'rgba(14, 107, 92, 0.08)' : undefined,
                    }}
                  >
                    <td className="py-3.5 px-5 font-semibold whitespace-nowrap">
                      <span>{isFr ? row.dayFr : row.dayEn}</span>
                      {isToday && (
                        <span
                          className="ml-2 inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold text-white"
                          style={{ backgroundColor: 'var(--hdba-primary)' }}
                        >
                          {isFr ? 'Aujourd’hui' : 'Today'}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-5">{row.consultationDoctors.join(' · ')}</td>
                    <td className="py-3.5 px-5 font-medium" style={{ color: 'var(--hdba-primary)' }}>
                      {row.echoDoctor}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Medicine Sector Physician Directory */}
      <section className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 space-y-5">
        <div className="space-y-1">
          <h2 className="type-h2 font-display font-semibold">
            {isFr ? 'Contacts des médecins du secteur Médecine' : 'Medicine Sector Physician Directory'}
          </h2>
          <p className="text-sm" style={{ color: 'var(--hdba-muted)' }}>
            {isFr
              ? 'Coordination : Dr NGO TJEN Irène, Chef de service de Médecine.'
              : 'Coordination: Dr NGO TJEN Irène, Head of Medicine.'}
          </p>
        </div>

        <div data-reveal-group className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {MEDICINE_CONTACTS.map((doc) => (
            <motion.div
              key={doc.name}
              data-reveal-item
              whileHover={{ y: -3 }}
              className="p-4 rounded-[18px] hdba-surface flex flex-col justify-between gap-2 min-w-0"
            >
              <div>
                <p className="font-semibold text-sm">{doc.name}</p>
                <p className="text-xs" style={{ color: 'var(--hdba-muted)' }}>
                  {isFr ? doc.roleFr : doc.roleEn}
                </p>
              </div>
              <a
                href={`tel:+237${doc.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold tabular-nums hover:underline"
                style={{ color: 'var(--hdba-primary)' }}
              >
                <Phone className="w-3.5 h-3.5" />
                {doc.phone}
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      <OfficialScansGallery />
    </div>
  );
}
