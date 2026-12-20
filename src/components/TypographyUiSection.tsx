import React, { useState } from 'react';
import { Sparkles, MapPin, Heart, ShieldCheck } from 'lucide-react';
import { COPY, Lang } from '../data/brandData';

interface TypographyUiSectionProps {
  lang: Lang;
}

export const TypographyUiSection: React.FC<TypographyUiSectionProps> = ({ lang }) => {
  const t = COPY[lang].uiType;
  const [pressCount, setPressCount] = useState(0);

  return (
    <section id="ui-type" className="py-20 sm:py-28 border-t border-[#FF5E3A]/10">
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

        {/* Typography Specimens */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card-tactile" dir="ltr">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FFF1ED] text-[#FF5E3A]">
                English · LTR
              </span>
              <span className="font-mono text-xs text-[#6E555E]">700 / 800 / 900</span>
            </div>
            <div className="font-en text-4xl sm:text-5xl font-black text-[#2D1B22] tracking-tight leading-tight">
              {t.enSpecimen}
            </div>
            <p className="mt-4 font-en text-sm text-[#6E555E]">
              Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz · 0123456789
            </p>
            <div className="mt-6 pt-5 border-t border-[#FF5E3A]/10 flex flex-wrap items-center justify-between gap-2">
              <span className="font-en font-extrabold text-sm text-[#2D1B22]">
                {t.enFontName}
              </span>
              <span className="text-xs text-[#6E555E]">{t.enFontRole}</span>
            </div>
          </div>

          <div className="card-tactile" dir="rtl">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#FFF1ED] text-[#FF5E3A] font-fa">
                فارسی · RTL
              </span>
              <span className="font-mono text-xs text-[#6E555E]" dir="ltr">
                Bold / ExtraBold
              </span>
            </div>
            <div className="font-fa text-3xl sm:text-4xl font-black text-[#2D1B22] leading-snug">
              {t.faSpecimen}
            </div>
            <p className="mt-4 font-fa text-sm text-[#6E555E]">
              ا ب پ ت ث ج چ ح خ د ذ ر ز ژ س ش ص ض ط ظ ع غ ف ق ک گ ل م ن و ه ی · ۰۱۲۳۴۵۶۷۸۹
            </p>
            <div className="mt-6 pt-5 border-t border-[#FF5E3A]/10 flex flex-wrap items-center justify-between gap-2">
              <span className="font-fa font-extrabold text-sm text-[#2D1B22]">
                {t.faFontName}
              </span>
              <span className="font-fa text-xs text-[#6E555E]">{t.faFontRole}</span>
            </div>
          </div>
        </div>

        {/* Interactive 64px Tactile UI Kit */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 card-tactile flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="text-xl font-black text-[#2D1B22]">{t.tactileTitle}</h3>
                {pressCount > 0 && (
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-[#FFF1ED] text-[#FF5E3A]">
                    {pressCount}× pressed
                  </span>
                )}
              </div>
              <p className="text-sm text-[#6E555E] mb-8">{t.tactileHint}</p>

              {/* 4 Tactile 64px Button Variants */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <button
                  type="button"
                  onClick={() => setPressCount((c) => c + 1)}
                  className="btn-tactile-orange w-full"
                >
                  <MapPin className="w-5 h-5" />
                  <span>{t.btnPrimary}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPressCount((c) => c + 1)}
                  className="btn-tactile-gradient w-full"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>{t.btnGradient}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPressCount((c) => c + 1)}
                  className="btn-tactile-peach w-full"
                >
                  <Heart className="w-5 h-5" />
                  <span>{t.btnPeach}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPressCount((c) => c + 1)}
                  className="btn-tactile-light w-full"
                >
                  <ShieldCheck className="w-5 h-5 text-[#FF5E3A]" />
                  <span>{t.btnLight}</span>
                </button>
              </div>
            </div>

            {/* Component Spec Strip */}
            <div className="mt-9 pt-6 border-t border-[#FF5E3A]/10">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#6E555E] mb-3">
                {t.specsLabel}
              </div>
              <div className="flex flex-wrap gap-2">
                {t.specs.map((spec) => (
                  <span
                    key={spec}
                    dir="ltr"
                    className="font-mono text-xs font-semibold px-3 py-1.5 rounded-xl bg-[#FFF9F7] text-[#2D1B22] border border-[#FF5E3A]/15"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Live Tactile Card UI Preview */}
          <div className="lg:col-span-5 card-tactile bg-[#FFF1ED]/60 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#FF5E3A]/20 text-xs font-extrabold text-[#FF5E3A] mb-5">
                <span className="w-2 h-2 rounded-full bg-[#FF5E3A]" />
                <span>{t.cardDemoTag}</span>
              </div>

              <div className="rounded-[24px] bg-white p-6 border-2 border-[#FF5E3A]/15 shadow-[0_8px_0_rgba(255,94,58,0.12)]">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand-gradient text-white flex items-center justify-center shadow-[0_4px_0_#A8144F]">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#FFF1ED] text-[#D61F69]">
                    Spot Match
                  </span>
                </div>
                <h4 className="text-xl font-black text-[#2D1B22] mb-1.5">
                  {t.cardDemoTitle}
                </h4>
                <p className="text-sm text-[#6E555E] leading-relaxed mb-6">
                  {t.cardDemoDesc}
                </p>
                <button
                  type="button"
                  onClick={() => setPressCount((c) => c + 1)}
                  className="btn-tactile-orange w-full"
                >
                  {t.cardDemoCta}
                </button>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between text-xs font-mono text-[#6E555E]">
              <span>padding: 28px–40px</span>
              <span>radius: 28px</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
