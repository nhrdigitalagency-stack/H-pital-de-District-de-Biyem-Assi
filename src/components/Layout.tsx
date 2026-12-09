import { ReactNode, useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { Menu, X, Phone, MessageCircle, MapPin, ShieldAlert, ArrowUp } from 'lucide-react';
import { HDBA_INSTITUTION } from '../data/hdbaData';
import { EmergencyDrawer } from './EmergencyDrawer';

gsap.registerPlugin(ScrollTrigger);

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setShowScrollTop(latest > 380);
  });

  const isFr = i18n.language !== 'en';

  // Close mobile menu on route change and scroll to top
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Lenis smooth scrolling synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const toggleLanguage = () => {
    const next = isFr ? 'en' : 'fr';
    i18n.changeLanguage(next);
    document.documentElement.lang = next;
  };

  const navItems = [
    { to: '/accueil', label: t('nav.home') },
    { to: '/services', label: t('nav.services') },
    { to: '/parcours', label: t('nav.journey') },
    { to: '/actualites', label: t('nav.news') },
    { to: '/contact', label: t('nav.contact') },
  ];

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      {/* Sticky Single-Row Header — obeys 3-zone contract & <= 15% mobile height cap */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--hdba-bg) 92%, transparent)',
          borderColor: 'var(--hdba-border)',
        }}
      >
        <motion.div
          style={{ scaleX, transformOrigin: '0% 50%', backgroundColor: 'var(--hdba-primary)' }}
          className="h-[2.5px] w-full absolute top-0 left-0 z-50"
          aria-hidden="true"
        />
        <div className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4 md:gap-8">
          {/* Zone 1: Clean single-element provisional wordmark */}
          <Link
            to="/accueil"
            className="font-display text-xl sm:text-2xl font-bold tracking-tight whitespace-nowrap shrink-0"
            style={{ color: 'var(--hdba-primary)' }}
          >
            HDBA
          </Link>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label={isFr ? 'Navigation principale' : 'Primary navigation'}
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative whitespace-nowrap shrink-0 py-1.5 transition-colors ${
                    isActive ? 'font-semibold' : 'hover:opacity-80'
                  }`
                }
                style={({ isActive }) => ({
                  color: isActive ? 'var(--hdba-primary)' : 'var(--hdba-ink)',
                })}
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="headerNavIndicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                        style={{ backgroundColor: 'var(--hdba-primary)' }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Primary Emergency Action + FR/EN + Mobile Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={isFr ? 'Switch language to English' : 'Passer en français'}
              className="px-2.5 py-2 text-xs font-semibold rounded-[12px] hdba-surface-alt whitespace-nowrap shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
            >
              {isFr ? 'EN' : 'FR'}
            </button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={() => setEmergencyOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-[14px] text-xs md:text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
              style={{ backgroundColor: 'var(--hdba-emergency)' }}
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
              </span>
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{t('nav.emergencyBtn')}</span>
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={t('nav.menu')}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[14px] hdba-surface-alt cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Animated Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between p-6 overflow-y-auto"
            style={{ backgroundColor: 'var(--hdba-bg)', color: 'var(--hdba-ink)' }}
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.menu')}
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b" style={{ borderColor: 'var(--hdba-border)' }}>
                <span className="font-display text-2xl font-bold" style={{ color: 'var(--hdba-primary)' }}>
                  HDBA
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleLanguage}
                    className="px-3 py-2 text-xs font-semibold rounded-[12px] hdba-surface-alt"
                  >
                    {isFr ? 'EN' : 'FR'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label={t('nav.close')}
                    className="w-11 h-11 inline-flex items-center justify-center rounded-[14px] hdba-surface-alt"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <nav className="mt-8 flex flex-col gap-3">
                {navItems.map((item, idx) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-baseline justify-between py-3 px-4 rounded-[20px] hdba-surface text-lg sm:text-xl font-display font-medium"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs font-sans tabular-nums" style={{ color: 'var(--hdba-muted)' }}>
                      0{idx + 1}
                    </span>
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="mt-8 pt-6 border-t flex flex-col gap-3" style={{ borderColor: 'var(--hdba-border)' }}>
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--hdba-emergency)' }}>
                {t('utility.emergencyStatus')}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <a
                  href={HDBA_INSTITUTION.telFaxHref}
                  className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-[16px] text-white text-xs font-semibold"
                  style={{ backgroundColor: 'var(--hdba-emergency)' }}
                >
                  <Phone className="w-4 h-4" />
                  {t('utility.call')}
                </a>
                <a
                  href={HDBA_INSTITUTION.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-[16px] text-white text-xs font-semibold"
                  style={{ backgroundColor: 'var(--hdba-primary)' }}
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-[16px] hdba-surface text-xs font-semibold"
                >
                  <MapPin className="w-4 h-4" style={{ color: 'var(--hdba-primary)' }} />
                  {t('utility.directions')}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer
        className="mt-20 border-t"
        style={{ backgroundColor: 'var(--hdba-surface)', borderColor: 'var(--hdba-border)' }}
      >
        <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <span className="font-display text-2xl font-bold block" style={{ color: 'var(--hdba-primary)' }}>
              HDBA
            </span>
            <p className="text-sm font-semibold">
              {isFr ? HDBA_INSTITUTION.nameFr : HDBA_INSTITUTION.nameEn}
            </p>
            <p className="text-sm leading-relaxed max-w-md" style={{ color: 'var(--hdba-muted)' }}>
              {isFr ? HDBA_INSTITUTION.ministryFr : HDBA_INSTITUTION.ministryEn} ·{' '}
              {isFr ? HDBA_INSTITUTION.districtFr : HDBA_INSTITUTION.districtEn}
            </p>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
              {t('footer.institutionalNotice')}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold">{isFr ? 'Navigation' : 'Navigation'}</h3>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--hdba-muted)' }}>
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:underline" style={{ color: 'var(--hdba-ink)' }}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold">{isFr ? 'Coordonnées officielles' : 'Official Contact'}</h3>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt style={{ color: 'var(--hdba-muted)' }}>{isFr ? 'Adresse' : 'Address'}</dt>
                <dd className="text-right font-medium">{HDBA_INSTITUTION.poBox}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt style={{ color: 'var(--hdba-muted)' }}>{isFr ? 'Tél. / Fax' : 'Tel / Fax'}</dt>
                <dd className="tabular-nums font-semibold">
                  <a href={HDBA_INSTITUTION.telFaxHref} style={{ color: 'var(--hdba-primary)' }}>
                    {HDBA_INSTITUTION.telFax}
                  </a>
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt style={{ color: 'var(--hdba-muted)' }}>Email</dt>
                <dd className="font-medium break-all">
                  <a href={`mailto:${HDBA_INSTITUTION.email}`} style={{ color: 'var(--hdba-primary)' }}>
                    {HDBA_INSTITUTION.email}
                  </a>
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt style={{ color: 'var(--hdba-muted)' }}>{isFr ? 'Urgences' : 'Emergency'}</dt>
                <dd className="font-semibold" style={{ color: 'var(--hdba-emergency)' }}>
                  24h/24 · 7j/7
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="border-t" style={{ borderColor: 'var(--hdba-border)' }}>
          <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs" style={{ color: 'var(--hdba-muted)' }}>
            <span>{t('footer.rights')}</span>
            <span>{isFr ? HDBA_INSTITUTION.directorTitleFr : HDBA_INSTITUTION.directorTitleEn}</span>
          </div>
        </div>
      </footer>

      <EmergencyDrawer open={emergencyOpen} onClose={() => setEmergencyOpen(false)} />

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 16 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={isFr ? 'Haut de page' : 'Back to top'}
            className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full text-white shadow-lg flex items-center justify-center cursor-pointer"
            style={{ backgroundColor: 'var(--hdba-primary)' }}
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
