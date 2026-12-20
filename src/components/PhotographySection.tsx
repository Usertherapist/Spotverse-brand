import React, { useState } from 'react';
import { COPY, GRADIENT_CSS, Lang } from '../data/brandData';
import { StickerType, TactileSticker } from './StickersAndShapes';

interface PhotographySectionProps {
  lang: Lang;
}

type BlendModeOption = 'soft-light' | 'overlay' | 'screen' | 'normal';

export const PhotographySection: React.FC<PhotographySectionProps> = ({ lang }) => {
  const t = COPY[lang].photography;
  const [blendMode, setBlendMode] = useState<BlendModeOption>('soft-light');
  const [opacity, setOpacity] = useState<number>(0.18);
  const [showStickers, setShowStickers] = useState<boolean>(true);

  const blendModes: BlendModeOption[] = ['soft-light', 'overlay', 'screen', 'normal'];
  const opacitySteps = [
    { label: '0%', value: 0 },
    { label: '10%', value: 0.1 },
    { label: '15%', value: 0.15 },
    { label: '20%', value: 0.2 },
  ];

  return (
    <section id="photography" className="py-20 sm:py-28 border-t border-[#FF5E3A]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#FF5E3A] mb-3">
            {t.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#2D1B22] leading-[1.12]">
            {t.title}
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#6E555E] leading-relaxed">
            {t.description}
          </p>
        </div>

        {/* Minimal Interactive Blend Mode & Overlay Inspector */}
        <div className="mt-10 rounded-[24px] bg-white p-5 sm:p-6 border-2 border-[#FF5E3A]/15 shadow-[0_6px_0_rgba(255,94,58,0.08)] flex flex-wrap items-center justify-between gap-5">
          {/* Blend Mode */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold text-[#6E555E] me-1">
              {t.blendLabel}:
            </span>
            {blendModes.map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setBlendMode(mode)}
                className={`px-3 py-1.5 rounded-full font-mono text-xs font-bold transition-all ${
                  blendMode === mode
                    ? 'bg-[#2D1B22] text-white'
                    : 'bg-[#FFF9F7] text-[#6E555E] border border-[#2D1B22]/10 hover:border-[#FF5E3A]/40'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          {/* Opacity */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold text-[#6E555E] me-1">
              {t.opacityLabel}:
            </span>
            {opacitySteps.map((step) => (
              <button
                key={step.label}
                type="button"
                onClick={() => setOpacity(step.value)}
                className={`px-3 py-1.5 rounded-full font-mono text-xs font-bold transition-all ${
                  opacity === step.value
                    ? 'bg-[#FF5E3A] text-white'
                    : 'bg-[#FFF9F7] text-[#6E555E] border border-[#2D1B22]/10 hover:border-[#FF5E3A]/40'
                }`}
              >
                {step.label}
              </button>
            ))}
          </div>

          {/* Corner Stickers Toggle */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold text-[#6E555E]">
              {t.stickersLabel}:
            </span>
            <button
              type="button"
              onClick={() => setShowStickers((s) => !s)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all ${
                showStickers
                  ? 'bg-[#FFF1ED] text-[#FF5E3A] border border-[#FF5E3A]/30'
                  : 'bg-[#FFF9F7] text-[#6E555E] border border-[#2D1B22]/10'
              }`}
            >
              {showStickers ? t.on : t.off}
            </button>
          </div>
        </div>

        {/* 2x2 Photo Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-7">
          {t.photos.map((photo, idx) => (
            <div
              key={photo.src}
              className="group relative bg-white rounded-[28px] p-4 border-2 border-[#FF5E3A]/[0.12] shadow-[0_8px_0_rgba(255,94,58,0.09)]"
            >
              <div className="relative aspect-[4/3] rounded-[20px] overflow-hidden bg-[#FFF1ED]">
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {/* Mandatory Variation B Gradient Overlay */}
                <div
                  className="absolute inset-0 pointer-events-none transition-all duration-300"
                  style={{
                    background: GRADIENT_CSS,
                    opacity,
                    mixBlendMode: blendMode,
                  }}
                />
              </div>

              {/* Optional Floating Corner Sticker */}
              {showStickers && (
                <div
                  className={`absolute -top-3 ${
                    idx % 2 === 0 ? 'right-3 rotate-6' : 'left-3 -rotate-6'
                  } transition-transform duration-200 group-hover:scale-105`}
                >
                  <TactileSticker
                    type={photo.sticker as StickerType}
                    size="sm"
                  />
                </div>
              )}

              <div className="pt-4 px-2 pb-1 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-extrabold text-[#2D1B22] text-base">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-[#6E555E] mt-0.5">{photo.caption}</p>
                </div>
                <span
                  dir="ltr"
                  className="font-mono text-[11px] font-semibold text-[#6E555E] bg-[#FFF9F7] px-2.5 py-1 rounded-lg border border-[#2D1B22]/[0.07] shrink-0"
                >
                  {Math.round(opacity * 100)}% · {blendMode}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
