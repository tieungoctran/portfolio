import React, { useMemo } from 'react';

interface TwinklingStarsLayerProps {
  isNight: boolean;
  density?: 'site' | 'sky' | 'stage';
  className?: string;
}

interface StarSpec {
  id: number;
  xPct: number;
  yPct: number;
  size: number;
  delay: number;
  duration: number;
  kind: 'spark' | 'dot';
  colorNight: string;
  colorDay: string;
  baseOpacityNight: number;
  baseOpacityDay: number;
}

function seededRand(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const NIGHT_COLORS = ['#ffe49e', '#f2c35a', '#f8efe4', '#b9dcff'];
const DAY_COLORS = ['#f2b830', '#ffd86b', '#d34e36', '#f7a57a'];

export const TwinklingStarsLayer: React.FC<TwinklingStarsLayerProps> = ({
  isNight,
  density = 'site',
  className = '',
}) => {
  const count = density === 'sky' ? 56 : density === 'stage' ? 42 : 48;

  const stars = useMemo<StarSpec[]>(() => {
    const seedOffset = density === 'sky' ? 100 : density === 'stage' ? 200 : 10;
    return Array.from({ length: count }, (_, i) => {
      const s = i + seedOffset;
      const r1 = seededRand(s * 1.13);
      const r2 = seededRand(s * 2.41);
      const r3 = seededRand(s * 3.77);
      const r4 = seededRand(s * 4.91);
      const r5 = seededRand(s * 6.07);
      const isSpark = i % 3 === 0;
      const maxY = density === 'sky' ? 78 : 96;
      return {
        id: i,
        xPct: 2 + r1 * 96,
        yPct: 2 + r2 * maxY,
        size: isSpark ? 8 + r3 * 10 : 2.2 + r3 * 3.6,
        delay: Number((r4 * 5.2).toFixed(2)),
        duration: Number((2.2 + r5 * 2.6).toFixed(2)),
        kind: isSpark ? 'spark' : 'dot',
        colorNight: NIGHT_COLORS[i % NIGHT_COLORS.length],
        colorDay: DAY_COLORS[i % DAY_COLORS.length],
        baseOpacityNight: isSpark ? 0.85 : 0.72,
        baseOpacityDay: isSpark ? 0.42 : 0.34,
      };
    });
  }, [count, density]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {stars.map((star) => {
        const color = isNight ? star.colorNight : star.colorDay;
        const opacity = isNight ? star.baseOpacityNight : star.baseOpacityDay;

        if (star.kind === 'spark') {
          return (
            <svg
              key={star.id}
              viewBox="0 0 24 24"
              className="wc-star-twinkle absolute"
              style={{
                left: `${star.xPct}%`,
                top: `${star.yPct}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                color,
                opacity,
                animationDelay: `${star.delay}s`,
                animationDuration: `${star.duration}s`,
                filter: isNight
                  ? `drop-shadow(0 0 6px ${color})`
                  : `drop-shadow(0 0 3px ${color})`,
              }}
            >
              <path
                fill="currentColor"
                d="M12 1.5C12.7 7.6 16.4 11.3 22.5 12C16.4 12.7 12.7 16.4 12 22.5C11.3 16.4 7.6 12.7 1.5 12C7.6 11.3 11.3 7.6 12 1.5Z"
              />
            </svg>
          );
        }

        return (
          <span
            key={star.id}
            className="wc-star-twinkle absolute rounded-full"
            style={{
              left: `${star.xPct}%`,
              top: `${star.yPct}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              backgroundColor: color,
              opacity,
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.duration}s`,
              boxShadow: isNight
                ? `0 0 ${Math.round(star.size * 2.4)}px ${color}`
                : `0 0 ${Math.round(star.size * 1.4)}px ${color}`,
            }}
          />
        );
      })}
    </div>
  );
};
