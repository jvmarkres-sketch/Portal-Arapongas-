import {useState} from 'react';
import {Menu, Pause, Play, X} from 'lucide-react';
import {BRAND_LOGO_URL} from '../data/portalData';

interface TopNavProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
}

const NAV_LINKS = [
  {href: '#inicio', label: 'Início'},
  {href: '#noticias', label: 'Notícias'},
  {href: '#servicos', label: 'Serviços'},
  {href: '#programacao', label: 'Programação'},
  {href: '#clube', label: 'Clube do Ouvinte'},
];

export function TopNav({isPlaying, onTogglePlay}: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="bg-gradient-to-r from-[#101b4b] via-[#172665] to-[#1e2d78] text-white border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-3 sm:gap-6 lg:gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#inicio"
          className="flex items-center min-w-0 shrink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffd447] rounded-md"
        >
          {logoError ? (
            <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-white truncate">
              Portal Arapongas
            </span>
          ) : (
            <img
              src={BRAND_LOGO_URL}
              alt="Portal Arapongas"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-8 max-w-[155px] sm:max-w-none sm:h-10 lg:h-11 w-auto object-contain object-left"
            />
          )}
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-sm font-semibold text-white/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-[#ffd447] hover:border-[#ffd447] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffd447]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onTogglePlay}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#ffd447] text-[#101b4b] text-xs font-extrabold tracking-tight hover:bg-[#ffe073] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-h-[40px]"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>Pausar Rádio</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>Ouvir ao Vivo</span>
              </>
            )}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Navegação móvel"
          className="lg:hidden border-t border-white/10 bg-[#0d163d] px-4 py-3 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-semibold text-white/90 hover:bg-white/10 hover:text-[#ffd447] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
