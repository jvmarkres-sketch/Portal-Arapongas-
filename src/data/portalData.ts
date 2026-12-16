export const ASSETS_BASE = 'https://radiowebportalarapongas.blogjoaovitor4.workers.dev/assets';

export const BRAND_LOGO_URL = `${ASSETS_BASE}/logo-portal-arapongas.svg`;

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  kicker?: string;
  titlePrefix?: string;
  titleHighlight?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  ctaAction?: 'play' | 'link';
  bannerOnly?: boolean;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'aerea-1',
    image: `${ASSETS_BASE}/arapongas-aerea-1.jpg`,
    alt: 'Vista aérea da cidade de Arapongas no Paraná',
    kicker: 'A rádio da nossa cidade',
    titlePrefix: 'Arapongas',
    titleHighlight: 'na sua sintonia!',
    description:
      'Notícias locais, utilidade pública, música e a energia da nossa gente. De Arapongas para toda a região.',
    ctaLabel: 'Ouvir ao vivo',
    ctaHref: '#player',
    ctaAction: 'play',
  },
  {
    id: 'aerea-2',
    image: `${ASSETS_BASE}/arapongas-aerea-2.jpg`,
    alt: 'Vista do centro urbano de Arapongas',
    kicker: 'Orgulho de ser daqui',
    titlePrefix: 'Nossa cidade.',
    titleHighlight: 'Nossa história.',
    description:
      'Acompanhe em tempo real os acontecimentos, os serviços municipais e quem faz Arapongas acontecer.',
    ctaLabel: 'Acompanhe as notícias',
    ctaHref: '#noticias',
    ctaAction: 'link',
  },
  {
    id: 'clube-banner',
    image: `${ASSETS_BASE}/slide-clube-do-ouvinte-horizontal.jpg`,
    alt: 'Clube do Ouvinte com João Vitor na Rádio Web Portal Arapongas',
    bannerOnly: true,
    ctaLabel: 'Participar do Clube',
    ctaHref: '#clube',
    ctaAction: 'link',
  },
  {
    id: 'jovens',
    image: `${ASSETS_BASE}/slider-jovens.jpg`,
    alt: 'Jovens ouvindo a Rádio Portal Arapongas',
    kicker: 'Sua companhia todo dia',
    titlePrefix: 'Curta junto.',
    titleHighlight: 'Viva a música!',
    description:
      'A trilha sonora dos seus melhores momentos com informação rápida e prática no seu dia a dia.',
    ctaLabel: 'Veja a programação',
    ctaHref: '#programacao',
    ctaAction: 'link',
  },
  {
    id: 'comunidade',
    image: `${ASSETS_BASE}/slider-comunidade.jpg`,
    alt: 'Comunidade reunida em Arapongas',
    kicker: 'Feita para nossa gente',
    titlePrefix: 'O portal que',
    titleHighlight: 'conecta você!',
    description:
      'Uma cidade, serviços essenciais na palma da mão, jornalismo local e uma só sintonia.',
    ctaLabel: 'Acessar serviços',
    ctaHref: '#servicos',
    ctaAction: 'link',
  },
];

export interface ShowItem {
  id: string;
  title: string;
  category: string;
  schedule: string;
  description: string;
  image: string;
  alt: string;
}

