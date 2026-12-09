import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import {
  Phone,
  MessageCircle,
  MapPin,
  ArrowRight,
  Clock,
  Calendar,
  UserRound,
  Sparkles,
  ZoomIn,
  X,
} from 'lucide-react';
import {
  HDBA_IMAGES,
  HDBA_INSTITUTION,
  MEDICAL_SERVICES,
  HISTORY_MILESTONES,
  PATIENT_JOURNEY_STEPS,
  PUBLIC_HEALTH_PROGRAMS,
  FEATURED_TEAM,
  EMERGENCY_DOCTORS,
  NEWS_ITEMS,
  ServiceCategory,
  getServiceImage,
} from '../data/hdbaData';
import { EcgDivider } from '../components/EcgDivider';
import { MedicalMicroAnim } from '../components/MedicalMicroAnim';
import { AppointmentForm } from '../components/AppointmentForm';
import { HospitalMap } from '../components/HospitalMap';
import { SafeImage } from '../components/SafeImage';
import { HeroPulseCanvas } from '../components/HeroPulseCanvas';
import { TiltCard } from '../components/TiltCard';
import { LiveHospitalTicker } from '../components/LiveHospitalTicker';
import { HospitalGallery } from '../components/HospitalGallery';

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, useGSAP);

export function HomePage() {
  const { t, i18n } = useTranslation();
  const isFr = i18n.language !== 'en';
  const [activeCategory, setActiveCategory] = useState<'all' | ServiceCategory>('all');
  const [showEmergencyList, setShowEmergencyList] = useState(false);
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [activeJourneyStep, setActiveJourneyStep] = useState(0);
  const [journeyPlanZoomOpen, setJourneyPlanZoomOpen] = useState(false);

  const pageRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroBgRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroKickerRef = useRef<HTMLParagraphElement>(null);
  const heroSubtitleRef = useRef<HTMLParagraphElement>(null);
  const heroCtasRef = useRef<HTMLDivElement>(null);
  const heroCardRef = useRef<HTMLDivElement>(null);
  const heroEcgRef = useRef<SVGPathElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const historyRailRef = useRef<SVGPathElement>(null);
  const journeyWrapperRef = useRef<HTMLDivElement>(null);
  const journeyTrackRef = useRef<HTMLDivElement>(null);
  const journeyProgressRef = useRef<HTMLDivElement>(null);

  const heroSlideLabelsFr = ['Entrée principale', 'Cour intérieure', 'Secteur Médecine', 'Maternité'];
  const heroSlideLabelsEn = ['Main Gate', 'Courtyard', 'Medicine Wing', 'Maternity'];

  // Auto-cycle real campus photos in Hero with smooth JS crossfade
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % HDBA_IMAGES.heroSlides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      let splitInstance: SplitText | null = null;

      // 1. Hero GSAP Timeline Choreography
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (heroKickerRef.current) {
        heroTl.from(heroKickerRef.current, { y: 14, opacity: 0, duration: 0.45, clearProps: 'transform,opacity' });
      }

      if (heroTitleRef.current) {
        splitInstance = new SplitText(heroTitleRef.current, { type: 'words,lines' });
        heroTl.from(
          splitInstance.words,
          {
            y: 26,
            opacity: 0,
            duration: 0.72,
            stagger: 0.032,
            clearProps: 'transform,opacity',
          },
          '-=0.25'
        );
      }

      if (heroSubtitleRef.current) {
        heroTl.from(heroSubtitleRef.current, { y: 18, opacity: 0, duration: 0.55, clearProps: 'transform,opacity' }, '-=0.4');
      }

      if (heroCtasRef.current) {
        heroTl.from(
          heroCtasRef.current.children,
          { y: 14, opacity: 0, duration: 0.45, stagger: 0.08, clearProps: 'transform,opacity' },
          '-=0.3'
        );
      }

      if (heroCardRef.current) {
        heroTl.from(heroCardRef.current, { y: 24, opacity: 0, scale: 0.97, duration: 0.6, clearProps: 'transform,opacity' }, '-=0.35');
      }

      if (heroEcgRef.current) {
        gsap.fromTo(
          heroEcgRef.current,
          { drawSVG: '0% 25%' },
          { drawSVG: '85% 110%', duration: 2.4, repeat: -1, ease: 'none' }
        );
      }

      // 2. Hero Background Image scroll parallax
      if (heroSectionRef.current && heroBgRef.current) {
        gsap.to(heroBgRef.current, {
          yPercent: 12,
          scale: 1.07,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // 3. Key figures animated counters + pop-in
      if (statsRef.current) {
        const cards = statsRef.current.children;
        gsap.from(cards, {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 88%',
            once: true,
          },
        });

        const counters = statsRef.current.querySelectorAll<HTMLElement>('[data-count]');
        counters.forEach((el) => {
          const target = Number(el.dataset.count || '0');
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.45,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 88%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = String(Math.round(obj.val));
            },
          });
        });

        const bars = statsRef.current.querySelectorAll<HTMLElement>('[data-stat-bar]');
        bars.forEach((bar) => {
          gsap.fromTo(
            bar,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: statsRef.current,
                start: 'top 88%',
                once: true,
              },
            }
          );
        });
      }

      // 4. History connector SVG rail draw
      if (historyRailRef.current) {
        gsap.fromTo(
          historyRailRef.current,
          { drawSVG: '0%' },
          {
            drawSVG: '100%',
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: historyRailRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      // 5. Staggered reveal on section groups
      const revealGroups = pageRef.current?.querySelectorAll('[data-reveal-group]') ?? [];
      revealGroups.forEach((group) => {
        const items = group.querySelectorAll('[data-reveal-item]');
        if (items.length === 0) return;
        gsap.from(items, {
          y: 24,
          opacity: 0,
          duration: 0.62,
          stagger: 0.09,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // 6. Pinned Horizontal Scroll + Live Progress Bar + Active Step for Patient Journey on Desktop
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        if (!journeyWrapperRef.current || !journeyTrackRef.current) return;
        const track = journeyTrackRef.current;
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - journeyWrapperRef.current!.clientWidth + 32);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: journeyWrapperRef.current,
            pin: true,
            scrub: 0.65,
            start: 'top 96px',
            end: () => `+=${Math.max(600, getScrollDistance())}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (journeyProgressRef.current) {
                journeyProgressRef.current.style.transform = `scaleX(${Math.max(0.06, self.progress)})`;
              }
              const idx = Math.min(
                PATIENT_JOURNEY_STEPS.length - 1,
                Math.floor(self.progress * PATIENT_JOURNEY_STEPS.length)
              );
              setActiveJourneyStep(idx);
            },
          },
        });
      });

      return () => {
        splitInstance?.revert();
        mm.revert();
      };
    },
    { scope: pageRef, dependencies: [i18n.language] }
  );

  const filteredBentoServices =
    activeCategory === 'all'
      ? MEDICAL_SERVICES.filter((s) => s.featured)
      : MEDICAL_SERVICES.filter((s) => s.category === activeCategory).slice(0, 6);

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
        return isFr ? 'Plateau technique' : 'Diagnostics & Lab';
    }
  };

  return (
    <div ref={pageRef} className="pb-12">
      <Helmet>
        <title>
          {isFr
            ? 'Hôpital de District de Biyem-Assi (HDBA) — Yaoundé VI | Urgences 24h/24'
            : 'Biyem-Assi District Hospital (HDBA) — Yaoundé VI | 24/7 Emergency'}
        </title>
        <meta name="description" content={t('hero.subtitle')} />
      </Helmet>

      {/* Immediate Above-the-Fold Operational Utility Strip (<10s orientation) */}
      <section aria-label={isFr ? 'Accès rapide urgences' : 'Quick emergency actions'} className="pt-4 md:pt-5">
        <div className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="p-3.5 md:px-5 md:py-3 rounded-[20px] hdba-surface flex flex-col lg:flex-row lg:items-center justify-between gap-3"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs md:text-sm min-w-0">
              <span className="font-semibold" style={{ color: 'var(--hdba-emergency)' }}>
                {t('utility.emergencyStatus')}
              </span>
              <span aria-hidden="true" style={{ color: 'var(--hdba-muted)' }}>·</span>
              <span className="tabular-nums font-medium" style={{ color: 'var(--hdba-muted)' }}>
                {t('utility.emergencyLine')}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={HDBA_INSTITUTION.telFaxHref}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-[12px] text-white text-xs font-semibold whitespace-nowrap shrink-0"
                style={{ backgroundColor: 'var(--hdba-emergency)' }}
              >
                <Phone className="w-3.5 h-3.5" />
                {t('utility.call')}
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={HDBA_INSTITUTION.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-[12px] text-white text-xs font-semibold whitespace-nowrap shrink-0"
                style={{ backgroundColor: 'var(--hdba-primary)' }}
              >
                <MessageCircle className="w-3.5 h-3.5" />
                {t('utility.whatsapp')}
              </motion.a>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-[12px] hdba-surface-alt text-xs font-semibold whitespace-nowrap shrink-0"
                >
                  <MapPin className="w-3.5 h-3.5" style={{ color: 'var(--hdba-primary)' }} />
                  {t('utility.directions')}
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Live Clock + Animated Hospital Ticker */}
      <LiveHospitalTicker />

      {/* SECTION 2: HERO WITH REAL HOSPITAL PHOTO SLIDESHOW + INTERACTIVE CANVAS PARTICLES */}
      <section ref={heroSectionRef} className="pt-4 md:pt-6 pb-10 md:pb-14">
        <div className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8">
          <div className="relative rounded-[24px] md:rounded-[28px] overflow-hidden min-h-[470px] sm:min-h-[520px] lg:min-h-[580px] flex items-end md:items-center">
            <div ref={heroBgRef} className="absolute inset-0 -top-6 -bottom-6">
              <AnimatePresence mode="sync">
                <motion.div
                  key={HDBA_IMAGES.heroSlides[heroSlideIdx]}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.15, ease: 'easeOut' }}
                  className="absolute inset-0"
                >
                  <SafeImage
                    src={HDBA_IMAGES.heroSlides[heroSlideIdx]}
                    alt={
                      isFr
                        ? `Hôpital de District de Biyem-Assi — ${heroSlideLabelsFr[heroSlideIdx]}`
                        : `Biyem-Assi District Hospital — ${heroSlideLabelsEn[heroSlideIdx]}`
                    }
                    loading="eager"
                    className="w-full h-full object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Interactive Canvas Particle & Pulse Overlay */}
            <HeroPulseCanvas />

            {/* Dark Translucent Gradient Overlay */}
            <div className="absolute inset-0 z-[1] bg-black/45" aria-hidden="true" />
            <div
              className="absolute inset-0 z-[1] bg-gradient-to-r from-black/80 via-black/55 to-black/25"
              aria-hidden="true"
            />

            <div className="relative z-10 w-full p-6 sm:p-8 md:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-5 text-white min-w-0">
                <p ref={heroKickerRef} className="text-xs sm:text-sm font-semibold tracking-wide text-[#F4B63F]">
                  {t('hero.kicker')}
                </p>

                <h1 key={i18n.language} ref={heroTitleRef} className="type-hero font-display font-semibold text-white">
                  {t('hero.title')}
                </h1>

                <p ref={heroSubtitleRef} className="text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl text-white/90">
                  {t('hero.subtitle')}
                </p>

                <div ref={heroCtasRef} className="flex flex-wrap items-center gap-3 pt-2">
                  <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    href="#rendez-vous"
                    className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 min-h-[44px] rounded-[16px] text-white text-sm font-semibold shadow-lg"
                    style={{ backgroundColor: 'var(--hdba-primary)' }}
                  >
                    <span>{t('hero.ctaAppointment')}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </motion.a>
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 min-h-[44px] rounded-[16px] bg-white text-[#0F1F1C] text-sm font-semibold hover:bg-white/90 transition-colors"
                    >
                      <MapPin className="w-4 h-4 shrink-0 text-[#0E6B5C]" />
                      <span>{t('hero.ctaFindUs')}</span>
                    </Link>
                  </motion.div>
                </div>

                {/* Interactive Real-Photo Slide Selector */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-white/85">
                    <Clock className="w-4 h-4 shrink-0 text-[#F4B63F]" />
                    <span>{t('hero.hoursNote')}</span>
                  </div>

                  <div className="flex items-center gap-1.5" role="group" aria-label={isFr ? 'Vues du campus' : 'Campus views'}>
                    {HDBA_IMAGES.heroSlides.map((_, idx) => {
                      const active = idx === heroSlideIdx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setHeroSlideIdx(idx)}
                          aria-label={isFr ? heroSlideLabelsFr[idx] : heroSlideLabelsEn[idx]}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                            active
                              ? 'bg-[#F4B63F] text-[#0F1F1C]'
                              : 'bg-black/45 text-white/80 hover:bg-black/70 border border-white/20'
                          }`}
                        >
                          {isFr ? heroSlideLabelsFr[idx] : heroSlideLabelsEn[idx]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex lg:justify-end">
                <TiltCard maxTilt={6} className="w-full lg:max-w-xs">
                  <div
                    ref={heroCardRef}
                    className="w-full p-4 sm:p-5 rounded-[20px] bg-black/60 backdrop-blur-md border border-white/20 text-white space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#F4B63F]">
                        {isFr ? 'Repère direct' : 'Quick summary'}
                      </p>
                      <Sparkles className="w-3.5 h-3.5 text-[#F4B63F]" />
                    </div>
                    <p className="text-sm font-medium leading-snug">
                      {isFr
                        ? '21 spécialités cliniques · Imagerie & Scanner · Maternité 24/7'
                        : '21 clinical specialties · Imaging & CT Scan · 24/7 Maternity'}
                    </p>
                    <svg viewBox="0 0 240 28" fill="none" className="w-full h-6" aria-hidden="true">
                      <path
                        d="M0 15 L60 15 L68 10 L75 15 L84 15 L89 20 L96 3 L103 25 L109 15 L155 15 L163 10 L170 15 L179 15 L184 20 L191 3 L198 25 L204 15 L240 15"
                        stroke="rgba(255,255,255,0.22)"
                        strokeWidth="1.5"
                      />
                      <path
                        ref={heroEcgRef}
                        d="M0 15 L60 15 L68 10 L75 15 L84 15 L89 20 L96 3 L103 25 L109 15 L155 15 L163 10 L170 15 L179 15 L184 20 L191 3 L198 25 L204 15 L240 15"
                        stroke="#F4B63F"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <p className="text-xs text-white/75 tabular-nums">{HDBA_INSTITUTION.poBox}</p>
                  </div>
                </TiltCard>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CHIFFRES CLÉS */}
      <section aria-label={isFr ? 'Chiffres clés de l’HDBA' : 'HDBA Key Figures'} className="py-4 md:py-6">
        <div className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8">
          <div
            ref={statsRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5"
          >
            <TiltCard className="p-5 sm:p-6 rounded-[24px] hdba-surface space-y-2.5">
              <div className="font-display text-3xl md:text-4xl font-semibold tabular-nums" style={{ color: 'var(--hdba-primary)' }}>
                <span data-count="21">21</span>
              </div>
              <p className="text-xs md:text-sm leading-snug" style={{ color: 'var(--hdba-muted)' }}>
                {t('stats.specialties')}
              </p>
              <div className="h-1 w-full rounded-full hdba-surface-alt overflow-hidden">
                <div data-stat-bar className="h-full w-4/5 origin-left rounded-full" style={{ backgroundColor: 'var(--hdba-primary)' }} />
              </div>
            </TiltCard>

            <TiltCard className="p-5 sm:p-6 rounded-[24px] hdba-surface space-y-2.5">
              <div className="font-display text-3xl md:text-4xl font-semibold tabular-nums" style={{ color: 'var(--hdba-emergency)' }}>
                <span>24/7</span>
              </div>
              <p className="text-xs md:text-sm leading-snug" style={{ color: 'var(--hdba-muted)' }}>
                {t('stats.emergency')}
              </p>
              <div className="h-1 w-full rounded-full hdba-surface-alt overflow-hidden">
                <div data-stat-bar className="h-full w-full origin-left rounded-full" style={{ backgroundColor: 'var(--hdba-emergency)' }} />
              </div>
            </TiltCard>

            <TiltCard className="p-5 sm:p-6 rounded-[24px] hdba-surface space-y-2.5">
              <div className="font-display text-3xl md:text-4xl font-semibold tabular-nums" style={{ color: 'var(--hdba-primary)' }}>
                <span data-count="37">37</span>
              </div>
              <p className="text-xs md:text-sm leading-snug" style={{ color: 'var(--hdba-muted)' }}>
                {t('stats.years')}
              </p>
              <div className="h-1 w-full rounded-full hdba-surface-alt overflow-hidden">
                <div data-stat-bar className="h-full w-5/6 origin-left rounded-full" style={{ backgroundColor: 'var(--hdba-sun)' }} />
              </div>
            </TiltCard>

            <TiltCard className="p-5 sm:p-6 rounded-[24px] hdba-surface space-y-2.5">
              <div className="font-display text-3xl md:text-4xl font-semibold tabular-nums" style={{ color: 'var(--hdba-primary)' }}>
                <span data-count="16">16</span>+
              </div>
              <p className="text-xs md:text-sm leading-snug" style={{ color: 'var(--hdba-muted)' }}>
                {t('stats.doctors')}
              </p>
              <div className="h-1 w-full rounded-full hdba-surface-alt overflow-hidden">
                <div data-stat-bar className="h-full w-3/4 origin-left rounded-full" style={{ backgroundColor: 'var(--hdba-primary)' }} />
              </div>
            </TiltCard>
          </div>
        </div>
      </section>

      <div className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 my-6">
        <EcgDivider />
      </div>

      {/* SECTION 4: NOTRE HISTOIRE (FRISE CHRONOLOGIQUE DEPUIS 1989) */}
      <section className="py-10 md:py-16">
        <div className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 space-y-8 md:space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs md:text-sm font-semibold" style={{ color: 'var(--hdba-primary)' }}>
              {t('history.kicker')}
            </p>
            <h2 className="type-h2 font-display font-semibold">{t('history.title')}</h2>
            <p className="text-sm md:text-base leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
              {t('history.subtitle')}
            </p>
          </div>

          <div className="hidden lg:block" aria-hidden="true">
            <svg viewBox="0 0 1200 16" className="w-full h-4">
              <path
                d="M12 8 L1188 8"
                stroke="var(--hdba-border)"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <path
                ref={historyRailRef}
                d="M12 8 L1188 8"
                stroke="var(--hdba-primary)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div data-reveal-group className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HISTORY_MILESTONES.map((step) => (
              <TiltCard key={step.year} className="rounded-[24px] hdba-surface overflow-hidden">
                <article
                  data-reveal-item
                  className="h-full flex flex-col justify-between min-w-0 group"
                >
                  <div className="relative h-32 w-full overflow-hidden">
                    <SafeImage
                      src={step.image}
                      alt={isFr ? step.titleFr : step.titleEn}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" aria-hidden="true" />
                    <span className="absolute bottom-2.5 left-4 font-display text-2xl font-bold tabular-nums text-white">
                      {step.year}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <h3 className="font-display text-lg font-semibold">
                        {isFr ? step.titleFr : step.titleEn}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
                        {isFr ? step.descriptionFr : step.descriptionEn}
                      </p>
                    </div>
                    <div className="h-1 w-12 rounded-full" style={{ backgroundColor: 'var(--hdba-sun)' }} aria-hidden="true" />
                  </div>
                </article>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: SERVICES (GRILLE BENTO AVEC IMAGES RÉELLES & FILTRES ANIMÉS) */}
      <section className="py-10 md:py-16">
        <div className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs md:text-sm font-semibold" style={{ color: 'var(--hdba-primary)' }}>
                {t('services.kicker')}
              </p>
              <h2 className="type-h2 font-display font-semibold">{t('services.title')}</h2>
              <p className="text-sm md:text-base leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
                {t('services.subtitle')}
              </p>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap shrink-0 hover:underline"
              style={{ color: 'var(--hdba-primary)' }}
            >
              <span>{t('services.viewAll')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Interactive Sliding-Tab Filter Bar */}
          <div
            role="tablist"
            aria-label={isFr ? 'Filtrer les services par pôle' : 'Filter services by department'}
            className="flex items-center gap-2 overflow-x-auto pb-2"
          >
            {filterTabs.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.id)}
                  className="relative px-4 py-2.5 min-h-[40px] rounded-[14px] text-xs md:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  style={{
                    color: active ? '#FFFFFF' : 'var(--hdba-ink)',
                    border: active ? '1px solid transparent' : '1px solid var(--hdba-border)',
                    backgroundColor: active ? 'transparent' : 'var(--hdba-surface)',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="homeServiceTabIndicator"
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

          {/* Asymmetric Bento Grid with Layout, Tilt & Real Photo Zoom */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-6 gap-5">
            {filteredBentoServices.map((srv, idx) => {
              const colSpanClass =
                activeCategory === 'all'
                  ? idx === 0
                    ? 'md:col-span-4'
                    : idx === 1
                    ? 'md:col-span-2 md:row-span-2'
                    : idx === 4
                    ? 'md:col-span-4'
                    : 'md:col-span-2'
                  : 'md:col-span-3';

              const isEmergencyCard = srv.category === 'urgences';
              const cardImg = getServiceImage(srv.id, srv.category);

              return (
                <motion.article
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.28 }}
                  key={srv.id}
                  className={`${colSpanClass} rounded-[24px] hdba-surface overflow-hidden flex flex-col justify-between min-w-0 group`}
                >
                  <div className="relative h-44 sm:h-48 w-full overflow-hidden">
                    <SafeImage
                      src={cardImg}
                      alt={isFr ? srv.nameFr : srv.nameEn}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" aria-hidden="true" />
                    <span
                      className="absolute bottom-3 left-4 px-2.5 py-1 rounded-full text-[11px] font-semibold text-white backdrop-blur-sm"
                      style={{
                        backgroundColor: isEmergencyCard ? 'rgba(215, 38, 61, 0.85)' : 'rgba(14, 107, 92, 0.85)',
                      }}
                    >
                      {getCategoryLabel(srv.category)}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 md:p-7 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium" style={{ color: 'var(--hdba-muted)' }}>
                        <span className="tabular-nums">
                          {srv.doctors.length} {isFr ? 'praticien(s)' : 'physician(s)'}
                        </span>
                      </div>

                      <h3 className="font-display text-lg sm:text-xl font-semibold">
                        {isFr ? srv.nameFr : srv.nameEn}
                      </h3>

                      <p className="text-sm leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
                        {isFr ? srv.summaryFr : srv.summaryEn}
                      </p>
                    </div>

                    <div className="pt-4 border-t space-y-2.5" style={{ borderColor: 'var(--hdba-border)' }}>
                      {srv.doctors.slice(0, 3).map((doc) => (
                        <div key={doc.name} className="flex flex-wrap items-baseline justify-between gap-2 text-xs md:text-sm">
                          <span className="font-semibold">{doc.name}</span>
                          <span className="text-right tabular-nums" style={{ color: 'var(--hdba-muted)' }}>
                            {(isFr ? doc.days : doc.daysEn).join(' · ')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* SECTION 6: PARCOURS PATIENT (PLAN D'ORIENTATION + HORIZONTAL PINNED SUR DESKTOP) */}
      <section className="py-10 md:py-16 space-y-8">
        <div className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs md:text-sm font-semibold" style={{ color: 'var(--hdba-primary)' }}>
              {t('journey.kicker')}
            </p>
            <h2 className="type-h2 font-display font-semibold">{t('journey.title')}</h2>
            <p className="text-sm md:text-base leading-relaxed max-w-2xl" style={{ color: 'var(--hdba-muted)' }}>
              {t('journey.subtitle')}
            </p>
            <div className="pt-1">
              <Link
                to="/parcours"
                className="inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap shrink-0 hover:underline"
                style={{ color: 'var(--hdba-primary)' }}
              >
                <span>{t('journey.fullPageCta')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <TiltCard className="max-w-[280px] mx-auto lg:ml-auto rounded-[24px] overflow-hidden hdba-surface group">
              <button
                type="button"
                onClick={() => setJourneyPlanZoomOpen(true)}
                className="relative aspect-[3/4] w-full block cursor-pointer text-left"
                aria-label={isFr ? 'Agrandir le plan de l’hôpital' : 'Enlarge hospital campus map'}
              >
                <SafeImage
                  src={HDBA_IMAGES.campusPlan}
                  alt={isFr ? 'Plan de l’Hôpital de District de Biyem-Assi' : 'Biyem-Assi District Hospital campus map'}
                  loading="eager"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" aria-hidden="true" />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2 text-white">
                  <span className="text-xs font-semibold">
                    {isFr ? 'Plan d’orientation sur site' : 'On-site Campus Plan'}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 text-[#0F1F1C] text-[11px] font-semibold">
                    <ZoomIn className="w-3 h-3 text-[#0E6B5C]" />
                    {isFr ? 'Voir' : 'Zoom'}
                  </span>
                </div>
              </button>
            </TiltCard>
          </div>
        </div>

        <div ref={journeyWrapperRef} className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 space-y-6 overflow-hidden">
          <div className="hidden lg:flex items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--hdba-primary)' }}>
              {isFr ? 'Étapes du parcours patient (01 – 05)' : 'Patient journey steps (01 – 05)'}
            </p>
            <span className="text-xs font-semibold tabular-nums" style={{ color: 'var(--hdba-muted)' }}>
              {String(activeJourneyStep + 1).padStart(2, '0')} / 05
            </span>
          </div>

          {/* Live Horizontal Progress Bar on Desktop */}
          <div className="hidden lg:block h-1.5 w-full rounded-full overflow-hidden hdba-surface-alt" aria-hidden="true">
            <div
              ref={journeyProgressRef}
              className="h-full w-full origin-left rounded-full"
              style={{ backgroundColor: 'var(--hdba-primary)', transform: 'scaleX(0.1)' }}
            />
          </div>

          <div
            ref={journeyTrackRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:flex-nowrap gap-5"
          >
            {PATIENT_JOURNEY_STEPS.map((step, idx) => {
              const isHighlighted = idx === activeJourneyStep;
              return (
                <motion.article
                  key={step.id}
                  whileHover={{ y: -4 }}
                  className="lg:w-[370px] lg:shrink-0 rounded-[24px] hdba-surface overflow-hidden flex flex-col justify-between min-w-0 transition-all group"
                  style={{
                    borderColor: isHighlighted ? 'var(--hdba-primary)' : 'var(--hdba-border)',
                  }}
                >
                  <div className="relative h-36 w-full overflow-hidden">
                    <SafeImage
                      src={step.image}
                      alt={isFr ? step.titleFr : step.titleEn}
                      loading="eager"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" aria-hidden="true" />
                    <span className="absolute bottom-2.5 left-4 font-display text-2xl font-bold tabular-nums text-white">
                      {step.number}
                    </span>
                  </div>

                  <div className="p-5 md:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <div className="space-y-1 min-w-0">
                          <p className="text-xs font-medium" style={{ color: 'var(--hdba-primary)' }}>
                            {isFr ? step.subtitleFr : step.subtitleEn}
                          </p>
                          <h3 className="font-display text-lg font-semibold">
                            {isFr ? step.titleFr : step.titleEn}
                          </h3>
                        </div>
                        <MedicalMicroAnim type={step.animationType} />
                      </div>

                      <p className="text-sm leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
                        {isFr ? step.descriptionFr : step.descriptionEn}
                      </p>
                    </div>

                    <div className="pt-3 border-t text-xs space-y-1" style={{ borderColor: 'var(--hdba-border)' }}>
                      <p className="font-semibold">{t('journey.docsLabel')}</p>
                      <p style={{ color: 'var(--hdba-muted)' }}>
                        {(isFr ? step.documentsFr : step.documentsEn).join(' · ')}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        <AnimatePresence>
          {journeyPlanZoomOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              role="dialog"
              aria-modal="true"
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
              onClick={() => setJourneyPlanZoomOpen(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative w-full max-w-2xl rounded-[28px] hdba-surface p-4 sm:p-6 flex flex-col gap-3"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-lg font-semibold">
                    {isFr ? 'Plan de l’Hôpital de District de Biyem-Assi' : 'Biyem-Assi District Hospital Plan'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setJourneyPlanZoomOpen(false)}
                    aria-label={isFr ? 'Fermer' : 'Close'}
                    className="p-2 rounded-[12px] hdba-surface-alt cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="aspect-[3/4] max-h-[75vh] w-full rounded-[20px] overflow-hidden bg-black/10">
                  <img
                    src={HDBA_IMAGES.campusPlan}
                    alt={isFr ? 'Plan de l’Hôpital de District de Biyem-Assi' : 'Biyem-Assi District Hospital campus map'}
                    className="w-full h-full object-contain"
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <div className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 my-4">
        <EcgDivider color="var(--hdba-sun)" />
      </div>

      {/* SECTION 7: MÈRE-ENFANT & SANTÉ PUBLIQUE (IMAGES RÉELLES MATERNITÉ + SENSIBILISATION) */}
      <section className="py-10 md:py-16">
        <div className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-xs md:text-sm font-semibold" style={{ color: 'var(--hdba-primary)' }}>
                {t('publicHealth.kicker')}
              </p>
              <h2 className="type-h2 font-display font-semibold">{t('publicHealth.title')}</h2>
              <p className="text-sm md:text-base leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
                {t('publicHealth.subtitle')}
              </p>
            </div>
            <div className="lg:col-span-6 grid grid-cols-2 gap-3.5">
              <motion.div whileHover={{ y: -4 }} className="aspect-[4/3] rounded-[22px] overflow-hidden hdba-surface group relative">
                <SafeImage
                  src={HDBA_IMAGES.maternalCare}
                  alt={isFr ? 'Pavillon Maternité et Obstétrique HDBA' : 'HDBA Maternity and Obstetric Unit'}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 right-3 text-xs font-semibold text-white">
                  {isFr ? 'Maternité & Obstétrique' : 'Maternity Unit'}
                </span>
              </motion.div>
              <motion.div whileHover={{ y: -4 }} className="aspect-[4/3] rounded-[22px] overflow-hidden hdba-surface group relative">
                <SafeImage
                  src={HDBA_IMAGES.maternalOutreach}
                  alt={isFr ? 'Séance d’éducation sanitaire Mère-Enfant HDBA' : 'HDBA Maternal and Child awareness session'}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 right-3 text-xs font-semibold text-white">
                  {isFr ? 'Accompagnement CPN' : 'Antenatal Support'}
                </span>
              </motion.div>
            </div>
          </div>

          <div data-reveal-group className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PUBLIC_HEALTH_PROGRAMS.map((prog) => (
              <TiltCard key={prog.id} className="rounded-[24px] hdba-surface overflow-hidden">
                <motion.article
                  data-reveal-item
                  className="h-full flex flex-col justify-between min-w-0 group"
                >
                  <div className="relative h-40 w-full overflow-hidden">
                    <SafeImage
                      src={prog.image}
                      alt={isFr ? prog.titleFr : prog.titleEn}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" aria-hidden="true" />
                    <span className="absolute bottom-2.5 left-4 text-xs font-semibold text-white">
                      {isFr ? prog.scheduleFr : prog.scheduleEn}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <MedicalMicroAnim type={prog.animationType} />
                      <div className="space-y-1.5 min-w-0">
                        <h3 className="font-display text-lg sm:text-xl font-semibold">
                          {isFr ? prog.titleFr : prog.titleEn}
                        </h3>
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
                          {isFr ? prog.descriptionFr : prog.descriptionEn}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Link
                        to="/parcours"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                        style={{ color: 'var(--hdba-primary)' }}
                      >
                        <span>{isFr ? prog.ctaFr : prog.ctaEn}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7B: GALERIE PHOTO RÉELLE INTERACTIVE DE L'HDBA */}
      <HospitalGallery />

      {/* SECTION 8: ÉQUIPE MÉDICALE (SWIPER AUTOPLAY + LISTE URGENCES ANIMÉE) */}
      <section className="py-10 md:py-16">
        <div className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs md:text-sm font-semibold" style={{ color: 'var(--hdba-primary)' }}>
                {t('team.kicker')}
              </p>
              <h2 className="type-h2 font-display font-semibold">{t('team.title')}</h2>
              <p className="text-sm md:text-base leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
                {t('team.subtitle')}
              </p>
            </div>

            <motion.button
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => setShowEmergencyList((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-[14px] hdba-surface text-xs md:text-sm font-semibold cursor-pointer self-start md:self-auto"
              style={{ color: 'var(--hdba-emergency)' }}
            >
              <span>{t('team.emergencyRosterTitle')}</span>
              <ArrowRight className={`w-4 h-4 shrink-0 transition-transform ${showEmergencyList ? 'rotate-90' : ''}`} />
            </motion.button>
          </div>

          <AnimatePresence>
            {showEmergencyList && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="p-4 sm:p-6 rounded-[24px] hdba-surface grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {EMERGENCY_DOCTORS.map((doc) => (
                    <div
                      key={doc.rank}
                      className="flex items-center justify-between gap-2 px-4 py-3 rounded-[14px] hdba-surface-alt text-sm"
                    >
                      <span className="font-semibold">
                        {String(doc.rank).padStart(2, '0')}. {doc.name}
                      </span>
                      <a
                        href={doc.telHref}
                        className="tabular-nums font-semibold hover:underline"
                        style={{ color: 'var(--hdba-primary)' }}
                      >
                        {doc.phone}
                      </a>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={1.08}
            autoplay={{
              delay: 3200,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{ clickable: true }}
            navigation
            breakpoints={{
              640: { slidesPerView: 2.1 },
              1024: { slidesPerView: 3.2 },
            }}
            className="!pb-12"
          >
            {FEATURED_TEAM.map((member) => (
              <SwiperSlide key={member.id} className="h-auto">
                <article className="h-full rounded-[24px] hdba-surface overflow-hidden flex flex-col justify-between group">
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <SafeImage
                      src={member.image}
                      alt={member.name}
                      loading="eager"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" aria-hidden="true" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center font-display text-sm font-semibold text-white border-2 border-white/80 shrink-0"
                        style={{ backgroundColor: 'var(--hdba-primary)' }}
                      >
                        {member.initials}
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-sm text-[11px] font-medium text-white flex items-center gap-1.5">
                        <UserRound className="w-3 h-3 shrink-0 text-[#F4B63F]" />
                        {t('team.staffBadge')}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs font-medium" style={{ color: 'var(--hdba-primary)' }}>
                        {isFr ? member.departmentFr : member.departmentEn}
                      </p>
                      <h3 className="font-display text-lg font-semibold">{member.name}</h3>
                      <p className="text-xs leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
                        {isFr ? member.roleFr : member.roleEn}
                      </p>
                    </div>

                    <div className="pt-3 border-t flex flex-wrap items-center justify-between gap-2 text-xs" style={{ borderColor: 'var(--hdba-border)' }}>
                      <span className="flex items-center gap-1.5" style={{ color: 'var(--hdba-muted)' }}>
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        {isFr ? member.scheduleFr : member.scheduleEn}
                      </span>
                      {member.phone && (
                        <a
                          href={`tel:+237${member.phone.replace(/\s+/g, '')}`}
                          className="tabular-nums font-semibold shrink-0"
                          style={{ color: 'var(--hdba-primary)' }}
                        >
                          {member.phone}
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* SECTION 9: ACTUALITÉS & CAMPAGNES (IMAGES RÉELLES DES CAMPAGNES HDBA) */}
      <section className="py-10 md:py-16">
        <div className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs md:text-sm font-semibold" style={{ color: 'var(--hdba-primary)' }}>
                {t('news.kicker')}
              </p>
              <h2 className="type-h2 font-display font-semibold">{t('news.title')}</h2>
            </div>
            <Link
              to="/actualites"
              className="inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap shrink-0 hover:underline"
              style={{ color: 'var(--hdba-primary)' }}
            >
              <span>{t('news.readMore')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <motion.div
            whileHover={{ y: -3 }}
            className="rounded-[24px] overflow-hidden hdba-surface grid grid-cols-1 md:grid-cols-12 group"
          >
            <div className="md:col-span-5 aspect-[16/10] md:aspect-auto md:h-full overflow-hidden">
              <SafeImage
                src={HDBA_IMAGES.publicCampaign}
                alt={isFr ? 'Campagne de santé publique et sensibilisation HDBA' : 'HDBA public health outreach'}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-center gap-3">
              <p className="text-xs font-semibold" style={{ color: 'var(--hdba-primary)' }}>
                {isFr ? 'Mobilisation communautaire · Yaoundé VI' : 'Community Outreach · Yaoundé VI'}
              </p>
              <h3 className="font-display text-xl md:text-2xl font-semibold">
                {isFr
                  ? 'Campagnes de dépistage (AVC, Octobre Rose), vaccination et don de sang'
                  : 'Screening drives (Stroke Day, Pink October), vaccination, and blood donation'}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
                {isFr
                  ? 'Retrouvez les notes d’organisation de la chefferie de médecine et les campagnes menées directement dans la cour de l’hôpital pour les familles de Biyem-Assi, Etoug-Ebe, Melen et Mendong.'
                  : 'Read official clinical service notices and on-site public health campaigns serving families across Biyem-Assi, Etoug-Ebe, Melen, and Mendong.'}
              </p>
              <div className="pt-1">
                <Link
                  to="/actualites"
                  className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
                  style={{ color: 'var(--hdba-primary)' }}
                >
                  <span>{t('news.readMore')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>

          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1.08}
            autoplay={{
              delay: 4200,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2.1 },
              1024: { slidesPerView: 3 },
            }}
            className="!pb-12"
          >
            {NEWS_ITEMS.map((item) => (
              <SwiperSlide key={item.id} className="h-auto">
                <article className="h-full rounded-[24px] hdba-surface overflow-hidden flex flex-col justify-between group">
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <SafeImage
                      src={item.image}
                      alt={isFr ? item.titleFr : item.titleEn}
                      loading="eager"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--hdba-muted)' }}>
                        <span>{isFr ? item.categoryFr : item.categoryEn}</span>
                        <span aria-hidden="true">·</span>
                        <span>{isFr ? item.dateFr : item.dateEn}</span>
                      </div>
                      <h3 className="font-display text-lg font-semibold leading-snug">
                        {isFr ? item.titleFr : item.titleEn}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
                        {isFr ? item.excerptFr : item.excerptEn}
                      </p>
                    </div>

                    <div className="pt-3 border-t flex flex-wrap items-center justify-between gap-2 text-xs" style={{ borderColor: 'var(--hdba-border)' }}>
                      <span style={{ color: 'var(--hdba-muted)' }}>{t('news.sourceTag')}</span>
                      <Link
                        to="/actualites"
                        className="font-semibold hover:underline shrink-0"
                        style={{ color: 'var(--hdba-primary)' }}
                      >
                        {t('news.readMore')}
                      </Link>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* SECTION 10: PRISE DE RENDEZ-VOUS & ACCÈS CARTOGRAPHIQUE */}
      <section id="rendez-vous" className="py-10 md:py-16">
        <div data-reveal-group className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div data-reveal-item className="lg:col-span-7 space-y-6 min-w-0">
            <div className="space-y-2">
              <p className="text-xs md:text-sm font-semibold" style={{ color: 'var(--hdba-primary)' }}>
                {t('appointment.kicker')}
              </p>
              <h2 className="type-h2 font-display font-semibold">{t('appointment.title')}</h2>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
                {t('appointment.subtitle')}
              </p>
            </div>
            <AppointmentForm />
          </div>

          <div data-reveal-item className="lg:col-span-5 space-y-6 min-w-0">
            <div className="space-y-2">
              <p className="text-xs md:text-sm font-semibold" style={{ color: 'var(--hdba-primary)' }}>
                {t('contact.kicker')}
              </p>
              <h2 className="font-display text-2xl font-semibold">{t('contact.title')}</h2>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
                {t('contact.subtitle')}
              </p>
            </div>
            <HospitalMap />
          </div>
        </div>
      </section>
    </div>
  );
}
