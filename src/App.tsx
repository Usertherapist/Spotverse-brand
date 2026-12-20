import React, { useEffect, useState } from 'react';
import { ArrowUp, Check } from 'lucide-react';
import { COPY, Lang } from './data/brandData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PhilosophySection } from './components/PhilosophySection';
import { LogoSection } from './components/LogoSection';
import { ColorSection } from './components/ColorSection';
import { TypographyUiSection } from './components/TypographyUiSection';
import { PhotographySection } from './components/PhotographySection';
import { AssetsSection } from './components/AssetsSection';
import { SpotverseAppIcon } from './components/SpotverseLogo';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  }, [lang]);

  const handleCopy = (value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedValue(value);
    window.setTimeout(() => {
      setCopiedValue((curr) => (curr === value ? null : curr));
    }, 2000);
  };

  const t = COPY[lang];

  return (
    <div
      className={`min-h-screen bg-[#FFF9F7] text-[#2D1B22] ${
        lang === 'fa' ? 'font-fa' : 'font-en'
      }`}
    >
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'fa' : 'en'))}
      />

      <main>
        <HeroSection lang={lang} />
        <PhilosophySection lang={lang} />
        <LogoSection lang={lang} />
        <ColorSection lang={lang} onCopy={handleCopy} />
        <TypographyUiSection lang={lang} />
        <PhotographySection lang={lang} />
        <AssetsSection lang={lang} />
      </main>

      {/* Minimal Footer (Strictly No Contact Us Section) */}
      <footer className="border-t border-[#FF5E3A]/[0.12] bg-white py-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <SpotverseAppIcon variant="orange" size={32} />
            <span className="text-sm font-bold text-[#6E555E]">
              {t.footer.tagline}
            </span>
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF9F7] border border-[#FF5E3A]/20 text-xs font-extrabold text-[#2D1B22] hover:border-[#FF5E3A] hover:text-[#FF5E3A] transition-colors"
          >
            <span>{t.footer.top}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </footer>

      {/* Copy Toast */}
      {copiedValue && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#2D1B22] text-white text-xs font-extrabold shadow-[0_6px_0_rgba(45,27,34,0.22)]"
        >
          <span className="w-5 h-5 rounded-full bg-[#FF5E3A] flex items-center justify-center">
            <Check className="w-3 h-3 text-white" />
          </span>
          <span>{t.colors.copied}:</span>
          <span dir="ltr" className="font-mono text-[#FFF1ED]">
            {copiedValue.length > 28 ? `${copiedValue.slice(0, 28)}…` : copiedValue}
          </span>
        </div>
      )}
    </div>
  );
}
