import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FileText, Eye, X, Download } from 'lucide-react';

interface ScanItem {
  id: string;
  titleKey: string;
  path: string;
}

const OFFICIAL_SCANS: ScanItem[] = [
  {
    id: 'scan-1',
    titleKey: 'officialScans.doc1',
    path: '/assets/aistudio/20261116_094328_b3239c64.heic',
  },
  {
    id: 'scan-2',
    titleKey: 'officialScans.doc2',
    path: '/assets/aistudio/20261116_094305_710ffa60.heic',
  },
  {
    id: 'scan-3',
    titleKey: 'officialScans.doc3',
    path: '/assets/aistudio/20261116_094342_1641bee4.heic',
  },
  {
    id: 'scan-4',
    titleKey: 'officialScans.doc4',
    path: '/assets/aistudio/20261116_094239_e9fe0ebc.heic',
  },
  {
    id: 'scan-5',
    titleKey: 'officialScans.doc5',
    path: '/assets/aistudio/20261116_094409_6361a707.heic',
  },
];

export function OfficialScansGallery() {
  const { t, i18n } = useTranslation();
  const isFr = i18n.language !== 'en';
  const [activeScan, setActiveScan] = useState<ScanItem | null>(null);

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
        {OFFICIAL_SCANS.map((scan) => (
          <div
            key={scan.id}
            className="p-5 sm:p-6 rounded-[24px] hdba-surface flex flex-col justify-between gap-5 min-w-0"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-[16px] hdba-surface-alt flex items-center justify-center">
                <FileText className="w-6 h-6" style={{ color: 'var(--hdba-primary)' }} />
              </div>
              <h3 className="font-display text-lg font-semibold">{t(scan.titleKey)}</h3>
              <p className="text-xs font-mono" style={{ color: 'var(--hdba-muted)' }}>
                {scan.path.split('/').pop()}
              </p>
            </div>

            <div className="flex items-center gap-2 pt-3 border-t" style={{ borderColor: 'var(--hdba-border)' }}>
              <button
                type="button"
                onClick={() => setActiveScan(scan)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-[14px] text-white text-xs font-semibold cursor-pointer"
                style={{ backgroundColor: 'var(--hdba-primary)' }}
              >
                <Eye className="w-4 h-4" />
                {t('officialScans.viewDoc')}
              </button>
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
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeScan && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setActiveScan(null)}
        >
          <div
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

            <div className="aspect-[3/4] w-full rounded-[20px] overflow-hidden bg-black/10 flex items-center justify-center">
              <img
                src={activeScan.path}
                alt={t(activeScan.titleKey)}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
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
                {isFr ? 'Télécharger le fichier original' : 'Download original file'}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
