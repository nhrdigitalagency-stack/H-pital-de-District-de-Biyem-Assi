import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, useGSAP);

interface EcgDividerProps {
  className?: string;
  color?: string;
  variant?: 'section' | 'hero';
}

const ECG_D =
  'M0 36 L220 36 L236 36 L246 27 L256 36 L272 36 L280 42 L292 8 L304 54 L314 36 L332 36 L346 29 L360 36 L680 36 L696 36 L706 27 L716 36 L732 36 L740 42 L752 8 L764 54 L774 36 L792 36 L806 29 L820 36 L1200 36';

export function EcgDivider({
  className = '',
  color = 'var(--hdba-primary)',
  variant = 'section',
}: EcgDividerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const pulseRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      if (!pathRef.current || !containerRef.current) return;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        gsap.set(pathRef.current, { drawSVG: '100%' });
        return;
      }

      gsap.fromTo(
        pathRef.current,
        { drawSVG: '0%' },
        {
          drawSVG: '100%',
          duration: variant === 'hero' ? 1.6 : 1.25,
          ease: 'power2.out',
          scrollTrigger:
            variant === 'hero'
              ? undefined
              : {
                  trigger: containerRef.current,
                  start: 'top 90%',
                  once: true,
                },
        }
      );

      if (pulseRef.current) {
        gsap.fromTo(
          pulseRef.current,
          { drawSVG: '0% 10%' },
          {
            drawSVG: '90% 100%',
            duration: 3.2,
            repeat: -1,
            ease: 'none',
          }
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={`w-full overflow-hidden select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 64"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-10 md:h-12"
      >
        <path
          d="M0 36 L1200 36"
          stroke="var(--hdba-border)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <path
          ref={pathRef}
          d={ECG_D}
          stroke={color}
          strokeWidth="2"
          strokeOpacity="0.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          ref={pulseRef}
          d={ECG_D}
          stroke={color}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
