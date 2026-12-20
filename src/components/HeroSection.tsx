import React, { useState } from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';
import { SpotverseAppIcon } from './SpotverseLogo';
import { Shape2D, TactileSticker } from './StickersAndShapes';
import { COPY, Lang } from '../data/brandData';

interface HeroSectionProps {
  lang: Lang;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang }) => {
  const t = COPY[lang].hero;
  const [heroVariant, setHeroVariant] = useState<'orange' | 'gradient'>('gradient');

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-32"
    >
      {/* Subtle Low-Opacity 2D Floating Shapes (5%–10% opacity) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-14 left-[6%] opacity-[0.09] animate-float-slow">
          <Shape2D name="flower" size={76} stroke="#FF5E3A" fill="#FFF1ED" />
        </div>
        <div className="absolute top-28 right-[8%] opacity-[0.08] animate-float-reverse">
          <Shape2D name="sparkle" size={64} stroke="#D61F69" fill="#FFF1ED" />
        </div>
        <div className="absolute bottom-20 left-[12%] opacity-[0.07] animate-float-reverse">
          <Shape2D name="smiley" size={68} stroke="#FF7A18" fill="#FFF1ED" />
        </div>
        <div className="absolute bottom-16 right-[11%] opacity-[0.08] animate-float-slow">
          <Shape2D name="heart" size={62} stroke="#FF3D54" fill="#FFF1ED" />
        </div>
      </div>

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 text-center">
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border-2 border-[#FF5E3A]/15 shadow-[0_4px_0_rgba(255,94,58,0.08)] mb-8">
          <Sparkles className="w-3.5 h-3.5 text-[#FF5E3A]" />
          <span className="text-xs font-extrabold tracking-wide text-[#6E555E] uppercase">
            {t.eyebrow}
          </span>
        </div>

        {/* Interactive Spotverse Portal Mark */}
        <div className="flex flex-col items-center mb-9">
          <div className="relative inline-flex items-center justify-center">
            <button
              type="button"
              onClick={() =>
                setHeroVariant((prev) => (prev === 'gradient' ? 'orange' : 'gradient'))
              }
              title={t.switchHint}
              className="group relative rounded-[34px] p-1.5 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus:outline-none"
            >
              <div
                className={`rounded-[30px] p-0.5 transition-shadow duration-300 ${
                  heroVariant === 'gradient'
                    ? 'shadow-[0_14px_34px_rgba(214,31,105,0.22)]'
                    : 'shadow-[0_14px_34px_rgba(255,94,58,0.25)]'
                }`}
              >
                <SpotverseAppIcon
                  variant={heroVariant}
                  size={112}
                  className="animate-pulse-soft"
                />
              </div>
            </button>

            {/* Subtle Floating Tactile Micro-Sticker */}
            <div className="hidden sm:block absolute -top-4 -right-14 rotate-6">
              <TactileSticker type="Good Vibes" size="sm" />
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setHeroVariant((prev) => (prev === 'gradient' ? 'orange' : 'gradient'))
            }
            className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#6E555E] hover:text-[#FF5E3A] transition-colors"
          >
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{
                background:
                  heroVariant === 'gradient'
                    ? 'linear-gradient(135deg, #FF7A18, #FF3D54, #D61F69)'
                    : '#FF5E3A',
              }}
            />
            <span>{heroVariant === 'gradient' ? t.varB : t.varA}</span>
            <span className="text-[#2D1B22]/30">·</span>
            <span className="underline decoration-[#FF5E3A]/40 underline-offset-4">
              {t.switchHint}
            </span>
          </button>
        </div>

        {/* Minimal Bold Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-black tracking-tight text-[#2D1B22] leading-[1.08] max-w-4xl mx-auto">
          {t.titleLine1}{' '}
          <span className="text-brand-gradient">{t.titleHighlight}</span>{' '}
          {t.titleLine2}
        </h1>

        <p className="mt-6 text-base sm:text-lg text-[#6E555E] font-medium max-w-2xl mx-auto leading-relaxed">
          {t.subtitle}
        </p>

        {/* Mandatory 64px Tactile CTAs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#philosophy" className="btn-tactile-orange">
            <span>{t.ctaPrimary}</span>
            <ArrowDown className="w-5 h-5" />
          </a>
          <a href="#logo" className="btn-tactile-light">
            <span>{t.ctaSecondary}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
