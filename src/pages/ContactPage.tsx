import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { EMERGENCY_DOCTORS, HDBA_INSTITUTION } from '../data/hdbaData';
import { HospitalMap } from '../components/HospitalMap';
import { AppointmentForm } from '../components/AppointmentForm';

export function ContactPage() {
  const { t, i18n } = useTranslation();
  const isFr = i18n.language !== 'en';

  const landmarks = isFr
    ? [
        'Quartier Biyem-Assi (Yaoundé VI), à proximité du Carrefour Biyem-Assi et du Lycée de Biyem-Assi',
        'Liaison directe depuis Etoug-Ebe, Melen, Mendong et Acacia',
        'Accès ambulances et dépose-minute devant le pavillon des Urgences 24h/24',
      ]
    : [
        'Biyem-Assi neighborhood (Yaoundé VI), near Carrefour Biyem-Assi and Lycée de Biyem-Assi',
        'Direct access from Etoug-Ebe, Melen, Mendong, and Acacia',
        'Dedicated ambulance bay and drop-off at the 24/7 Emergency entrance',
      ];

  return (
    <div className="py-10 md:py-14 space-y-14">
      <Helmet>
        <title>
          {isFr ? 'Contact & Accès — Hôpital de District de Biyem-Assi' : 'Contact & Directions — HDBA'}
        </title>
        <meta name="description" content={t('contact.subtitle')} />
      </Helmet>

      <section className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 space-y-4">
        <p className="text-xs md:text-sm font-semibold" style={{ color: 'var(--hdba-primary)' }}>
          {t('contact.kicker')}
        </p>
        <h1 className="type-hero font-display font-semibold max-w-3xl">{t('contact.title')}</h1>
        <p className="text-sm md:text-base max-w-2xl" style={{ color: 'var(--hdba-muted)' }}>
          {t('contact.subtitle')}
        </p>
      </section>

      <section id="carte" className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 min-w-0">
          <HospitalMap />
        </div>

        <div className="lg:col-span-5 space-y-5 min-w-0">
          <div className="p-6 rounded-[24px] hdba-surface space-y-4">
            <h2 className="font-display text-xl font-semibold">
              {isFr ? 'Coordonnées & Permanence' : 'Coordinates & Desk'}
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 shrink-0 mt-1" style={{ color: 'var(--hdba-primary)' }} />
                <div>
                  <p className="font-semibold">{isFr ? HDBA_INSTITUTION.nameFr : HDBA_INSTITUTION.nameEn}</p>
                  <p style={{ color: 'var(--hdba-muted)' }}>{HDBA_INSTITUTION.poBox}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 shrink-0" style={{ color: 'var(--hdba-emergency)' }} />
                <a href={HDBA_INSTITUTION.telFaxHref} className="font-semibold tabular-nums hover:underline">
                  {HDBA_INSTITUTION.telFax}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 shrink-0" style={{ color: 'var(--hdba-primary)' }} />
                <a
                  href={HDBA_INSTITUTION.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold tabular-nums hover:underline"
                >
                  {HDBA_INSTITUTION.whatsappDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 shrink-0" style={{ color: 'var(--hdba-primary)' }} />
                <a href={`mailto:${HDBA_INSTITUTION.email}`} className="font-medium hover:underline break-all">
                  {HDBA_INSTITUTION.email}
                </a>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-[24px] hdba-surface space-y-3">
            <h3 className="font-display text-lg font-semibold">{t('contact.landmarksTitle')}</h3>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--hdba-muted)' }}>
              {landmarks.map((item) => (
                <li key={item}>· {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4 min-w-0">
          <h2 className="type-h2 font-display font-semibold">{t('appointment.title')}</h2>
          <AppointmentForm />
        </div>

        <div className="lg:col-span-5 space-y-4 min-w-0">
          <h2 className="font-display text-2xl font-semibold" style={{ color: 'var(--hdba-emergency)' }}>
            {t('team.emergencyRosterTitle')}
          </h2>
          <div className="rounded-[24px] hdba-surface divide-y overflow-hidden" style={{ borderColor: 'var(--hdba-border)' }}>
            {EMERGENCY_DOCTORS.map((doc) => (
              <div
                key={doc.rank}
                className="px-4 py-3 flex items-center justify-between gap-3 text-sm"
                style={{ borderColor: 'var(--hdba-border)' }}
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
        </div>
      </section>
    </div>
  );
}
