import React, { useState } from 'react';
import { COPY, Lang } from '../data/brandData';
import {
  Shape2D,
  Shape2DName,
  StickerType,
  TactileSticker,
} from './StickersAndShapes';

interface AssetsSectionProps {
  lang: Lang;
}

const STICKERS: StickerType[] = [
  'LOVE',
  'Good Vibes',
  'NEW!',
  'BFF',
  'I LOVE',
  'Dreams Shine',
];

const SHAPES: { name: Shape2DName; label: string }[] = [
  { name: 'flower', label: 'Flower' },
  { name: 'sparkle', label: 'Sparkle' },
  { name: 'smiley', label: 'Smiley' },
  { name: 'lightning', label: 'Bolt' },
  { name: 'heart', label: 'Heart' },
  { name: 'cloud', label: 'Cloud' },
  { name: 'moon', label: 'Crescent' },
  { name: 'ribbon', label: 'Ribbon' },
  { name: 'star', label: 'Star' },
  { name: 'arch', label: 'Arch' },
];

export const AssetsSection: React.FC<AssetsSectionProps> = ({ lang }) => {
  const t = COPY[lang].assets;
  const [shapeTint, setShapeTint] = useState<'warm' | 'subtle' | 'ink'>('warm');
  const [patternMode, setPatternMode] = useState<'subtle' | 'full'>('full');

  const getShapeStyle = () => {
    if (shapeTint === 'warm') return { stroke: '#FF5E3A', fill: '#FFF1ED', opacity: 1 };
    if (shapeTint === 'subtle') return { stroke: '#D61F69', fill: '#FFF1ED', opacity: 0.14 };
    return { stroke: '#2D1B22', fill: '#FFFFFF', opacity: 1 };
  };

  const shapeStyle = getShapeStyle();

  return (
    <section id="assets" className="py-20 sm:py-28 border-t border-[#FF5E3A]/10">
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

        {/* 4.1 Tactile Badges & Stickers */}
        <div className="mt-12 card-tactile">
          <div className="mb-7">
            <h3 className="text-xl font-black text-[#2D1B22]">{t.badgesTitle}</h3>
            <p className="text-sm text-[#6E555E] mt-1">{t.badgesDesc}</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {STICKERS.map((sticker) => (
              <div
                key={sticker}
                className="min-h-[124px] rounded-[20px] bg-[#FFF9F7] border border-[#FF5E3A]/15 flex items-center justify-center p-4 hover:-translate-y-1 transition-transform"
              >
                <TactileSticker type={sticker} size="sm" />
              </div>
            ))}
          </div>
        </div>

        {/* 4.2 Geometric & Organic 2D Shapes */}
        <div className="mt-8 card-tactile">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
            <div>
              <h3 className="text-xl font-black text-[#2D1B22]">{t.shapesTitle}</h3>
              <p className="text-sm text-[#6E555E] mt-1">{t.shapesDesc}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'warm', label: t.tintWarm },
                  { id: 'subtle', label: t.tintPeach },
                  { id: 'ink', label: t.tintInk },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setShapeTint(opt.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all ${
                    shapeTint === opt.id
                      ? 'bg-[#2D1B22] text-white'
                      : 'bg-[#FFF9F7] text-[#6E555E] border border-[#2D1B22]/10 hover:border-[#FF5E3A]/40'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {SHAPES.map((item) => (
              <div
                key={item.name}
                className="rounded-[20px] bg-[#FFF9F7] border border-[#2D1B22]/[0.07] py-6 px-4 flex flex-col items-center justify-center gap-3 hover:border-[#FF5E3A]/30 transition-colors"
              >
                <div style={{ opacity: shapeStyle.opacity }} className="transition-opacity">
                  <Shape2D
                    name={item.name}
                    size={50}
                    stroke={shapeStyle.stroke}
                    fill={shapeStyle.fill}
                  />
                </div>
                <span className="font-mono text-[11px] font-semibold text-[#6E555E]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 4.3 Retro-Pop Illustrative Pattern */}
        <div className="mt-8 card-tactile">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
            <div>
              <h3 className="text-xl font-black text-[#2D1B22]">{t.patternTitle}</h3>
              <p className="text-sm text-[#6E555E] mt-1">{t.patternDesc}</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPatternMode('subtle')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all ${
                  patternMode === 'subtle'
                    ? 'bg-[#2D1B22] text-white'
                    : 'bg-[#FFF9F7] text-[#6E555E] border border-[#2D1B22]/10'
                }`}
              >
                {t.patternSubtle}
              </button>
              <button
                type="button"
                onClick={() => setPatternMode('full')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all ${
                  patternMode === 'full'
                    ? 'bg-[#FF5E3A] text-white'
                    : 'bg-[#FFF9F7] text-[#6E555E] border border-[#2D1B22]/10'
                }`}
              >
                {t.patternFull}
              </button>
            </div>
          </div>

          <div className="relative rounded-[22px] bg-[#FFF9F7] border-2 border-[#FF5E3A]/15 p-8 sm:p-10 overflow-hidden">
            <div
              dir="ltr"
              className={`flex flex-wrap items-center justify-center gap-5 sm:gap-7 transition-opacity duration-300 select-none ${
                patternMode === 'subtle' ? 'opacity-10' : 'opacity-100'
              }`}
            >
              <span className="font-en font-black text-2xl sm:text-3xl text-[#FF5E3A] -rotate-3">
                HELLO
              </span>
              <Shape2D name="sparkle" size={38} stroke="#2D1B22" fill="#FF7A18" />
              <span className="px-4 py-1.5 rounded-full bg-brand-gradient text-white font-en font-black text-sm tracking-wide shadow-sticker border-2 border-[#2D1B22]">
                good vibes
              </span>
              <Shape2D name="smiley" size={42} stroke="#2D1B22" fill="#FFF1ED" />
              <span className="font-en font-black text-2xl sm:text-3xl text-[#D61F69] rotate-2">
                WOW!
              </span>
              <Shape2D name="lightning" size={38} stroke="#2D1B22" fill="#FF5E3A" />
              <span className="px-4 py-1.5 rounded-full bg-white text-[#2D1B22] font-en font-black text-sm border-2 border-[#2D1B22] shadow-sticker">
                share your love
              </span>
              <Shape2D name="heart" size={40} stroke="#2D1B22" fill="#FF3D54" />
              <span className="font-en font-black text-2xl sm:text-3xl text-[#2D1B22] -rotate-2">
                LOVE
              </span>
              <Shape2D name="flower" size={42} stroke="#2D1B22" fill="#FFF1ED" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
