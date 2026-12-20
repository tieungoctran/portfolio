import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { TwinklingStarsLayer } from './TwinklingStarsLayer';

/**
 * Full-site painterly watercolor canvas (Day: sunlit Arches parchment + pastel sky/peach blooms;
 * Night: midnight Prussian indigo wash + warm lamp amber haze + twinkling starfield).
 */
export const WatercolorBackdrop: React.FC = () => {
  const { isNight } = useTheme();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: isNight ? '#0e1526' : '#fbf6ec' }}
    >
      {/* Multi-stop wet-on-wet watercolor blooms */}
      {isNight ? (
        <>
          <div
            className="absolute inset-0"
            style={{
              background: [
                'radial-gradient(62% 52% at 14% 12%, rgba(42, 66, 120, 0.48), transparent 72%)',
                'radial-gradient(58% 48% at 86% 18%, rgba(86, 58, 112, 0.32), transparent 72%)',
                'radial-gradient(55% 46% at 78% 78%, rgba(33, 58, 102, 0.40), transparent 72%)',
                'radial-gradient(48% 42% at 18% 82%, rgba(242, 195, 90, 0.13), transparent 72%)',
                'radial-gradient(50% 44% at 52% 48%, rgba(25, 38, 68, 0.44), transparent 75%)',
              ].join(', '),
            }}
          />
          {/* Subtle painted sky wash texture */}
          <div
            className="absolute inset-0 opacity-[0.18] mix-blend-screen"
            style={{
              backgroundImage: 'url("/art/sky-night.webp")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        </>
      ) : (
        <>
          <div
            className="absolute inset-0"
            style={{
              background: [
                'radial-gradient(64% 52% at 12% 10%, rgba(168, 212, 224, 0.36), transparent 72%)',
                'radial-gradient(56% 48% at 88% 16%, rgba(244, 189, 158, 0.32), transparent 72%)',
                'radial-gradient(54% 48% at 84% 78%, rgba(243, 217, 154, 0.30), transparent 72%)',
                'radial-gradient(52% 46% at 14% 84%, rgba(232, 168, 155, 0.25), transparent 72%)',
                'radial-gradient(50% 44% at 50% 46%, rgba(249, 239, 221, 0.65), transparent 75%)',
              ].join(', '),
            }}
          />
          {/* Soft painterly paper cloud wash */}
          <div
            className="absolute inset-0 opacity-[0.14] mix-blend-multiply"
            style={{
              backgroundImage: 'url("/art/sky-day.webp")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        </>
      )}

      {/* Cold-press watercolor paper grain */}
      <div className="wc-paper-grain absolute inset-0" />

      {/* Twinkling starfield across whole site */}
      <TwinklingStarsLayer isNight={isNight} density="site" />
    </div>
  );
};
