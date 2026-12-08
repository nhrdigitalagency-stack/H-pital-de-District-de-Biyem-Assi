import { useEffect, useRef, useState } from 'react';
import { Lottie } from 'lottie-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

type AnimType = 'heart' | 'check' | 'drop' | 'ambulance' | 'pulse';

// Minimal valid Lottie v5 JSON payloads generated structurally so lottie-react renders offline
function makePulseLottie(hexColor: [number, number, number, number]) {
  return {
    v: '5.7.4',
    fr: 30,
    ip: 0,
    op: 60,
    w: 64,
    h: 64,
    nm: 'hdba-pulse',
    ddd: 0,
    assets: [],
    layers: [
      {
        ddd: 0,
        ind: 1,
        ty: 4,
        nm: 'ring',
        sr: 1,
        ks: {
          o: {
            a: 1,
            k: [
              { i: { x: [0.4], y: [1] }, o: { x: [0.2], y: [0] }, t: 0, s: [65], e: [0] },
              { t: 55, s: [0] },
            ],
          },
          r: { a: 0, k: 0 },
          p: { a: 0, k: [32, 32, 0] },
          a: { a: 0, k: [0, 0, 0] },
          s: {
            a: 1,
            k: [
              { i: { x: [0.4, 0.4, 0.4], y: [1, 1, 1] }, o: { x: [0.2, 0.2, 0.2], y: [0, 0, 0] }, t: 0, s: [50, 50, 100], e: [120, 120, 100] },
              { t: 55, s: [120, 120, 100] },
            ],
          },
        },
        ao: 0,
        shapes: [
          {
            ty: 'gr',
            it: [
              { ty: 'el', d: 1, s: { a: 0, k: [36, 36] }, p: { a: 0, k: [0, 0] }, nm: 'Ellipse' },
              {
                ty: 'st',
                c: { a: 0, k: hexColor },
                o: { a: 0, k: 100 },
                w: { a: 0, k: 2.5 },
                lc: 2,
                lj: 2,
                nm: 'Stroke',
              },
              { ty: 'tr', p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
            ],
            nm: 'Ring',
          },
        ],
        ip: 0,
        op: 60,
        st: 0,
      },
    ],
  };
}

const GREEN_PULSE = makePulseLottie([0.055, 0.42, 0.36, 1]);
const RED_PULSE = makePulseLottie([0.843, 0.149, 0.239, 1]);

interface MedicalMicroAnimProps {
  type: AnimType;
  className?: string;
}

export function MedicalMicroAnim({ type, className = '' }: MedicalMicroAnimProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<SVGSVGElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      if (!inView || !iconRef.current) return;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      const paths = iconRef.current.querySelectorAll('path, circle, rect, polyline');
      gsap.fromTo(
        paths,
        { drawSVG: '0%', opacity: 0.3 },
        { drawSVG: '100%', opacity: 1, duration: 0.9, stagger: 0.08, ease: 'power2.out' }
      );
    },
    { scope: wrapRef, dependencies: [inView] }
  );

  const isEmergency = type === 'ambulance' || type === 'drop';
  const strokeColor = type === 'ambulance' ? 'var(--hdba-emergency)' : 'var(--hdba-primary)';

  return (
    <div
      ref={wrapRef}
      className={`relative inline-flex items-center justify-center w-12 h-12 rounded-[14px] hdba-surface-alt shrink-0 ${className}`}
      aria-hidden="true"
    >
      {inView && (
        <div className="absolute inset-0 pointer-events-none opacity-45">
          <Lottie
            src={isEmergency ? RED_PULSE : GREEN_PULSE}
            loop={false}
            autoplay={true}
            className="w-full h-full"
          />
        </div>
      )}

      <svg
        ref={iconRef}
        viewBox="0 0 32 32"
        fill="none"
        className="relative z-10 w-6 h-6"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {type === 'heart' && (
          <>
            <path d="M16 27s-9.5-5.8-9.5-13.2A5.3 5.3 0 0 1 16 10a5.3 5.3 0 0 1 9.5 3.8C25.5 21.2 16 27 16 27Z" />
            <path d="M10.5 16.5h2.5l1.5-3 2.2 5.5 1.8-2.5h3" />
          </>
        )}
        {type === 'check' && (
          <>
            <circle cx="16" cy="16" r="10.5" />
            <path d="m11.5 16.2 3 3 6-6.2" />
          </>
        )}
        {type === 'drop' && (
          <>
            <path d="M16 5.5C16 5.5 8.5 14 8.5 19.2a7.5 7.5 0 0 0 15 0C23.5 14 16 5.5 16 5.5Z" />
            <path d="M13.5 20h5M16 17.5v5" />
          </>
        )}
        {type === 'ambulance' && (
          <>
            <rect x="4" y="10" width="15" height="11" rx="2" />
            <path d="M19 14h5l3 3.5V21h-8" />
            <circle cx="9.5" cy="22.5" r="2.2" />
            <circle cx="23" cy="22.5" r="2.2" />
            <path d="M11.5 13.5v4M9.5 15.5h4" />
          </>
        )}
        {type === 'pulse' && (
          <path d="M4 16h5l2.5-6.5 4 13 3.5-8.5 2 2H28" />
        )}
      </svg>
    </div>
  );
}
