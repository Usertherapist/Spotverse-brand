import React from 'react';
import { Copy } from 'lucide-react';
import {
  COPY,
  GRADIENT_CSS,
  Lang,
  NEUTRAL_COLORS,
  VARIATION_A_COLORS,
  VARIATION_B_STOPS,
  ColorToken,
} from '../data/brandData';

interface ColorSectionProps {
  lang: Lang;
  onCopy: (value: string) => void;
}

export const ColorSection: React.FC<ColorSectionProps> = ({ lang, onCopy }) => {
  const t = COPY[lang].colors;

  const renderSwatch = (color: ColorToken) => (
    <button
      key={color.hex}
      type="button"
      onClick={() => onCopy(color.hex)}
      className="group text-start rounded-[24px] bg-white border-2 border-[#2D1B22]/[0.08] shadow-[0_6px_0_rgba(45,27,34,0.05)] overflow-hidden hover:-translate-y-0.5 transition-all focus:outline-none"
    >
      <div
        className={`h-28 sm:h-32 w-full p-4 flex items-end justify-between ${
          color.border ? 'border-b border-[#2D1B22]/[0.08]' : ''
        }`}
        style={{ backgroundColor: color.hex }}
      >
        <span
          className={`font-mono text-xs font-bold px-2.5 py-1 rounded-full backdrop-blur-sm ${
            color.darkText
              ? 'bg-[#2D1B22]/10 text-[#2D1B22]'
              : 'bg-black/20 text-white'
          }`}
        >
          {color.hex}
        </span>
        <span
          className={`p-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity ${
            color.darkText
              ? 'bg-[#2D1B22]/10 text-[#2D1B22]'
              : 'bg-white/20 text-white'
          }`}
        >
          <Copy className="w-3.5 h-3.5" />
        </span>
      </div>
      <div className="p-5">
        <div className="font-extrabold text-[#2D1B22] text-sm sm:text-base">
          {color.name[lang]}
        </div>
        <div className="text-xs text-[#6E555E] mt-0.5">{color.role[lang]}</div>
        <div className="mt-3 font-mono text-[11px] text-[#6E555E]/80">
          RGB ({color.rgb})
        </div>
      </div>
    </button>
  );

  return (
    <section id="colors" className="py-20 sm:py-28 border-t border-[#FF5E3A]/10">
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

        {/* Variation A: Solid Warm Orange */}
        <div className="mt-12">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-5">
            <h3 className="text-xl font-black text-[#2D1B22]">{t.varATitle}</h3>
            <span className="text-xs font-bold text-[#6E555E]">{t.varASubtitle}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {VARIATION_A_COLORS.map(renderSwatch)}
          </div>
        </div>

        {/* Variation B: Modern Luxe Gradient */}
        <div className="mt-14">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-5">
            <h3 className="text-xl font-black text-[#2D1B22]">{t.varBTitle}</h3>
            <span className="text-xs font-bold text-[#6E555E]">{t.varBSubtitle}</span>
          </div>

          {/* Interactive Gradient Hero Banner */}
          <div className="rounded-[28px] p-7 sm:p-9 bg-brand-gradient text-white shadow-[0_8px_0_#A8144F] mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-white/80 mb-2">
                135° Modern Luxe Gradient
              </div>
              <code
                dir="ltr"
                className="block font-mono text-xs sm:text-sm bg-black/15 px-3.5 py-2 rounded-xl text-white/95"
              >
                {GRADIENT_CSS}
              </code>
            </div>
            <button
              type="button"
              onClick={() => onCopy(GRADIENT_CSS)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white text-[#D61F69] font-extrabold text-sm shadow-[0_4px_0_rgba(0,0,0,0.18)] active:translate-y-0.5 transition-all shrink-0"
            >
              <Copy className="w-4 h-4" />
              <span>{t.copyGradient}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {VARIATION_B_STOPS.map(renderSwatch)}
          </div>
        </div>

        {/* Neutrals & Light Surfaces */}
        <div className="mt-14">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-5">
            <h3 className="text-xl font-black text-[#2D1B22]">{t.neutralsTitle}</h3>
            <span className="text-xs font-bold text-[#6E555E]">
              {t.neutralsSubtitle}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {NEUTRAL_COLORS.map(renderSwatch)}
          </div>
        </div>
      </div>
    </section>
  );
};