export const SHOWS: ShowItem[] = [
  {
    id: 'portal-mix',
    title: 'Portal Mix',
    category: 'Música e energia',
    schedule: 'Segunda a Sexta · Manhã',
    description:
      'Uma mistura de ritmos, sucessos nacionais e internacionais e boas vibrações para acompanhar seu dia.',
    image: `${ASSETS_BASE}/programa-portal-mix.jpg`,
    alt: 'Arte do programa Portal Mix',
  },
  {
    id: 'mais-pedidas',
    title: 'As Mais Pedidas do Dia',
    category: 'Pedidos dos ouvintes',
    schedule: 'Diário · Tarde',
    description:
      'As músicas que estão bombando na cidade e que os ouvintes pedem para ouvir de novo no Clube.',
    image: `${ASSETS_BASE}/programa-mais-pedidas.jpg`,
    alt: 'Arte do programa As Mais Pedidas do Dia',
  },
  {
    id: 'top-portal',
    title: 'Top Portal',
    category: 'Os grandes sucessos',
    schedule: 'Diário · Destaques',
    description:
      'O ranking dos maiores sucessos e os lançamentos musicais que merecem estar no repeat.',
    image: `${ASSETS_BASE}/programa-top-portal.jpg`,
    alt: 'Arte do programa Top Portal',
  },
  {
    id: 'portal-noticias',
    title: 'Portal de Notícias',
    category: 'Informação local',
    schedule: 'Boletins diários',
    description:
      'Atualizações rápidas sobre Arapongas, serviços municipais, trânsito, região e Paraná.',
    image: `${ASSETS_BASE}/programa-noticias.jpg`,
    alt: 'Arte do programa Portal de Notícias',
  },
  {
    id: 'arena-portal',
    title: 'Arena Portal',
    category: 'O melhor do sertanejo',
    schedule: 'Noite e fins de semana',
    description:
      'O clima da arena, os modões clássicos, os hits atuais e o melhor da música sertaneja.',
    image: `${ASSETS_BASE}/programa-arena-portal.jpg`,
    alt: 'Arte do programa Arena Portal, o melhor do sertanejo',
  },
];

export interface GalleryPhoto {
  id: string;
  image: string;
  alt: string;
  title: string;
  caption: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'estudio',
    image: `${ASSETS_BASE}/galeria-radio-estudio.jpg`,
    alt: 'Microfone da Rádio Web Portal Arapongas diante da igreja matriz da cidade',
    title: 'A nossa rádio, a nossa cidade',
    caption: 'Uma sintonia com identidade local e respeito à comunidade araponguense.',
  },
  {
    id: 'destaque',
    image: `${ASSETS_BASE}/galeria-arapongas-noticia.jpg`,
    alt: 'Vista aérea panorâmica de Arapongas',
    title: 'Arapongas em destaque',
    caption: 'Informação ágil, serviços práticos e orgulho de toda a nossa região.',
  },
  {
    id: 'ouvinte',
    image: `${ASSETS_BASE}/galeria-ouvinte.jpg`,
    alt: 'Ouvinte feliz escutando música com fones de ouvido',
    title: 'Quem ouve, faz parte',
    caption: 'O Portal acompanha você no trabalho, no trânsito e em casa.',
  },
];

export type ServiceCategory =
  | 'todos'
  | 'prefeitura'
  | 'emergencia'
  | 'utilidade'
  | 'emprego';

export interface CityService {
  id: string;
  name: string;
  category: Exclude<ServiceCategory, 'todos'>;
  categoryLabel: string;
  summary: string;
  details: string;
  phone?: string;
  url?: string;
  actionLabel?: string;
}

