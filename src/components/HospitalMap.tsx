import { useMemo, useState } from 'react';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import { ExternalLink, Copy, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { HDBA_INSTITUTION } from '../data/hdbaData';

export function HospitalMap() {
  const { t, i18n } = useTranslation();
  const isFr = i18n.language !== 'en';
  const [copied, setCopied] = useState(false);

  const customMarkerIcon = useMemo(
    () =>
      L.divIcon({
        className: 'hdba-leaflet-marker',
        html: `<div style="width:32px;height:32px;border-radius:12px;background:#0E6B5C;border:3px solid #ffffff;box-shadow:0 6px 16px rgba(0,0,0,0.28);display:flex;align-items:center;justify-content:center;color:#ffffff;font-weight:700;font-size:14px;">+</div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -28],
      }),
    []
  );

  const [lat, lng] = HDBA_INSTITUTION.coordinates;
  const osmUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=16/${lat}/${lng}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${lat}, ${lng}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="h-[340px] md:h-[420px] w-full rounded-[24px] overflow-hidden hdba-surface">
        <MapContainer
          center={HDBA_INSTITUTION.coordinates}
          zoom={15}
          scrollWheelZoom={false}
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={HDBA_INSTITUTION.coordinates} icon={customMarkerIcon}>
            <Popup>
              <div className="space-y-1 text-sm">
                <strong className="block">{isFr ? HDBA_INSTITUTION.nameFr : HDBA_INSTITUTION.nameEn}</strong>
                <span className="block text-xs">{isFr ? HDBA_INSTITUTION.districtFr : HDBA_INSTITUTION.districtEn}</span>
                <span className="block text-xs font-semibold" style={{ color: '#D7263D' }}>
                  {isFr ? 'Urgences 24h/24 · 7j/7' : 'Emergency 24/7'}
                </span>
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs space-y-0.5" style={{ color: 'var(--hdba-muted)' }}>
          <p>
            {isFr
              ? 'Fond cartographique OpenStreetMap · Coordonnées indicatives secteur Biyem-Assi.'
              : 'OpenStreetMap layer · Approximate coordinates for Biyem-Assi district.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[14px] hdba-surface text-xs font-semibold cursor-pointer hover:opacity-85 transition-opacity"
          >
            {copied ? <Check className="w-3.5 h-3.5" style={{ color: 'var(--hdba-primary)' }} /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? t('contact.copied') : t('contact.copyCoords')}
          </button>

          <a
            href={osmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[14px] text-white text-xs font-semibold"
            style={{ backgroundColor: 'var(--hdba-primary)' }}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            {t('contact.openOsm')}
          </a>
        </div>
      </div>
    </div>
  );
}
