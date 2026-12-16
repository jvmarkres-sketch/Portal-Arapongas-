import {useEffect, useState} from 'react';
import {Check, Copy, Share2, X} from 'lucide-react';
import {
  ASSETS_BASE,
  BRAND_LOGO_URL,
  GALLERY_PHOTOS,
  HOROSCOPE_SIGNS,
  type GalleryPhoto,
} from '../data/portalData';
import {ResilientImage} from './ResilientImage';

const PUBLIC_SHARE_URL = 'https://ais-pre-e2w6h3kzjqmbii6mikysok-784772728432.us-west2.run.app';

export function GalleryAndHoroscopeSection() {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [selectedSign, setSelectedSign] = useState(HOROSCOPE_SIGNS[0].key);
  const [footerLogoError, setFooterLogoError] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const currentSign =
    HOROSCOPE_SIGNS.find((s) => s.key === selectedSign) ?? HOROSCOPE_SIGNS[0];

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setSelectedPhoto(null);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      {/* Galeria Portal Arapongas */}
      <section id="galeria" className="py-12 sm:py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="mb-7">
            <p className="text-xs font-bold tracking-wider text-[#d52e7b] uppercase mb-1.5">
              Imagens da nossa sintonia
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#101b4b] tracking-tight">
              Galeria Portal Arapongas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {GALLERY_PHOTOS.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelectedPhoto(photo)}
                className="group relative aspect-[16/10] md:aspect-[4/3] rounded-2xl overflow-hidden bg-[#101b4b] text-left shadow-sm hover:shadow-md transition-shadow cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101b4b]"
              >
                <ResilientImage
                  src={photo.image}
                  alt={photo.alt}
                  fallbackTitle={photo.title}
                  className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                    photo.id === 'ouvinte' ? 'object-[center_22%]' : 'object-center'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080f30]/90 via-[#080f30]/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <strong className="block font-display font-bold text-lg text-white">
                    {photo.title}
                  </strong>
                  <span className="block text-xs text-white/85 mt-1 leading-snug">
                    {photo.caption}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Lightbox */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          className="fixed inset-0 z-50 bg-[#080f30]/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#080f30] aspect-[4/3] sm:aspect-video max-h-[65vh]">
              <ResilientImage
                src={selectedPhoto.image}
                alt={selectedPhoto.alt}
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                aria-label="Fechar foto"
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#080f30]/80 text-white hover:bg-[#080f30] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display font-bold text-lg text-[#101b4b]">
                  {selectedPhoto.title}
                </h3>
                <p className="text-sm text-slate-600">{selectedPhoto.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="px-4 py-2 rounded-lg bg-[#101b4b] text-white text-xs font-bold hover:bg-[#1a2c75] cursor-pointer shrink-0"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Horóscopo & Identidade Local */}
      <section id="horoscopo" className="py-12 sm:py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#d52e7b] uppercase mb-1">
                  Um momento para você
                </p>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#101b4b]">
                  Horóscopo do dia
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <label
                  htmlFor="horoscope-sign"
                  className="text-xs font-bold text-slate-600 whitespace-nowrap"
                >
                  Escolha seu signo:
                </label>
                <select
                  id="horoscope-sign"
                  value={selectedSign}
                  onChange={(e) => setSelectedSign(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 bg-[#f6f7fc] text-sm font-semibold text-[#101b4b] focus:outline-none focus:border-[#101b4b] cursor-pointer"
                >
                  {HOROSCOPE_SIGNS.map((sign) => (
                    <option key={sign.key} value={sign.key}>
                      {sign.symbol} {sign.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rounded-xl bg-[#f4f5ff] border border-indigo-100 p-5 sm:p-6">
              <div className="flex items-center gap-2 text-xs font-bold text-[#101b4b] mb-2">
                <span>
                  {currentSign.symbol} {currentSign.name}
                </span>
                <span className="text-slate-400" aria-hidden="true">
                  ·
                </span>
                <span className="font-normal text-slate-600">{currentSign.dates}</span>
              </div>
              <p className="text-sm sm:text-base text-[#2b3454] leading-relaxed">
                {currentSign.text}
              </p>
            </div>

            <p className="text-xs text-slate-500 mt-3">
              Conteúdo recreativo e de entretenimento. Não substitui orientações profissionais.
            </p>
          </div>

          {/* Feature Identity Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
              <ResilientImage
                src={`${ASSETS_BASE}/arapongas-aerea-1.jpg`}
                alt="Vista aérea de Arapongas"
                fallbackTitle="Arapongas, orgulho da nossa gente"
                className="w-full aspect-[16/10] sm:aspect-auto sm:h-60 object-cover object-center"
              />
              <div className="p-6">
                <span className="block text-xs font-bold text-[#d52e7b] mb-1.5">
                  Nossa cidade
                </span>
                <h3 className="font-display font-bold text-xl text-[#101b4b] mb-2">
                  Arapongas, orgulho da nossa gente
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Um portal e uma rádio feitos para valorizar a comunidade, informar com agilidade e aproximar pessoas.
                </p>
              </div>
            </article>

            <article className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
              <ResilientImage
                src={`${ASSETS_BASE}/arapongas-aerea-2.jpg`}
                alt="Centro de Arapongas"
                fallbackTitle="Conectada com você"
                className="w-full aspect-[16/10] sm:aspect-auto sm:h-60 object-cover object-center"
              />
              <div className="p-6">
                <span className="block text-xs font-bold text-[#d52e7b] mb-1.5">
                  Nossa identidade
                </span>
                <h3 className="font-display font-bold text-xl text-[#101b4b] mb-2">
                  Conectada com você
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Música, notícias locais, serviços públicos essenciais e a participação de quem vive nossa cidade todos os dias.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="bg-[#090f30] text-white py-10 border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              {footerLogoError ? (
                <span className="font-display font-extrabold text-xl text-white">
                  Portal Arapongas
                </span>
              ) : (
                <img
                  src={BRAND_LOGO_URL}
                  alt="Rádio Web Portal Arapongas"
                  referrerPolicy="no-referrer"
                  onError={() => setFooterLogoError(true)}
                  className="h-10 w-auto object-contain"
                />
              )}
              <p className="text-xs text-[#b5c0e7] max-w-md leading-relaxed">
                Informação, serviços e música para Arapongas e região. Conectada com você todos os dias.
              </p>
            </div>

            <nav
              aria-label="Links do rodapé"
              className="flex flex-wrap items-center gap-6 text-xs font-semibold text-white/80"
            >
              <a href="#inicio" className="hover:text-[#ffd447] transition-colors">
                Início
              </a>
              <a href="#noticias" className="hover:text-[#ffd447] transition-colors">
                Notícias
              </a>
              <a href="#servicos" className="hover:text-[#ffd447] transition-colors">
                Serviços
              </a>
              <a href="#programacao" className="hover:text-[#ffd447] transition-colors">
                Programação
              </a>
              <a href="#clube" className="hover:text-[#ffd447] transition-colors">
                Clube do Ouvinte
              </a>
            </nav>
          </div>

          {/* Share / Copy Link Bar */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#ffd447] mb-1">
                Divulgue o Portal Arapongas
              </div>
              <div className="text-xs text-[#cbd8ff] truncate font-mono">
                {PUBLIC_SHARE_URL}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(PUBLIC_SHARE_URL);
                    setLinkCopied(true);
                    window.setTimeout(() => setLinkCopied(false), 2200);
                  } catch {
                    setLinkCopied(false);
                  }
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#ffd447] text-[#101b4b] text-xs font-extrabold hover:bg-[#ffe073] transition-colors cursor-pointer whitespace-nowrap"
              >
                {linkCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Link copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copiar link</span>
                  </>
                )}
              </button>

              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `Acesse o Portal Arapongas — Rádio ao vivo, notícias locais e serviços da nossa cidade: ${PUBLIC_SHARE_URL}`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/25 bg-white/10 text-white text-xs font-bold hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                <Share2 className="w-3.5 h-3.5 text-[#ffd447]" aria-hidden="true" />
                <span>Divulgar no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
