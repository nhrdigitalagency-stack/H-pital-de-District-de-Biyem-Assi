import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Activity, Clock, Radio } from 'lucide-react';

gsap.registerPlugin(useGSAP);

/**
 * Real-time Yaoundé (WAT / UTC+1) hospital operational clock +
 * GSAP continuous marquee ticker with pause-on-hover.
 */
export function LiveHospitalTicker() {
  const { i18n } = useTranslation();
  const isFr = i18n.language !== 'en';

  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const [clockText, setClockText] = useState('');
  const [consultOpen, setConsultOpen] = useState(true);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat(isFr ? 'fr-CM' : 'en-GB', {
          timeZone: 'Africa/Douala',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        });
        setClockText(formatter.format(now));

        const parts = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Africa/Douala',
          weekday: 'short',
          hour: 'numeric',
          minute: 'numeric',
          hour12: false,
        }).formatToParts(now);

        const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
        const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '9');
        const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
        const totalMin = hour * 60 + minute;
        // Consultations Mon-Sat 07:30 (450) to 15:30 (930)
        const isWeekday = weekday !== 'Sun';
        setConsultOpen(isWeekday && totalMin >= 450 && totalMin <= 930);
      } catch {
        setClockText('--:--');
      }
    };

    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, [isFr]);

  useGSAP(
    () => {
      if (!trackRef.current) return;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      tweenRef.current?.kill();
      tweenRef.current = gsap.to(trackRef.current, {
        xPercent: -50,
        duration: 34,
        repeat: -1,
        ease: 'none',
      });
    },
    { dependencies: [i18n.language] }
  );

  const items = isFr
    ? [
        'Urgences médicales & chirurgicales 24h/24 · 11 médecins urgentistes',
        'Consultations spécialisées : Lun – Sam · 7h30 – 15h30',
        'Cardiologie : ECG · MAPA · Holter-ECG · Échographie cardiaque',
        'Scanner médical chaque mercredi · Radiologie & Échographie',
        'Campagnes santé publique : Octobre Rose & Journée Mondiale AVC',
        'Maternité sécurisée · CPN · Vaccination (PEV) · Banque de sang',
      ]
    : [
        '24/7 Medical & Surgical Emergency · 11 Emergency Physicians',
        'Specialist Consultations: Mon – Sat · 7:30 AM – 3:30 PM',
        'Cardiology: ECG · ABPM · Holter-ECG · Cardiac Ultrasound',
        'CT Scan every Wednesday · Radiology & Ultrasound',
        'Public Health Drives: Pink October & World Stroke Day',
        'Safe Maternity · Antenatal Care · EPI Immunization · Blood Bank',
      ];

  return (
    <section aria-label={isFr ? 'Informations en direct HDBA' : 'HDBA Live Status'} className="pt-2.5">
      <div className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8">
        <div className="rounded-[18px] hdba-surface-alt px-3.5 py-2.5 flex flex-col md:flex-row md:items-center gap-3 overflow-hidden">
          {/* Live Clock & Status Badge */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/80 dark:bg-black/25 text-xs font-semibold">
              <span className="relative flex h-2 w-2">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ backgroundColor: 'var(--hdba-emergency)' }}
                />
                <span
                  className="relative inline-flex rounded-full h-2 w-2"
                  style={{ backgroundColor: 'var(--hdba-emergency)' }}
                />
              </span>
              <span style={{ color: 'var(--hdba-emergency)' }}>
                {isFr ? 'Urgences 24/7' : '24/7 ER'}
              </span>
            </span>

            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
              style={{
                backgroundColor: consultOpen ? 'rgba(14, 107, 92, 0.12)' : 'rgba(244, 182, 63, 0.18)',
                color: consultOpen ? 'var(--hdba-primary)' : 'var(--hdba-ink)',
              }}
            >
              <Radio className="w-3 h-3" />
              {consultOpen
                ? isFr
                  ? 'Consultations ouvertes'
                  : 'Clinics Open'
                : isFr
                ? 'Garde spécialistes'
                : 'On-Call Mode'}
            </span>

            <span className="inline-flex items-center gap-1 text-xs font-mono tabular-nums" style={{ color: 'var(--hdba-muted)' }}>
              <Clock className="w-3.5 h-3.5" />
              Yaoundé {clockText}
            </span>
          </div>

          {/* Infinite JS Marquee */}
          <div
            className="flex-1 overflow-hidden relative min-w-0"
            onMouseEnter={() => tweenRef.current?.pause()}
            onMouseLeave={() => tweenRef.current?.resume()}
          >
            <div ref={trackRef} className="flex items-center gap-8 w-max will-change-transform">
              {[...items, ...items].map((text, idx) => (
                <span
                  key={`${idx}-${text.slice(0, 12)}`}
                  className="inline-flex items-center gap-2 text-xs font-medium whitespace-nowrap"
                  style={{ color: 'var(--hdba-muted)' }}
                >
                  <Activity className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--hdba-primary)' }} />
                  {text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
