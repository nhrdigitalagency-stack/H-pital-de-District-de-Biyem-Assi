import { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';
import { HDBA_IMAGES, NEWS_ITEMS } from '../data/hdbaData';
import { SafeImage } from '../components/SafeImage';
import { TiltCard } from '../components/TiltCard';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function NewsPage() {
  const { t, i18n } = useTranslation();
  const isFr = i18n.language !== 'en';
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedCategory('all');
  }, [i18n.language]);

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

  const categories = Array.from(
    new Set(NEWS_ITEMS.map((item) => (isFr ? item.categoryFr : item.categoryEn)))
  );

  const visibleNews =
    selectedCategory === 'all'
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter(
          (item) => (isFr ? item.categoryFr : item.categoryEn) === selectedCategory
        );

  const campaigns = [
    {
      src: HDBA_IMAGES.campaignAvc,
      titleFr: 'Journée Mondiale de l’AVC à l’HDBA',
      titleEn: 'World Stroke Day at HDBA',
      descFr: 'Sensibilisation et dépistage gratuit de l’hypertension artérielle devant le pavillon principal.',
      descEn: 'Free hypertension screening and stroke awareness campaign at the main building.',
    },
    {
      src: HDBA_IMAGES.campaignOctobreRose,
      titleFr: 'Campagne Octobre Rose · Dépistage gratuit',
      titleEn: 'Pink October · Free Screening Campaign',
      descFr: 'Dépistage du cancer du sein et du col de l’utérus organisé au sein du District de Biyem-Assi.',
      descEn: 'Breast and cervical cancer screening organized for families across Biyem-Assi District.',
    },
    {
      src: HDBA_IMAGES.outreachTents,
      titleFr: 'Accueil communautaire sous tentes médicales',
      titleEn: 'Community Outreach Under Medical Tents',
      descFr: 'Mobilisation des équipes soignantes et des usagers dans la cour de l’hôpital.',
      descEn: 'Care teams and patients engaging together in the hospital courtyard.',
    },
  ];

  return (
    <div ref={pageRef} className="py-8 md:py-14 space-y-10 md:space-y-12">
      <Helmet>
        <title>
          {isFr ? 'Actualités & Notes de Service — HDBA Yaoundé' : 'News & Service Notices — HDBA'}
        </title>
        <meta name="description" content={t('news.title')} />
      </Helmet>

      <section className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4 min-w-0">
            <p className="text-xs md:text-sm font-semibold" style={{ color: 'var(--hdba-primary)' }}>
              {t('news.kicker')}
            </p>
            <h1 className="type-hero font-display font-semibold">{t('news.title')}</h1>
            <p className="text-sm max-w-2xl leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
              {isFr
                ? 'Notes d’organisation médicale et annonces de campagnes de santé publique de l’Hôpital de District de Biyem-Assi.'
                : 'Medical organization notices and public health campaign updates from Biyem-Assi District Hospital.'}
            </p>
          </div>
          <div className="lg:col-span-5">
            <TiltCard className="aspect-[16/10] rounded-[24px] overflow-hidden hdba-surface">
              <SafeImage
                src={HDBA_IMAGES.publicCampaign}
                alt={isFr ? 'Journée de sensibilisation à la santé publique HDBA' : 'HDBA public health campaign'}
                className="w-full h-full object-cover"
              />
            </TiltCard>
          </div>
        </div>

        {/* Real On-Site Health Campaigns */}
        <div data-reveal-group className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
          {campaigns.map((camp) => (
            <TiltCard key={camp.src} className="rounded-[22px] hdba-surface overflow-hidden">
              <article data-reveal-item className="h-full flex flex-col group">
                <div className="aspect-[16/10] overflow-hidden">
                  <SafeImage
                    src={camp.src}
                    alt={isFr ? camp.titleFr : camp.titleEn}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 sm:p-5 space-y-1.5">
                  <h2 className="font-display text-base font-semibold">
                    {isFr ? camp.titleFr : camp.titleEn}
                  </h2>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
                    {isFr ? camp.descFr : camp.descEn}
                  </p>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className="relative px-4 py-2.5 min-h-[40px] rounded-[14px] text-xs font-semibold cursor-pointer"
            style={{
              color: selectedCategory === 'all' ? '#FFFFFF' : 'var(--hdba-ink)',
              border: selectedCategory === 'all' ? '1px solid transparent' : '1px solid var(--hdba-border)',
              backgroundColor: selectedCategory === 'all' ? 'transparent' : 'var(--hdba-surface)',
            }}
          >
            {selectedCategory === 'all' && (
              <motion.span
                layoutId="newsCategoryPill"
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className="absolute inset-0 rounded-[14px]"
                style={{ backgroundColor: 'var(--hdba-primary)' }}
              />
            )}
            <span className="relative z-10">{isFr ? 'Toutes les notes' : 'All notices'}</span>
          </button>
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className="relative px-4 py-2.5 min-h-[40px] rounded-[14px] text-xs font-semibold cursor-pointer"
                style={{
                  color: active ? '#FFFFFF' : 'var(--hdba-ink)',
                  border: active ? '1px solid transparent' : '1px solid var(--hdba-border)',
                  backgroundColor: active ? 'transparent' : 'var(--hdba-surface)',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="newsCategoryPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-[14px]"
                    style={{ backgroundColor: 'var(--hdba-primary)' }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </section>

      <motion.section layout className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {visibleNews.map((item) => (
          <motion.article
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            transition={{ duration: 0.24 }}
            key={item.id}
            className="rounded-[24px] hdba-surface overflow-hidden flex flex-col justify-between min-w-0 group"
          >
            <div className="aspect-[16/9] w-full overflow-hidden">
              <SafeImage
                src={item.image}
                alt={isFr ? item.titleFr : item.titleEn}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5 sm:p-6 md:p-8 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--hdba-muted)' }}>
                  <span>{isFr ? item.categoryFr : item.categoryEn}</span>
                  <span aria-hidden="true">·</span>
                  <span>{isFr ? item.dateFr : item.dateEn}</span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-semibold leading-snug">
                  {isFr ? item.titleFr : item.titleEn}
                </h2>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
                  {isFr ? item.contentFr : item.contentEn}
                </p>
              </div>
              <p className="text-xs pt-3 border-t" style={{ borderColor: 'var(--hdba-border)', color: 'var(--hdba-muted)' }}>
                {t('news.sourceTag')}
              </p>
            </div>
          </motion.article>
        ))}
      </motion.section>
    </div>
  );
}
