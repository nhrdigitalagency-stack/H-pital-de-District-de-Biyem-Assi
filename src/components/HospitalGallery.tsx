import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Navigation, Pagination } from 'swiper/modules';
import { Camera, ChevronLeft, ChevronRight, Grid, Layers, X, ZoomIn } from 'lucide-react';
import { GalleryCategory, GalleryPhoto, HOSPITAL_GALLERY_ITEMS } from '../data/hdbaData';
import { SafeImage } from './SafeImage';
import { TiltCard } from './TiltCard';

import 'swiper/css/effect-coverflow';

export function HospitalGallery() {
  const { t, i18n } = useTranslation();
  const isFr = i18n.language !== 'en';

  const [category, setCategory] = useState<'all' | GalleryCategory>('all');
  const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('carousel');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visiblePhotos =
    category === 'all'
      ? HOSPITAL_GALLERY_ITEMS
      : HOSPITAL_GALLERY_ITEMS.filter((item) => item.category === category);

  const tabs: { id: 'all' | GalleryCategory; label: string }[] = [
    { id: 'all', label: t('gallery.filterAll') },
    { id: 'campus', label: t('gallery.filterCampus') },
    { id: 'services', label: t('gallery.filterServices') },
    { id: 'equipe', label: t('gallery.filterEquipe') },
    { id: 'campagnes', label: t('gallery.filterCampagnes') },
  ];

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % visiblePhotos.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, visiblePhotos.length]);

  const activePhoto: GalleryPhoto | null =
    lightboxIdx !== null && visiblePhotos[lightboxIdx] ? visiblePhotos[lightboxIdx] : null;

  return (
    <section className="py-10 md:py-16">
      <div className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="inline-flex items-center gap-2 text-xs md:text-sm font-semibold" style={{ color: 'var(--hdba-primary)' }}>
              <Camera className="w-4 h-4" />
              <span>{t('gallery.kicker')}</span>
            </p>
            <h2 className="type-h2 font-display font-semibold">{t('gallery.title')}</h2>
            <p className="text-sm md:text-base leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
              {t('gallery.subtitle')}
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 p-1 rounded-[16px] hdba-surface-alt self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('carousel')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[12px] text-xs font-semibold cursor-pointer transition-colors"
              style={{
                backgroundColor: viewMode === 'carousel' ? 'var(--hdba-primary)' : 'transparent',
                color: viewMode === 'carousel' ? '#FFFFFF' : 'var(--hdba-ink)',
              }}
            >
              <Layers className="w-3.5 h-3.5" />
              {t('gallery.modeCarousel')}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[12px] text-xs font-semibold cursor-pointer transition-colors"
              style={{
                backgroundColor: viewMode === 'grid' ? 'var(--hdba-primary)' : 'transparent',
                color: viewMode === 'grid' ? '#FFFFFF' : 'var(--hdba-ink)',
              }}
            >
              <Grid className="w-3.5 h-3.5" />
              {t('gallery.modeGrid')}
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {tabs.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setCategory(tab.id);
                  setLightboxIdx(null);
                }}
                className="relative px-4 py-2.5 min-h-[40px] rounded-[14px] text-xs md:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  color: active ? '#FFFFFF' : 'var(--hdba-ink)',
                  border: active ? '1px solid transparent' : '1px solid var(--hdba-border)',
                  backgroundColor: active ? 'transparent' : 'var(--hdba-surface)',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="galleryTabIndicator"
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

        {viewMode === 'carousel' ? (
          <Swiper
            key={`carousel-${category}`}
            modules={[EffectCoverflow, Autoplay, Navigation, Pagination]}
            effect="coverflow"
            grabCursor
            centeredSlides
            slidesPerView={1.12}
            coverflowEffect={{
              rotate: 12,
              stretch: 0,
              depth: 120,
              modifier: 1.1,
              slideShadows: false,
            }}
            autoplay={{
              delay: 3600,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{ clickable: true }}
            navigation
            breakpoints={{
              640: { slidesPerView: 1.6 },
              1024: { slidesPerView: 2.35 },
            }}
            className="!pb-12"
          >
            {visiblePhotos.map((photo, idx) => (
              <SwiperSlide key={photo.id} className="h-auto">
                <div className="rounded-[24px] hdba-surface overflow-hidden group h-full flex flex-col">
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="relative aspect-[16/10] w-full overflow-hidden cursor-pointer block text-left"
                  >
                    <SafeImage
                      src={photo.src}
                      alt={isFr ? photo.titleFr : photo.titleEn}
                      loading="eager"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                    <span className="absolute top-3 right-3 p-2 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-4 h-4" />
                    </span>
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <h3 className="font-display text-base sm:text-lg font-semibold leading-snug">
                        {isFr ? photo.titleFr : photo.titleEn}
                      </h3>
                    </div>
                  </button>
                  <p className="p-4 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
                    {isFr ? photo.captionFr : photo.captionEn}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visiblePhotos.map((photo, idx) => (
              <motion.div
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
              >
                <TiltCard className="rounded-[24px] hdba-surface overflow-hidden h-full flex flex-col group">
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="relative aspect-[16/10] w-full overflow-hidden cursor-pointer block text-left"
                  >
                    <SafeImage
                      src={photo.src}
                      alt={isFr ? photo.titleFr : photo.titleEn}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                    <span className="absolute top-3 right-3 p-2 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-4 h-4" />
                    </span>
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <h3 className="font-display text-base font-semibold">
                        {isFr ? photo.titleFr : photo.titleEn}
                      </h3>
                    </div>
                  </button>
                  <p className="p-4 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
                    {isFr ? photo.captionFr : photo.captionEn}
                  </p>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Interactive Photo Lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
            onClick={() => setLightboxIdx(null)}
          >
            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-5xl rounded-[28px] hdba-surface p-4 sm:p-6 flex flex-col gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tabular-nums" style={{ color: 'var(--hdba-primary)' }}>
                    {lightboxIdx + 1} / {visiblePhotos.length}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-semibold">
                    {isFr ? activePhoto.titleFr : activePhoto.titleEn}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label={isFr ? 'Fermer' : 'Close'}
                  className="p-2.5 rounded-[14px] hdba-surface-alt cursor-pointer hover:opacity-80"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative aspect-[16/10] max-h-[66vh] w-full rounded-[20px] overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={activePhoto.src}
                  alt={isFr ? activePhoto.titleFr : activePhoto.titleEn}
                  className="w-full h-full object-contain"
                />

                {visiblePhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx((lightboxIdx - 1 + visiblePhotos.length) % visiblePhotos.length)
                      }
                      aria-label={isFr ? 'Photo précédente' : 'Previous photo'}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/80 cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx((lightboxIdx + 1) % visiblePhotos.length)}
                      aria-label={isFr ? 'Photo suivante' : 'Next photo'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/80 cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <p className="text-sm leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
                {isFr ? activePhoto.captionFr : activePhoto.captionEn}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
