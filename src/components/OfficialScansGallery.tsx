import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'motion/react';
import { Eye, X, Download, ZoomIn } from 'lucide-react';

interface ScanItem {
  id: string;
  titleKey: string;
  path: string;
}

const OFFICIAL_SCANS: ScanItem[] = [
  {
    id: 'scan-1',
    titleKey: 'officialScans.doc1',
    path: '/assets/aistudio/20261116_094328_b3239c64.jpg',
  },
  {
    id: 'scan-2',
    titleKey: 'officialScans.doc2',
    path: '/assets/aistudio/20261116_094342_1641bee4.jpg',
  },
  {
    id: 'scan-3',
    titleKey: 'officialScans.doc3',
    path: '/assets/aistudio/20261116_094409_6361a707.jpg',
  },
  {
    id: 'scan-4',
    titleKey: 'officialScans.doc4',
    path: '/assets/aistudio/20261116_094239_e9fe0ebc.jpg',
  },
  {
    id: 'scan-5',
    titleKey: 'officialScans.doc5',
    path: '/assets/aistudio/20261116_094305_710ffa60.jpg',
  },
];

export function OfficialScansGallery() {
  const { t, i18n } = useTranslation();
  const isFr = i18n.language !== 'en';
  const [activeScan, setActiveScan] = useState<ScanItem | null>(null);

  useEffect(() => {
    if (!activeScan) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveScan(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeScan]);

  return (
    <section className="py-10 md:py-14 space-y-8">
      <div className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 space-y-3">
        <p className="text-xs md:text-sm font-semibold" style={{ color: 'var(--hdba-primary)' }}>
          {isFr ? 'Documents source & affiches officielles' : 'Source documents & official postings'}
        </p>
        <h2 className="type-h2 font-display font-semibold">{t('officialScans.title')}</h2>
        <p className="text-sm md:text-base leading-relaxed max-w-2xl" style={{ color: 'var(--hdba-muted)' }}>
          {t('officialScans.subtitle')}
        </p>
      </div>

      <div className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {OFFICIAL_SCANS.map((scan, idx) => (
          <motion.div
            key={scan.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            whileHover={{ y: -4 }}
            className="rounded-[24px] hdba-surface overflow-hidden flex flex-col justify-between min-w-0 group"
          >
            <button
              type="button"
              onClick={() => setActiveScan(scan)}
              className="relative aspect-[16/10] w-full overflow-hidden bg-black/5 cursor-pointer block text-left"
              aria-label={t(scan.titleKey)}
            >
              <img
                src={scan.path}
                alt={t(scan.titleKey)}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 text-[#0F1F1C] text-xs font-semibold shadow-sm">
                <ZoomIn className="w-3.5 h-3.5 text-[#0E6B5C]" />
                {isFr ? 'Agrandir' : 'Zoom'}
              </span>
            </button>

            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <h3 className="font-display text-lg font-semibold leading-snug">{t(scan.titleKey)}</h3>
                <p className="text-xs font-mono truncate" style={{ color: 'var(--hdba-muted)' }}>
                  {scan.path.split('/').pop()}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-3 border-t" style={{ borderColor: 'var(--hdba-border)' }}>
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => setActiveScan(scan)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-[14px] text-white text-xs font-semibold cursor-pointer"
                  style={{ backgroundColor: 'var(--hdba-primary)' }}
                >
                  <Eye className="w-4 h-4" />
                  {t('officialScans.viewDoc')}
                </motion.button>
                <a
                  href={scan.path}
                  download
                  aria-label={isFr ? 'Télécharger le scan' : 'Download scan'}
                  className="p-2.5 rounded-[14px] hdba-surface-alt hover:opacity-85 transition-opacity"
                >
                  <Download className="w-4 h-4" style={{ color: 'var(--hdba-primary)' }} />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Animated Lightbox Modal */}
      <AnimatePresence>
        {activeScan && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setActiveScan(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl max-h-[90vh] p-4 sm:p-6 rounded-[28px] hdba-surface overflow-y-auto flex flex-col gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: 'var(--hdba-border)' }}>
                <h3 className="font-display text-lg sm:text-xl font-semibold">{t(activeScan.titleKey)}</h3>
                <button
                  type="button"
                  onClick={() => setActiveScan(null)}
                  aria-label={isFr ? 'Fermer la visionneuse' : 'Close viewer'}
                  className="p-2.5 rounded-[14px] hdba-surface-alt hover:opacity-80 transition-opacity cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="aspect-[3/4] max-h-[68vh] w-full rounded-[20px] overflow-hidden bg-black/10 flex items-center justify-center">
                <img
                  src={activeScan.path}
                  alt={t(activeScan.titleKey)}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="flex justify-end pt-2">
                <a
                  href={activeScan.path}
                  download
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[16px] text-white text-sm font-semibold"
                  style={{ backgroundColor: 'var(--hdba-primary)' }}
                >
                  <Download className="w-4 h-4" />
                  {isFr ? 'Télécharger le document' : 'Download document'}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
