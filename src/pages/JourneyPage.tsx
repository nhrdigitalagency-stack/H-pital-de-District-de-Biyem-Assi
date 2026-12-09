import { useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, X, ZoomIn } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  HDBA_IMAGES,
  HDBA_INSTITUTION,
  PATIENT_JOURNEY_STEPS,
  PUBLIC_HEALTH_PROGRAMS,
} from '../data/hdbaData';
import { MedicalMicroAnim } from '../components/MedicalMicroAnim';
import { SafeImage } from '../components/SafeImage';
import { TiltCard } from '../components/TiltCard';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function JourneyPage() {
  const { t, i18n } = useTranslation();
  const isFr = i18n.language !== 'en';
  const [openFaq, setOpenFaq] = useState<string>('horaires');
  const [planZoomOpen, setPlanZoomOpen] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const groups = pageRef.current?.querySelectorAll('[data-reveal-group]') ?? [];
      groups.forEach((group) => {
        const items = group.querySelectorAll('[data-reveal-item]');
        if (!items.length) return;
        gsap.from(items, {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: group, start: 'top 86%', once: true },
        });
      });
    },
    { scope: pageRef }
  );

  const faqs = [
    {
      id: 'horaires',
      qFr: 'Quels sont les horaires des consultations spécialisées ?',
      qEn: 'What are the specialist consultation hours?',
      aFr: HDBA_INSTITUTION.consultationHoursRuleFr,
      aEn: HDBA_INSTITUTION.consultationHoursRuleEn,
    },
    {
      id: 'urgences-accueil',
      qFr: 'Comment se déroule la prise en charge en urgence ?',
      qEn: 'How are emergency arrivals handled?',
      aFr: 'Le service des urgences est ouvert 24h/24 et 7j/7. En cas de détresse vitale, la stabilisation et les premiers soins médicaux priment immédiatement sur les formalités administratives.',
      aEn: 'The Emergency Department operates 24/7. In life-threatening situations, medical stabilization takes immediate priority over administrative formalities.',
    },
    {
      id: 'hospitalisation',
      qFr: 'Comment s’organisent les rondes en hospitalisation ?',
      qEn: 'How are inpatient ward rounds organized?',
      aFr: 'Les médecins généralistes affectés à la ronde préparent les dossiers dès 08h00 avec le concours des étudiants en médecine, sous la supervision du médecin spécialiste de garde.',
      aEn: 'Assigned general practitioners prepare ward round files from 8:00 AM with medical students, under the supervision of the on-call specialist.',
    },
    {
      id: 'tarifs',
      qFr: 'Où consulter la grille tarifaire officielle ?',
      qEn: 'Where can I view official public hospital fees?',
      aFr: 'Les tarifs officiels des actes médicaux et examens sont affichés au guichet de la Caisse publique de l’hôpital.',
      aEn: 'Official fees for consultations and diagnostics are posted at the hospital’s public Cashier desk.',
    },
  ];

  return (
    <div ref={pageRef} className="py-8 md:py-14 space-y-12 md:space-y-14">
      <Helmet>
        <title>
          {isFr ? 'Parcours Patient & Infos Pratiques — HDBA Yaoundé' : 'Patient Guide & Practical Info — HDBA'}
        </title>
        <meta name="description" content={t('journey.subtitle')} />
      </Helmet>

      <section className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-4 min-w-0">
          <p className="text-xs md:text-sm font-semibold" style={{ color: 'var(--hdba-primary)' }}>
            {t('journey.kicker')}
          </p>
          <h1 className="type-hero font-display font-semibold">{t('journey.title')}</h1>
          <p className="text-sm md:text-base leading-relaxed max-w-2xl" style={{ color: 'var(--hdba-muted)' }}>
            {t('journey.subtitle')}
          </p>
        </div>
        <div className="lg:col-span-5">
          <TiltCard className="max-w-sm mx-auto lg:ml-auto rounded-[24px] overflow-hidden hdba-surface group">
            <button
              type="button"
              onClick={() => setPlanZoomOpen(true)}
              className="relative aspect-[3/4] w-full block cursor-pointer text-left"
              aria-label={isFr ? 'Agrandir le plan de l’hôpital' : 'Enlarge hospital campus map'}
            >
              <SafeImage
                src={HDBA_IMAGES.campusPlan}
                alt={isFr ? 'Plan officiel de l’Hôpital de District de Biyem-Assi' : 'Official Biyem-Assi District Hospital campus map'}
                loading="eager"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" aria-hidden="true" />
              <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2 text-white">
                <span className="text-xs font-semibold">
                  {isFr ? 'Plan d’orientation HDBA' : 'HDBA Campus Plan'}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 text-[#0F1F1C] text-[11px] font-semibold">
                  <ZoomIn className="w-3 h-3 text-[#0E6B5C]" />
                  {isFr ? 'Agrandir' : 'Zoom'}
                </span>
              </div>
            </button>
          </TiltCard>
        </div>
      </section>

      <AnimatePresence>
        {planZoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
            onClick={() => setPlanZoomOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl rounded-[28px] hdba-surface p-4 sm:p-6 flex flex-col gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-lg font-semibold">
                  {isFr ? 'Plan de l’Hôpital de District de Biyem-Assi' : 'Biyem-Assi District Hospital Plan'}
                </h2>
                <button
                  type="button"
                  onClick={() => setPlanZoomOpen(false)}
                  aria-label={isFr ? 'Fermer' : 'Close'}
                  className="p-2 rounded-[12px] hdba-surface-alt cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="aspect-[3/4] max-h-[75vh] w-full rounded-[20px] overflow-hidden bg-black/10">
                <img
                  src={HDBA_IMAGES.campusPlan}
                  alt={isFr ? 'Plan officiel de l’Hôpital de District de Biyem-Assi' : 'Official Biyem-Assi District Hospital campus map'}
                  className="w-full h-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Detailed 5 Steps */}
      <section data-reveal-group className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 space-y-5">
        {PATIENT_JOURNEY_STEPS.map((step) => (
          <motion.article
            key={step.id}
            data-reveal-item
            whileHover={{ y: -3 }}
            className="p-5 sm:p-6 md:p-7 rounded-[24px] hdba-surface grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 items-center group"
          >
            <div className="md:col-span-3 aspect-[16/10] rounded-[18px] overflow-hidden">
              <SafeImage
                src={step.image}
                alt={isFr ? step.titleFr : step.titleEn}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="md:col-span-3 flex items-center gap-3.5 min-w-0">
              <span className="font-display text-2xl sm:text-3xl font-semibold tabular-nums shrink-0" style={{ color: 'var(--hdba-primary)' }}>
                {step.number}
              </span>
              <MedicalMicroAnim type={step.animationType} />
              <div className="min-w-0">
                <p className="text-xs" style={{ color: 'var(--hdba-muted)' }}>
                  {isFr ? step.subtitleFr : step.subtitleEn}
                </p>
                <h2 className="font-display text-lg sm:text-xl font-semibold">
                  {isFr ? step.titleFr : step.titleEn}
                </h2>
              </div>
            </div>

            <p className="md:col-span-3 text-sm leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
              {isFr ? step.descriptionFr : step.descriptionEn}
            </p>

            <div className="md:col-span-3 p-4 rounded-[18px] hdba-surface-alt text-xs space-y-1.5 min-w-0">
              <p className="font-semibold">{t('journey.docsLabel')}</p>
              <ul className="space-y-1" style={{ color: 'var(--hdba-muted)' }}>
                {(isFr ? step.documentsFr : step.documentsEn).map((doc) => (
                  <li key={doc}>· {doc}</li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </section>

      {/* Maternal & Public Health */}
      <section className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 space-y-6">
        <h2 className="type-h2 font-display font-semibold">{t('publicHealth.title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PUBLIC_HEALTH_PROGRAMS.map((prog) => (
            <div key={prog.id} className="rounded-[24px] hdba-surface overflow-hidden flex flex-col min-w-0 group">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <SafeImage
                  src={prog.image}
                  alt={isFr ? prog.titleFr : prog.titleEn}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 sm:p-6 flex items-start gap-4 min-w-0">
                <MedicalMicroAnim type={prog.animationType} />
                <div className="space-y-1.5 min-w-0">
                  <p className="text-xs font-medium" style={{ color: 'var(--hdba-primary)' }}>
                    {isFr ? prog.scheduleFr : prog.scheduleEn}
                  </p>
                  <h3 className="font-display text-lg font-semibold">
                    {isFr ? prog.titleFr : prog.titleEn}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
                    {isFr ? prog.descriptionFr : prog.descriptionEn}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Motion Accordions */}
      <section className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 space-y-6">
        <h2 className="type-h2 font-display font-semibold">
          {isFr ? 'Questions pratiques fréquentes' : 'Frequently asked practical questions'}
        </h2>
        <div className="space-y-3">
          {faqs.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div key={faq.id} className="rounded-[20px] hdba-surface overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? '' : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left font-semibold text-sm md:text-base cursor-pointer"
                >
                  <span>{isFr ? faq.qFr : faq.qEn}</span>
                  <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 text-sm leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
                        {isFr ? faq.aFr : faq.aEn}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="pt-2">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[44px] rounded-[16px] text-white text-sm font-semibold"
            style={{ backgroundColor: 'var(--hdba-primary)' }}
          >
            {isFr ? 'Planifier votre venue ou nous contacter' : 'Plan your visit or contact us'}
          </Link>
        </div>
      </section>
    </div>
  );
}
