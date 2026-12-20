import React from 'react';
import { SpotverseAppIcon } from './SpotverseLogo';
import { COPY, Lang } from '../data/brandData';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang }) => {
  const t = COPY[lang].nav;

  const links = [
    { href: '#philosophy', label: t.philosophy },
    { href: '#logo', label: t.logo },
    { href: '#colors', label: t.colors },
    { href: '#ui-type', label: t.uiType },
    { href: '#photography', label: t.photography },
    { href: '#assets', label: t.assets },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FFF9F7]/85 backdrop-blur-md border-b border-[#FF5E3A]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <SpotverseAppIcon
            variant="gradient"
            size={36}
            className="transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex items-baseline gap-2">
            <span className="font-en font-black text-xl tracking-tight text-[#2D1B22]">
              Spotverse
            </span>
            <span className="hidden sm:inline-block text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FFF1ED] text-[#FF5E3A]">
              2023
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-2 rounded-xl text-sm font-bold text-[#6E555E] hover:text-[#FF5E3A] hover:bg-[#FFF1ED]/80 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onToggleLang}
          aria-label="Toggle language"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border-2 border-[#FF5E3A]/20 text-xs font-extrabold text-[#2D1B22] hover:border-[#FF5E3A] transition-all active:translate-y-0.5 shadow-[0_3px_0_rgba(255,94,58,0.14)]"
        >
          <span className={lang === 'en' ? 'text-[#FF5E3A]' : 'text-[#6E555E]'}>EN</span>
          <span className="text-[#2D1B22]/25">/</span>
          <span className={lang === 'fa' ? 'text-[#FF5E3A] font-fa' : 'text-[#6E555E] font-fa'}>
            فارسی
          </span>
        </button>
      </div>
    </header>
  );
};