export const CITY_SERVICES: CityService[] = [
  {
    id: 'portal-atende',
    name: 'Prefeitura de Arapongas · Portal Atende',
    category: 'prefeitura',
    categoryLabel: 'Prefeitura',
    summary: 'Emissão de 2ª via de IPTU, certidões negativas, protocolos, alvarás e ouvidoria municipal online.',
    details: 'Atendimento digital 24h · Sede: Rua Garças, 750 — Centro',
    url: 'https://arapongas.atende.net/',
    actionLabel: 'Acessar Portal Atende',
  },
  {
    id: 'ouvidoria-156',
    name: 'Ouvidoria e Atendimento Municipal',
    category: 'prefeitura',
    categoryLabel: 'Prefeitura',
    summary: 'Solicitações de iluminação pública, manutenção de vias, limpeza urbana e sugestões à administração.',
    details: 'Segunda a Sexta, 8h às 17h',
    phone: '156',
    url: 'https://arapongas.atende.net/',
    actionLabel: 'Abrir solicitação',
  },
  {
    id: 'samu-192',
    name: 'SAMU — Urgência Médica',
    category: 'emergencia',
    categoryLabel: 'Emergência',
    summary: 'Atendimento pré-hospitalar móvel de urgência e emergência em toda a área urbana e rural.',
    details: 'Plantão 24 horas · Ligação gratuita',
    phone: '192',
  },
  {
    id: 'pm-190',
    name: 'Polícia Militar e Guarda Municipal',
    category: 'emergencia',
    categoryLabel: 'Emergência',
    summary: 'Ocorrências policiais, patrulhamento preventivo e apoio imediato em situações de risco.',
    details: 'Plantão 24 horas · Emergência 190 / GM 153',
    phone: '190',
  },
  {
    id: 'bombeiros-193',
    name: 'Corpo de Bombeiros e Defesa Civil',
    category: 'emergencia',
    categoryLabel: 'Emergência',
    summary: 'Combate a incêndios, resgates, acidentes de trânsito e ocorrências climáticas graves.',
    details: 'Plantão 24 horas · Bombeiros 193 / Defesa Civil 199',
    phone: '193',
  },
  {
    id: 'upa-24h',
    name: 'UPA 24h & Rede Municipal de Saúde',
    category: 'emergencia',
    categoryLabel: 'Saúde',
    summary: 'Pronto atendimento 24 horas para urgências clínicas, além de orientações sobre UBSs e vacinação.',
    details: 'Jardim Caravelle · Atendimento contínuo 24h',
    phone: '(43) 3902-1050',
    url: 'https://arapongas.atende.net/',
    actionLabel: 'Informações de Saúde',
  },
  {
    id: 'sanepar',
    name: 'Sanepar — Água e Esgoto',
    category: 'utilidade',
    categoryLabel: 'Utilidade Pública',
    summary: 'Consulta de 2ª via da fatura, aviso de falta de água, religação e reparos na rede de abastecimento.',
    details: 'Central 24h: 0800 200 0115',
    phone: '0800 200 0115',
    url: 'https://site.sanepar.com.br/',
    actionLabel: 'Agência Virtual Sanepar',
  },
  {
    id: 'copel',
    name: 'Copel — Energia Elétrica',
    category: 'utilidade',
    categoryLabel: 'Utilidade Pública',
    summary: 'Comunicar falta de energia, emitir segunda via de conta de luz e solicitar serviços técnicos.',
    details: 'Central 24h: 0800 51 00 116',
    phone: '0800 510 0116',
    url: 'https://www.copel.com/',
    actionLabel: 'Agência Web Copel',
  },
  {
    id: 'agencia-trabalhador',
    name: 'Agência do Trabalhador (SINE Arapongas)',
    category: 'emprego',
    categoryLabel: 'Emprego e Renda',
    summary: 'Intermediação de vagas de emprego na cidade, encaminhamento para entrevistas e seguro-desemprego.',
    details: 'Av. Arapongas, 505 · Segunda a Sexta, 8h às 17h',
    phone: '(43) 3275-1596',
    url: 'https://www.trabalho.pr.gov.br/',
    actionLabel: 'Vagas no Paraná',
  },
  {
    id: 'detran-transporte',
    name: 'Detran-PR & Transporte Coletivo',
    category: 'emprego',
    categoryLabel: 'Mobilidade',
    summary: 'Consulta de CNH, licenciamento de veículos, infrações e informações sobre linhas urbanas e rodoviária.',
    details: 'Atendimento digital e presencial em Arapongas',
    url: 'https://www.detran.pr.gov.br/',
    actionLabel: 'Acessar Detran-PR',
  },
];

export interface HoroscopeSign {
  key: string;
  name: string;
  symbol: string;
  dates: string;
  text: string;
}

