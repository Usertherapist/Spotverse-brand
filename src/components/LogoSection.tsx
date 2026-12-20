import React, { useState } from 'react';
import { Download } from 'lucide-react';
import {
  SpotverseAppIcon,
  SpotverseMark,
  buildSpotverseSvgDownload,
} from './SpotverseLogo';
import { COPY, Lang } from '../data/brandData';

interface LogoSectionProps {
  lang: Lang;
}

type LogoTab = 'solid' | 'gradient' | 'grid' | 'anatomy';

export const LogoSection: React.FC<LogoSectionProps> = ({ lang }) => {
  const t = COPY[lang].logo;
  const [activeTab, setActiveTab] = useState<LogoTab>('gradient');

  const handleDownloadSvg = () => {
    const variant = activeTab === 'solid' ? 'orange' : 'gradient';
    const svg = buildSpotverseSvgDownload(variant);
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `spotverse-logo-${variant}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabs: { id: LogoTab; label: string }[] = [
    { id: 'solid', label: t.tabs.solid },
    { id: 'gradient', label: t.tabs.gradient },
    { id: 'grid', label: t.tabs.grid },
    { id: 'anatomy', label: t.tabs.anatomy },
  ];

  return (
    <section id="logo" className="py-20 sm:py-28 border-t border-[#FF5E3A]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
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

          <button
            type="button"
            onClick={handleDownloadSvg}
            className="btn-tactile-peach shrink-0"
          >
            <Download className="w-5 h-5" />
            <span>{t.downloadSvg}</span>
          </button>
        </div>

        {/* Interactive Logo Stage */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 card-tactile flex flex-col justify-between">
            {/* Tab Switcher */}
            <div className="flex flex-wrap gap-2 mb-8">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-extrabold transition-all ${
                      isActive
                        ? 'bg-[#2D1B22] text-white shadow-[0_3px_0_rgba(45,27,34,0.25)]'
                        : 'bg-[#FFF9F7] text-[#6E555E] border border-[#2D1B22]/10 hover:border-[#FF5E3A]/40 hover:text-[#2D1B22]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Stage Canvas */}
            <div className="relative min-h-[300px] sm:min-h-[340px] rounded-[22px] bg-[#FFF9F7] border-2 border-dashed border-[#FF5E3A]/20 flex items-center justify-center p-8 overflow-hidden">
              {activeTab === 'solid' && (
                <div className="flex flex-col items-center gap-5">
                  <SpotverseAppIcon
                    variant="orange"
                    size={168}
                    className="drop-shadow-[0_16px_28px_rgba(255,94,58,0.26)]"
                  />
                  <span className="font-mono text-xs font-semibold text-[#6E555E] bg-white px-3 py-1 rounded-full border border-[#FF5E3A]/15">
                    #FF5E3A · Solid Warm Orange
                  </span>
                </div>
              )}

              {activeTab === 'gradient' && (
                <div className="flex flex-col items-center gap-5">
                  <SpotverseAppIcon
                    variant="gradient"
                    size={168}
                    className="drop-shadow-[0_16px_28px_rgba(214,31,105,0.24)]"
                  />
                  <span className="font-mono text-xs font-semibold text-[#6E555E] bg-white px-3 py-1 rounded-full border border-[#D61F69]/15">
                    #FF7A18 → #FF3D54 → #D61F69
                  </span>
                </div>
              )}

              {activeTab === 'grid' && (
                <div className="flex flex-col items-center gap-4 w-full">
                  <img
                    src="/images/logo-grid.jpg"
                    alt="Spotverse Geometric Logo Construction Grid"
                    className="max-h-[270px] w-auto rounded-2xl mix-blend-multiply select-none"
                  />
                  <span className="font-mono text-xs font-semibold text-[#6E555E]">
                    Original 2023 Geometric Construction Grid
                  </span>
                </div>
              )}

              {activeTab === 'anatomy' && (
                <div className="relative flex items-center justify-center w-full py-4">
                  {/* Subtle concentric portal rings */}
                  <div className="absolute w-64 h-64 rounded-full border border-dashed border-[#FF5E3A]/25" />
                  <div className="absolute w-44 h-44 rounded-full border border-dashed border-[#D61F69]/30" />

                  <div className="relative z-10 flex items-center justify-center">
                    <SpotverseMark variant="gradient" size={185} />
                  </div>

                  {/* Callout Tags */}
                  <div
                    dir="ltr"
                    className="hidden sm:flex items-center gap-2 absolute top-4 left-4 bg-white px-3 py-1.5 rounded-full border border-[#FF5E3A]/25 shadow-sm text-[11px] font-extrabold text-[#2D1B22]"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#FF7A18]" />
                    <span>Arrow A · Person 1</span>
                  </div>
                  <div
                    dir="ltr"
                    className="hidden sm:flex items-center gap-2 absolute top-4 right-4 bg-white px-3 py-1.5 rounded-full border border-[#D61F69]/25 shadow-sm text-[11px] font-extrabold text-[#2D1B22]"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#D61F69]" />
                    <span>Arrow B · Person 2</span>
                  </div>
                  <div
                    dir="ltr"
                    className="hidden sm:flex items-center gap-2 absolute bottom-3 bg-white px-3.5 py-1.5 rounded-full border border-[#FF5E3A]/30 shadow-sm text-[11px] font-extrabold text-[#FF5E3A]"
                  >
                    <span>Location Pin · Teleport Portal</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Metaphor Explanation Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="card-tactile flex-1 flex flex-col justify-center">
              <div className="w-10 h-10 rounded-2xl bg-[#FFF1ED] text-[#FF5E3A] font-black font-en flex items-center justify-center mb-4">
                01
              </div>
              <h3 className="text-xl font-black text-[#2D1B22] mb-2">
                {t.metaphor1Title}
              </h3>
              <p className="text-sm sm:text-base text-[#6E555E] leading-relaxed">
                {t.metaphor1Desc}
              </p>
            </div>

            <div className="card-tactile flex-1 flex flex-col justify-center">
              <div className="w-10 h-10 rounded-2xl bg-brand-gradient text-white font-black font-en flex items-center justify-center mb-4">
                02
              </div>
              <h3 className="text-xl font-black text-[#2D1B22] mb-2">
                {t.metaphor2Title}
              </h3>
              <p className="text-sm sm:text-base text-[#6E555E] leading-relaxed">
                {t.metaphor2Desc}
              </p>
            </div>
          </div>
        </div>

        {/* Surface Applications */}
        <div className="mt-10">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#6E555E] mb-4">
            {t.surfacesTitle}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {t.surfaces.map((surf, i) => {
              const isDarkBg = surf.bg === '#1F161A';
              const isOrangeBg = surf.bg === '#FF5E3A';
              return (
                <div
                  key={surf.bg}
                  className="rounded-[22px] p-6 border-2 border-[#2D1B22]/[0.08] flex flex-col items-center justify-center gap-4"
                  style={{ backgroundColor: surf.bg }}
                >
                  {isOrangeBg ? (
                    <SpotverseMark variant="white" size={56} />
                  ) : isDarkBg ? (
                    <SpotverseAppIcon variant="gradient" size={60} />
                  ) : i === 0 ? (
                    <SpotverseAppIcon variant="orange" size={60} />
                  ) : (
                    <SpotverseAppIcon variant="gradient" size={60} />
                  )}
                  <span
                    className={`text-xs font-extrabold ${
                      isDarkBg || isOrangeBg ? 'text-white/90' : 'text-[#6E555E]'
                    }`}
                  >
                    {surf.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
