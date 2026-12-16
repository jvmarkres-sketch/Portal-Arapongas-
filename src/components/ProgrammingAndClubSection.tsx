import {type FormEvent, useEffect, useState} from 'react';
import {MessageCircle, Music, X} from 'lucide-react';
import {ASSETS_BASE, SHOWS, type ShowItem} from '../data/portalData';
import {ResilientImage} from './ResilientImage';

interface ListenerRequest {
  id: string;
  name: string;
  neighborhood: string;
  message: string;
  time: string;
}

const STORAGE_KEY = 'portal_arapongas_mural_v1';

const INITIAL_MURAL: ListenerRequest[] = [
  {
    id: 'init-1',
    name: 'Mariana Souza',
    neighborhood: 'Jardim Primavera',
    message: 'Bom dia João Vitor! Manda um abraço para o pessoal do comércio no centro.',
    time: 'Hoje',
  },
  {
    id: 'init-2',
    name: 'Carlos Eduardo',
    neighborhood: 'Conjunto Flamingos',
    message: 'Ligado na Portal Arapongas acompanhando as notícias da cidade!',
    time: 'Hoje',
  },
];

export function ProgrammingAndClubSection() {
  const [selectedShow, setSelectedShow] = useState<ShowItem | null>(null);
  const [listenerName, setListenerName] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [requestText, setRequestText] = useState('');
  const [formNotice, setFormNotice] = useState('');
  const [mural, setMural] = useState<ListenerRequest[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_MURAL;
  });

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setSelectedShow(null);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  function handleSubmitRequest(e: FormEvent) {
    e.preventDefault();
    const cleanName = listenerName.trim();
    const cleanMsg = requestText.trim();
    if (!cleanName || !cleanMsg) {
      setFormNotice('Preencha seu nome e o pedido ou recado.');
      return;
    }

    const entry: ListenerRequest = {
      id: `${Date.now()}`,
      name: cleanName,
      neighborhood: neighborhood.trim() || 'Arapongas',
      message: cleanMsg,
      time: new Date().toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'}),
    };

    const next = [entry, ...mural].slice(0, 4);
    setMural(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }

    setListenerName('');
    setNeighborhood('');
    setRequestText('');
    setFormNotice('Seu recado foi registrado no mural e está pronto para envio no WhatsApp.');
  }

  const whatsappUrl = (() => {
    const custom =
      listenerName.trim() || requestText.trim()
        ? `Olá, Rádio Web Portal Arapongas! Aqui é ${listenerName.trim() || 'um ouvinte'} (${neighborhood.trim() || 'Arapongas'}). ${requestText.trim() || 'Quero participar do Clube do Ouvinte!'}`
        : 'Olá, Rádio Web Portal Arapongas! Quero participar do Clube do Ouvinte.';
    return `https://wa.me/?text=${encodeURIComponent(custom)}`;
  })();

  return (
    <>
      {/* Grade de Programação */}
      <section id="programacao" className="py-12 sm:py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#d52e7b] uppercase mb-1.5">
                Nossa grade de programação
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#101b4b] tracking-tight">
                Tem sempre um programa na sua sintonia
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Clique em um programa para ver os detalhes da atração.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SHOWS.map((show) => (
              <button
                key={show.id}
                type="button"
                onClick={() => setSelectedShow(show)}
                className="group relative aspect-[16/10] sm:aspect-[4/3] lg:aspect-[1.2/1] rounded-2xl overflow-hidden bg-[#101b4b] text-left shadow-sm hover:shadow-md transition-shadow cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101b4b]"
              >
                <ResilientImage
                  src={show.image}
                  alt={show.alt}
                  fallbackTitle={show.title}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080f30]/95 via-[#080f30]/55 to-transparent" />
                <div className="relative z-10 h-full p-4 flex flex-col justify-end text-white">
                  <span className="text-[11px] font-bold text-[#ffd447] mb-1">
                    {show.category}
                  </span>
                  <h3 className="font-display font-extrabold text-lg leading-tight text-white mb-1">
                    {show.title}
                  </h3>
                  <p className="text-xs text-white/85 line-clamp-2 leading-snug">
                    {show.description}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <p className="text-xs text-slate-500 mt-4">
            Os horários e dias de cada atração podem ser ajustados pela equipe da Rádio Web Portal Arapongas.
          </p>
        </div>
      </section>

      {/* Show Details Modal */}
      {selectedShow && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="show-modal-title"
          className="fixed inset-0 z-50 bg-[#080f30]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedShow(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-[#101b4b]">
              <ResilientImage
                src={selectedShow.image}
                alt={selectedShow.alt}
                className="w-full h-full object-cover object-center"
              />
              <button
                type="button"
                aria-label="Fechar detalhes do programa"
                onClick={() => setSelectedShow(null)}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#080f30]/80 text-white hover:bg-[#080f30] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="font-bold text-[#d52e7b]">{selectedShow.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedShow.schedule}</span>
              </div>
              <h3
                id="show-modal-title"
                className="font-display font-extrabold text-2xl text-[#101b4b]"
              >
                {selectedShow.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {selectedShow.description}
              </p>
              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedShow(null)}
                  className="px-4 py-2 rounded-lg bg-[#101b4b] text-white text-xs font-bold hover:bg-[#1a2c75] cursor-pointer"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Clube do Ouvinte com João Vitor */}
      <section id="clube" className="py-12 sm:py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-gradient-to-br from-[#0d1745] via-[#132668] to-[#173d87] text-white p-6 sm:p-10 shadow-[0_18px_44px_rgba(13,23,69,0.2)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Poster */}
              <div className="lg:col-span-5 flex justify-center">
                <ResilientImage
                  src={`${ASSETS_BASE}/clube-do-ouvinte-joao-vitor.png`}
                  alt="Cartaz oficial do Clube do Ouvinte com João Vitor"
                  fallbackTitle="Clube do Ouvinte com João Vitor"
                  className="w-full max-w-[260px] sm:max-w-[340px] lg:max-w-[360px] max-h-[340px] sm:max-h-[430px] rounded-2xl object-contain"
                />
              </div>

              {/* Content & Interactive Participation Form */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#ffd447] uppercase mb-2">
                    A voz de quem está com a gente
                  </p>
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white leading-tight mb-3">
                    Clube do Ouvinte com João Vitor
                  </h2>
                  <p className="text-sm sm:text-base text-[#d3ddff] leading-relaxed">
                    Um espaço para mandar seu alô, pedir sua música, contar sua história e participar da programação da Rádio Web Portal Arapongas. Aqui, o ouvinte faz parte da equipe.
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <ResilientImage
                    src={`${ASSETS_BASE}/joao-vitor.jpg`}
                    alt="Apresentador João Vitor"
                    fallbackTitle="João Vitor"
                    className="w-16 h-16 rounded-full object-cover object-top border-2 border-[#ffd447] shrink-0"
                  />
                  <div>
                    <div className="font-display font-bold text-lg text-white">João Vitor</div>
                    <div className="text-xs text-[#c5d1fa]">
                      Apresentador · Clube do Ouvinte
                    </div>
                  </div>
                </div>

                {/* Interactive Shout-out / Song Request Form */}
                <form
                  onSubmit={handleSubmitRequest}
                  className="rounded-2xl bg-white/10 border border-white/15 p-5 space-y-4"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <Music className="w-4 h-4 text-[#ffd447]" aria-hidden="true" />
                    <span>Peça sua música ou mande seu alô</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={listenerName}
                      onChange={(e) => setListenerName(e.target.value)}
                      placeholder="Seu nome"
                      aria-label="Seu nome"
                      className="px-3.5 py-2.5 rounded-xl bg-[#080f30]/60 border border-white/20 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#ffd447]"
                    />
                    <input
                      type="text"
                      value={neighborhood}
                      onChange={(e) => setNeighborhood(e.target.value)}
                      placeholder="Bairro em Arapongas (opcional)"
                      aria-label="Bairro em Arapongas"
                      className="px-3.5 py-2.5 rounded-xl bg-[#080f30]/60 border border-white/20 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#ffd447]"
                    />
                  </div>

                  <textarea
                    rows={2}
                    value={requestText}
                    onChange={(e) => setRequestText(e.target.value)}
                    placeholder="Qual música você quer ouvir ou para quem vai o seu alô?"
                    aria-label="Mensagem ou pedido musical"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#080f30]/60 border border-white/20 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#ffd447]"
                  />

                  {formNotice && (
                    <p className="text-xs text-[#ffd447]" role="status">
                      {formNotice}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-lg bg-[#ffd447] text-[#101b4b] text-xs font-extrabold hover:bg-[#ffe073] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Publicar no mural
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/30 bg-white/10 text-white text-xs font-bold hover:bg-white/20 transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 text-[#ffd447]" aria-hidden="true" />
                      <span>Enviar pelo WhatsApp</span>
                    </a>
                  </div>
                </form>

                {/* Recent Listener Mural */}
                <div className="space-y-2.5 pt-2">
                  <div className="text-xs font-semibold text-[#c5d1fa]">
                    Últimos recados no Clube
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {mural.slice(0, 2).map((entry) => (
                      <div
                        key={entry.id}
                        className="rounded-xl bg-[#080f30]/45 border border-white/10 p-3.5 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2 text-[#ffd447] font-bold mb-1">
                          <span className="truncate">
                            {entry.name} · {entry.neighborhood}
                          </span>
                          <span className="text-white/55 font-normal shrink-0 tabular-nums">
                            {entry.time}
                          </span>
                        </div>
                        <p className="text-white/90 leading-relaxed line-clamp-2">
                          {entry.message}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
