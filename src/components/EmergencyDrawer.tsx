import { AnimatePresence, motion } from 'motion/react';
import { Phone, MessageCircle, MapPin, X, Clock, ShieldAlert } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { EMERGENCY_DOCTORS, HDBA_INSTITUTION } from '../data/hdbaData';

interface EmergencyDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function EmergencyDrawer({ open, onClose }: EmergencyDrawerProps) {
  const { i18n } = useTranslation();
  const isFr = i18n.language !== 'en';

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={isFr ? 'Service des urgences 24h/24' : '24/7 Emergency Services'}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg h-full overflow-y-auto p-6 md:p-8 flex flex-col gap-6"
            style={{ backgroundColor: 'var(--hdba-surface)', color: 'var(--hdba-ink)' }}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b" style={{ borderColor: 'var(--hdba-border)' }}>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--hdba-emergency)' }}>
                  {isFr ? 'Urgences ouvertes 24h/24 · 7j/7' : 'Emergency open 24/7'}
                </p>
                <h2 className="font-display text-2xl font-semibold mt-1">
                  {isFr ? 'Orientation Urgence HDBA' : 'HDBA Emergency Access'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={isFr ? 'Fermer le panneau urgences' : 'Close emergency panel'}
                className="p-2.5 rounded-[14px] hdba-surface-alt hover:opacity-80 transition-opacity cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="p-4 rounded-[20px] flex items-start gap-3"
              style={{
                backgroundColor: 'rgba(215, 38, 61, 0.08)',
                border: '1px solid rgba(215, 38, 61, 0.28)',
              }}
            >
              <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--hdba-emergency)' }} />
              <p className="text-sm leading-relaxed">
                {isFr
                  ? 'En cas de détresse vitale, présentez-vous directement au tri des urgences (entrée principale, Biyem-Assi) ou appelez un médecin de garde ci-dessous.'
                  : 'For life-threatening emergencies, walk directly into Emergency Triage (main gate, Biyem-Assi) or call an on-duty emergency doctor below.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href={HDBA_INSTITUTION.telFaxHref}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-[16px] text-white font-semibold text-sm transition-transform active:scale-[0.98]"
                style={{ backgroundColor: 'var(--hdba-emergency)' }}
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span className="whitespace-nowrap">{HDBA_INSTITUTION.telFax}</span>
              </a>
              <a
                href={HDBA_INSTITUTION.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-[16px] text-white font-semibold text-sm transition-transform active:scale-[0.98]"
                style={{ backgroundColor: 'var(--hdba-primary)' }}
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span className="whitespace-nowrap">WhatsApp</span>
              </a>
              <Link
                to="/contact"
                onClick={onClose}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-[16px] hdba-surface-alt font-semibold text-sm transition-opacity hover:opacity-85"
              >
                <MapPin className="w-4 h-4 shrink-0" style={{ color: 'var(--hdba-primary)' }} />
                <span className="whitespace-nowrap">{isFr ? 'Itinéraire' : 'Directions'}</span>
              </Link>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="font-display text-lg font-semibold">
                  {isFr ? 'Médecins du Service d’Urgence (11)' : 'Emergency Department Physicians (11)'}
                </h3>
                <span className="text-xs flex items-center gap-1" style={{ color: 'var(--hdba-muted)' }}>
                  <Clock className="w-3.5 h-3.5" />
                  24/7
                </span>
              </div>
              <div className="divide-y rounded-[20px] hdba-surface overflow-hidden" style={{ borderColor: 'var(--hdba-border)' }}>
                {EMERGENCY_DOCTORS.map((doc) => (
                  <div
                    key={doc.rank}
                    className="flex items-center justify-between gap-3 px-4 py-3 text-sm"
                    style={{ borderColor: 'var(--hdba-border)' }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="tabular-nums text-xs font-semibold w-6 text-center"
                        style={{ color: 'var(--hdba-muted)' }}
                      >
                        {String(doc.rank).padStart(2, '0')}
                      </span>
                      <span className="font-semibold truncate">{doc.name}</span>
                    </div>
                    <a
                      href={doc.telHref}
                      className="inline-flex items-center gap-1.5 font-semibold tabular-nums whitespace-nowrap shrink-0 px-3 py-1.5 rounded-[12px] hdba-surface-alt hover:opacity-85 transition-opacity"
                      style={{ color: 'var(--hdba-primary)' }}
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {doc.phone}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
