import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { HDBA_IMAGES, NEWS_ITEMS } from '../data/hdbaData';
import { SafeImage } from '../components/SafeImage';

export function NewsPage() {
  const { t, i18n } = useTranslation();
  const isFr = i18n.language !== 'en';
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    setSelectedCategory('all');
  }, [i18n.language]);

  const categories = Array.from(
    new Set(NEWS_ITEMS.map((item) => (isFr ? item.categoryFr : item.categoryEn)))
  );

  const visibleNews =
    selectedCategory === 'all'
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter(
          (item) => (isFr ? item.categoryFr : item.categoryEn) === selectedCategory
        );

  return (
    <div className="py-8 md:py-14 space-y-10 md:space-y-12">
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
            <div className="aspect-[16/10] rounded-[24px] overflow-hidden hdba-surface">
              <SafeImage
                src={HDBA_IMAGES.publicCampaign}
                alt={isFr ? 'Journée de sensibilisation à la santé publique HDBA' : 'HDBA public health campaign'}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className="px-4 py-2.5 min-h-[40px] rounded-[14px] text-xs font-semibold cursor-pointer"
            style={{
              backgroundColor: selectedCategory === 'all' ? 'var(--hdba-primary)' : 'var(--hdba-surface)',
              color: selectedCategory === 'all' ? '#FFFFFF' : 'var(--hdba-ink)',
              border: '1px solid var(--hdba-border)',
            }}
          >
            {isFr ? 'Toutes les notes' : 'All notices'}
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className="px-4 py-2.5 min-h-[40px] rounded-[14px] text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: selectedCategory === cat ? 'var(--hdba-primary)' : 'var(--hdba-surface)',
                color: selectedCategory === cat ? '#FFFFFF' : 'var(--hdba-ink)',
                border: '1px solid var(--hdba-border)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {visibleNews.map((item) => (
          <article
            key={item.id}
            className="p-5 sm:p-6 md:p-8 rounded-[24px] hdba-surface flex flex-col justify-between gap-5 min-w-0"
          >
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
          </article>
        ))}
      </section>
    </div>
  );
}
