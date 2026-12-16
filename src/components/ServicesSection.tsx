import {useMemo, useState} from 'react';
import {Check, Copy, ExternalLink, Phone, Search} from 'lucide-react';
import {CITY_SERVICES, type ServiceCategory} from '../data/portalData';

const SERVICE_TABS: Array<{key: ServiceCategory; label: string}> = [
  {key: 'todos', label: 'Todos'},
  {key: 'prefeitura', label: 'Prefeitura'},
  {key: 'emergencia', label: 'Emergência e Saúde'},
  {key: 'utilidade', label: 'Água e Energia'},
  {key: 'emprego', label: 'Emprego e Mobilidade'},
];

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('todos');
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredServices = useMemo(() => {
    const term = search.trim().toLowerCase();
    return CITY_SERVICES.filter((srv) => {
      const catMatch = activeCategory === 'todos' || srv.category === activeCategory;
      if (!catMatch) return false;
      if (!term) return true;
      return (
        srv.name.toLowerCase().includes(term) ||
        srv.summary.toLowerCase().includes(term) ||
        srv.categoryLabel.toLowerCase().includes(term) ||
        (srv.phone && srv.phone.includes(term))
      );
    });
  }, [activeCategory, search]);

  async function handleCopyPhone(id: string, phone: string) {
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2200);
    } catch {
      setCopiedId(null);
    }
  }

  return (
    <section id="servicos" className="py-12 sm:py-14 bg-white border-y border-slate-200/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#d52e7b] uppercase mb-1.5">
              Acesso rápido ao cidadão
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#101b4b] tracking-tight">
              Serviços e telefones úteis de Arapongas
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Portais municipais, 2ª via de contas, atendimentos de saúde e telefones de emergência organizados de forma prática.
          </p>
        </div>

        {/* Category Tabs & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
          <div
            role="tablist"
            aria-label="Categorias de serviços de Arapongas"
            className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto"
          >
            {SERVICE_TABS.map((tab) => {
              const active = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.key)}
                  className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#101b4b] text-white'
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
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar IPTU, SAMU, Sanepar..."
              aria-label="Buscar serviço municipal ou telefone"
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-[#f6f7fc] text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#101b4b]"
            />
          </div>
        </div>

        {/* Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-[#f6f7fc] p-8 text-center">
            <p className="text-sm text-slate-700 font-medium mb-3">
              Nenhum serviço encontrado para "{search}".
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('todos');
                setSearch('');
              }}
              className="text-xs font-bold text-[#d52e7b] hover:underline cursor-pointer"
            >
              Ver todos os serviços disponíveis
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredServices.map((srv) => {
              const isCopied = copiedId === srv.id;
              return (
                <article
                  key={srv.id}
                  className="rounded-2xl border border-slate-200 bg-[#f6f7fc]/60 p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                      <span className="font-bold text-[#d52e7b]">{srv.categoryLabel}</span>
                      {srv.phone && (
                        <span className="font-mono font-semibold text-[#101b4b] tabular-nums">
                          Tel: {srv.phone}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display font-bold text-lg text-[#101b4b] mb-1.5">
                      {srv.name}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed mb-2">
                      {srv.summary}
                    </p>

                    <p className="text-xs text-slate-500">{srv.details}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-200/80">
                    {srv.url && (
                      <a
                        href={srv.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#101b4b] text-white text-xs font-bold hover:bg-[#1a2c75] transition-colors whitespace-nowrap"
                      >
                        <span>{srv.actionLabel || 'Acessar serviço'}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {srv.phone && (
                      <>
                        <a
                          href={`tel:${srv.phone.replace(/[^0-9]/g, '')}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-[#101b4b] text-xs font-bold hover:bg-slate-50 transition-colors whitespace-nowrap"
                        >
                          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Ligar {srv.phone}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopyPhone(srv.id, srv.phone!)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:text-[#101b4b] hover:bg-slate-200/60 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                              <span className="text-emerald-700">Copiado</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copiar número</span>
                            </>
                          )}
                        </button>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
