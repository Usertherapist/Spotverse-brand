import React from 'react';
import { MapPin, Sparkles, HeartHandshake, MessageCircle, ShieldCheck } from 'lucide-react';
import { COPY, Lang } from '../data/brandData';

interface PhilosophySectionProps {
  lang: Lang;
}

const FEATURE_ICONS = [MapPin, Sparkles, HeartHandshake, MessageCircle, ShieldCheck];

export const PhilosophySection: React.FC<PhilosophySectionProps> = ({ lang }) => {
  const t = COPY[lang].philosophy;

  return (
    <section id="philosophy" className="py-20 sm:py-28 border-t border-[#FF5E3A]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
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

        {/* Core Metadata Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card-tactile md:col-span-2 flex flex-col justify-between gap-6">
            <div>
              <span className="inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FFF1ED] text-[#FF5E3A] mb-4">
                {t.coreTaglineLabel}
              </span>
              <p className="text-2xl sm:text-3xl font-black text-[#2D1B22] leading-snug">
                {t.coreTagline}
              </p>
            </div>
            <div className="pt-5 border-t border-[#FF5E3A]/10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6E555E]">
                {t.secondaryTaglineLabel}
              </span>
              <p className="mt-1 text-lg font-extrabold text-[#FF5E3A]">
                {t.secondaryTagline}
              </p>
            </div>
          </div>

          <div className="card-tactile flex flex-col justify-between bg-[#FFF1ED]/55">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#6E555E]">
                {t.originLabel}
              </span>
              <div className="mt-1 text-4xl font-black text-brand-gradient font-en">
                {t.originValue}
              </div>
            </div>
            <div className="mt-6 pt-5 border-t border-[#FF5E3A]/15">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF5E3A]">
                {t.conceptLabel}
              </span>
              <p className="mt-2 text-sm text-[#2D1B22]/85 leading-relaxed font-semibold">
                {t.conceptText}
              </p>
            </div>
          </div>
        </div>

        {/* 5 Product Storytelling Pillars */}
        <div className="mt-14">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#6E555E] mb-6">
            {t.featuresHeading}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {t.features.map((feat, idx) => {
              const Icon = FEATURE_ICONS[idx] || Sparkles;
              return (
                <div
                  key={feat.id}
                  className="bg-white rounded-[24px] p-6 border-2 border-[#2D1B22]/[0.07] shadow-[0_6px_0_rgba(45,27,34,0.05)] hover:-translate-y-0.5 transition-transform"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#FFF1ED] text-[#FF5E3A] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-extrabold text-[#2D1B22] text-base mb-1.5">
                    {feat.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#6E555E] leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
