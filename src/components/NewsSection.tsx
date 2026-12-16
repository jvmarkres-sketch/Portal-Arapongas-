import {useCallback, useEffect, useMemo, useState} from 'react';
import {ExternalLink, RefreshCw, Search} from 'lucide-react';

type NewsCategory = 'todas' | 'arapongas' | 'prefeitura' | 'regiao' | 'entretenimento';

interface NewsItem {
  id: string;
  title: string;
  link: string;
  pubDate: string;
  source: string;
  description: string;
  category: Exclude<NewsCategory, 'todas'>;
  categoryLabel: string;
}

const QUERY_CONFIG: Array<{
  category: Exclude<NewsCategory, 'todas'>;
  categoryLabel: string;
  query: string;
}> = [
  {
    category: 'arapongas',
    categoryLabel: 'Arapongas',
    query: 'Arapongas Paraná',
  },
  {
    category: 'prefeitura',
    categoryLabel: 'Prefeitura',
    query: 'site:arapongas.atende.net Arapongas',
  },
  {
    category: 'regiao',
    categoryLabel: 'Região',
    query: 'Apucarana OR Rolândia OR Sabáudia Paraná',
  },
  {
    category: 'entretenimento',
    categoryLabel: 'Entretenimento',
    query: '(famosos OR música OR cultura) Brasil',
  },
];

const FILTER_TABS: Array<{key: NewsCategory; label: string}> = [
  {key: 'todas', label: 'Todas'},
  {key: 'arapongas', label: 'Arapongas'},
  {key: 'prefeitura', label: 'Prefeitura'},
  {key: 'regiao', label: 'Região'},
  {key: 'entretenimento', label: 'Entretenimento'},
];