export const HOROSCOPE_SIGNS: HoroscopeSign[] = [
  {
    key: 'aries',
    name: 'Áries',
    symbol: '♈',
    dates: '21 mar — 19 abr',
    text: 'Aproveite a disposição para tirar uma ideia do papel. Só não deixe a pressa falar mais alto nas conversas.',
  },
  {
    key: 'touro',
    name: 'Touro',
    symbol: '♉',
    dates: '20 abr — 20 mai',
    text: 'Um passo de cada vez pode render bons resultados. Reserve um momento para cuidar do seu conforto.',
  },
  {
    key: 'gemeos',
    name: 'Gêmeos',
    symbol: '♊',
    dates: '21 mai — 20 jun',
    text: 'Boas conversas podem abrir caminhos. Escute com atenção e escolha bem onde colocar sua energia.',
  },
  {
    key: 'cancer',
    name: 'Câncer',
    symbol: '♋',
    dates: '21 jun — 22 jul',
    text: 'O dia favorece acolher suas emoções e fortalecer laços. Reserve também um tempo para você.',
  },
  {
    key: 'leao',
    name: 'Leão',
    symbol: '♌',
    dates: '23 jul — 22 ago',
    text: 'Sua criatividade merece espaço. Compartilhe suas ideias com generosidade e deixe o brilho ser natural.',
  },
  {
    key: 'virgem',
    name: 'Virgem',
    symbol: '♍',
    dates: '23 ago — 22 set',
    text: 'Organização ajuda, mas flexibilidade também. Não precisa resolver tudo de uma vez.',
  },
  {
    key: 'libra',
    name: 'Libra',
    symbol: '♎',
    dates: '23 set — 22 out',
    text: 'Busque equilíbrio nas relações e expresse o que precisa com clareza.',
  },
  {
    key: 'escorpiao',
    name: 'Escorpião',
    symbol: '♏',
    dates: '23 out — 21 nov',
    text: 'Sua intuição pode ajudar a perceber detalhes. Antes de concluir, confira os fatos com calma.',
  },
  {
    key: 'sagitario',
    name: 'Sagitário',
    symbol: '♐',
    dates: '22 nov — 21 dez',
    text: 'Uma novidade pode inspirar novos planos. Mantenha a curiosidade e os pés no chão.',
  },
  {
    key: 'capricornio',
    name: 'Capricórnio',
    symbol: '♑',
    dates: '22 dez — 19 jan',
    text: 'Persistência conta muito, mas reconhecer pequenas conquistas também faz parte do caminho.',
  },
  {
    key: 'aquario',
    name: 'Aquário',
    symbol: '♒',
    dates: '20 jan — 18 fev',
    text: 'Ideias diferentes podem render boas conversas. Compartilhe e experimente.',
  },
  {
    key: 'peixes',
    name: 'Peixes',
    symbol: '♓',
    dates: '19 fev — 20 mar',
    text: 'Sensibilidade é uma força quando vem acompanhada de limites saudáveis. Cuide da sua energia.',
  },
];

export const WEATHER_CODES: Record<number, {label: string; type: 'sun' | 'partly' | 'cloud' | 'fog' | 'rain' | 'storm'}> = {
  0: {label: 'Céu limpo', type: 'sun'},
  1: {label: 'Predominantemente limpo', type: 'partly'},
  2: {label: 'Parcialmente nublado', type: 'partly'},
  3: {label: 'Nublado', type: 'cloud'},
  45: {label: 'Neblina', type: 'fog'},
  48: {label: 'Neblina com geada', type: 'fog'},
  51: {label: 'Garoa leve', type: 'rain'},
  53: {label: 'Garoa moderada', type: 'rain'},
  55: {label: 'Garoa intensa', type: 'rain'},
  61: {label: 'Chuva leve', type: 'rain'},
  63: {label: 'Chuva moderada', type: 'rain'},
  65: {label: 'Chuva forte', type: 'rain'},
  80: {label: 'Pancadas de chuva', type: 'rain'},
  81: {label: 'Pancadas moderadas', type: 'rain'},
  82: {label: 'Pancadas fortes', type: 'storm'},
  95: {label: 'Trovoadas', type: 'storm'},
  96: {label: 'Trovoadas e granizo', type: 'storm'},
  99: {label: 'Tempestade com granizo', type: 'storm'},
};