function formatRelativeDate(raw: string): string {
  if (!raw) return 'Hoje';
  const dt = new Date(raw);
  if (Number.isNaN(dt.getTime())) return 'Recente';
  return dt.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function NewsSection() {
  const [items, setItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [category, setCategory] = useState<NewsCategory>('todas');
  const [searchTerm, setSearchTerm] = useState('');
  const [updatedAt, setUpdatedAt] = useState<string>('');

  const fetchNews = useCallback(async () => {
    setLoading(true);
    setError(false);

    try {
      const results = await Promise.allSettled(
        QUERY_CONFIG.map(async (cfg) => {
          const res = await fetch(`/api/rss?q=${encodeURIComponent(cfg.query)}`);
          if (!res.ok) throw new Error('Feed error');
          const data = await res.json();
          const list = Array.isArray(data?.items) ? data.items : [];
          return list.map((item: any, idx: number): NewsItem => ({
            id: `${cfg.category}-${idx}-${item.link}`,
            title: String(item.title || 'Notícia'),
            link: String(item.link || '#'),
            pubDate: String(item.pubDate || ''),
            source: String(item.source || cfg.categoryLabel),
            description: String(item.description || ''),
            category: cfg.category,
            categoryLabel: cfg.categoryLabel,
          }));
        }),
      );

      const seen = new Set<string>();
      const merged: NewsItem[] = [];

      results.forEach((result) => {
        if (result.status !== 'fulfilled') return;
        for (const item of result.value) {
          const key = item.title.toLowerCase().trim();
          if (key && !seen.has(key)) {
            seen.add(key);
            merged.push(item);
          }
        }
      });

      if (merged.length === 0) {
        throw new Error('Nenhuma notícia carregada');
      }

      setItems(merged);
      setUpdatedAt(
        new Date().toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'}),
      );
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNews();
    const timer = window.setInterval(fetchNews, 10 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, [fetchNews]);

  const filteredItems = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return items.filter((item) => {
      const matchCategory = category === 'todas' || item.category === category;
      if (!matchCategory) return false;
      if (!term) return true;
      return (
        item.title.toLowerCase().includes(term) ||
        item.source.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term)
      );
    });
  }, [items, category, searchTerm]);

  const leadStory = filteredItems[0];
  const secondaryStories = filteredItems.slice(1, 10);

  return (
    <section id="noticias" className="py-12 sm:py-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#d52e7b] uppercase mb-1.5">
              Jornalismo local e regional
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#101b4b] tracking-tight">
              Notícias de Arapongas e região
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {updatedAt && (
              <span className="text-xs text-slate-500 tabular-nums">
                Atualizado às {updatedAt}
              </span>
            )}
            <button
              type="button"
              onClick={fetchNews}
              disabled={loading}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-[#101b4b] hover:bg-slate-50 transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>Atualizar notícias</span>
            </button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
          <div
            role="tablist"
            aria-label="Filtrar notícias por categoria"
            className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl overflow-x-auto"
          >
            {FILTER_TABS.map((tab) => {
              const active = category === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.key)}
                  className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#101b4b] shadow-sm'
                      : 'text-slate-600 hover:text-[#101b4b]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar notícia ou tema..."
              aria-label="Buscar notícia ou tema"
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#101b4b]"
            />
          </div>
        </div>

        {/* Loading State */}
        {loading && items.length === 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {Array.from({length: 6}).map((_, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white border border-slate-200 p-6 animate-pulse space-y-3"
              >
                <div className="h-3 w-28 bg-slate-200 rounded" />
                <div className="h-5 w-full bg-slate-200 rounded" />
                <div className="h-5 w-4/5 bg-slate-200 rounded" />
                <div className="h-3 w-2/3 bg-slate-100 rounded pt-2" />
              </div>
            ))}
          </div>
        )}

        {/* Error / Empty Fallback */}
        {!loading && (error || filteredItems.length === 0) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <article className="rounded-2xl bg-white border border-slate-200 p-6">
              <div className="text-xs font-semibold text-[#d52e7b] mb-2">
                Prefeitura · Portal Atende
              </div>
              <h3 className="font-display font-bold text-xl text-[#101b4b] mb-2">
                {error
                  ? 'Notícias oficiais da Prefeitura de Arapongas'
                  : 'Nenhuma notícia encontrada para esse filtro'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                {error
                  ? 'Consulte comunicados oficiais, editais, agenda e serviços municipais diretamente no portal da Prefeitura.'
                  : 'Tente limpar a busca ou selecionar outra editoria acima para ver as manchetes recentes.'}
              </p>
              {error ? (
                <a
                  href="https://arapongas.atende.net/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#101b4b] hover:text-[#d52e7b]"
                >
                  <span>Acessar Portal Atende</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setCategory('todas');
                    setSearchTerm('');
                  }}
                  className="text-xs font-extrabold text-[#d52e7b] hover:underline cursor-pointer"
                >
                  Mostrar todas as notícias
                </button>
              )}
            </article>

            <article className="rounded-2xl bg-white border border-slate-200 p-6">
              <div className="text-xs font-semibold text-[#d52e7b] mb-2">
                Cobertura Regional · Google News
              </div>
              <h3 className="font-display font-bold text-xl text-[#101b4b] mb-2">
                Últimas manchetes de Arapongas e Norte do Paraná
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Acompanhe também as reportagens sobre Arapongas, Apucarana, Rolândia e Sabáudia direto na fonte.
              </p>
              <a
                href="https://news.google.com/search?q=Arapongas%20Paran%C3%A1&hl=pt-BR&gl=BR&ceid=BR%3Apt-419"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#101b4b] hover:text-[#d52e7b]"
              >
                <span>Abrir cobertura de Arapongas</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </article>
          </div>
        )}

        {/* Editorial 3-Tier Content */}
        {filteredItems.length > 0 && (
          <div className="space-y-5">
            {/* Tier 1: Featured Lead Story */}
            {leadStory && (
              <article className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-3 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-bold text-[#d52e7b]">{leadStory.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-slate-700">{leadStory.source}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{formatRelativeDate(leadStory.pubDate)}</span>
                  </div>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#101b4b] leading-tight">
                    <a
                      href={leadStory.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#d52e7b] transition-colors"
                    >
                      {leadStory.title}
                    </a>
                  </h3>
                  {leadStory.description && (
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                      {leadStory.description}
                    </p>
                  )}
                </div>

                <a
                  href={leadStory.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#101b4b] text-white text-xs font-bold hover:bg-[#1a2c75] transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
                >
                  <span>Ler matéria completa</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </article>
            )}

            {/* Tier 2: Secondary Grid */}
            {secondaryStories.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {secondaryStories.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between hover:border-slate-300 transition-colors"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-2.5">
                        <span className="font-bold text-[#d52e7b]">{item.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate max-w-[140px]">{item.source}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{formatRelativeDate(item.pubDate)}</span>
                      </div>
                      <h3 className="font-display font-bold text-lg text-[#101b4b] leading-snug mb-2">
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#d52e7b] transition-colors"
                        >
                          {item.title}
                        </a>
                      </h3>
                      {item.description && (
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                          {item.description}
                        </p>
                      )}
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-100">
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#101b4b] hover:text-[#d52e7b] transition-colors"
                      >
                        <span>Ler matéria</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Direct Official Feed Links */}
        <div className="mt-7 pt-5 border-t border-slate-200/80 flex flex-wrap items-center gap-6 text-xs font-bold text-[#101b4b]">
          <a
            href="https://arapongas.atende.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#d52e7b] transition-colors"
          >
            <span>Prefeitura · Portal Atende</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href="https://news.google.com/search?q=Arapongas%20Paran%C3%A1&hl=pt-BR&gl=BR&ceid=BR%3Apt-419"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#d52e7b] transition-colors"
          >
            <span>Mais notícias de Arapongas</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href="https://news.google.com/search?q=Apucarana%20Rol%C3%A2ndia%20Paran%C3%A1&hl=pt-BR&gl=BR&ceid=BR%3Apt-419"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#d52e7b] transition-colors"
          >
            <span>Notícias da Região</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
