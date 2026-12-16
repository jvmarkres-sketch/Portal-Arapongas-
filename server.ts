import express, {type Request, type Response} from 'express';
import http from 'http';
import path from 'path';
import {fileURLToPath} from 'url';
import {createServer as createViteServer} from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const RADIO_STREAM_URL = 'http://centova2.svdns.com.br:8043/stream3_autodj';

interface RssItem {
  title: string;
  link: string;
  pubDate: string;
  source: string;
  description: string;
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_m, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_m, hex) => String.fromCharCode(parseInt(hex, 16)));
}

function stripTags(html: string): string {
  return decodeHtmlEntities(html)
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block: string, tag: string): string {
  const regex = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const match = block.match(regex);
  return match ? match[1].trim() : '';
}

function parseRssXml(xml: string): RssItem[] {
  const items: RssItem[] = [];
  const itemMatches = xml.match(/<item>([\s\S]*?)<\/item>/gi) || [];

  for (const rawItem of itemMatches) {
    const rawTitle = stripTags(extractTag(rawItem, 'title'));
    const rawLink = decodeHtmlEntities(extractTag(rawItem, 'link')).trim();
    const pubDate = stripTags(extractTag(rawItem, 'pubDate'));
    const rawSource = stripTags(extractTag(rawItem, 'source'));
    const rawDescription = stripTags(extractTag(rawItem, 'description'));

    if (!rawTitle || !rawLink) continue;

    // Google News titles often end with " - Source Name"
    let title = rawTitle;
    let source = rawSource;
    if (source && title.endsWith(` - ${source}`)) {
      title = title.slice(0, title.length - (` - ${source}`).length).trim();
    } else if (!source) {
      const dashIdx = title.lastIndexOf(' - ');
      if (dashIdx > 20) {
        source = title.slice(dashIdx + 3).trim();
        title = title.slice(0, dashIdx).trim();
      }
    }

    let description = rawDescription;
    if (description.toLowerCase().startsWith(title.toLowerCase().slice(0, 24))) {
      description = '';
    }

    items.push({
      title,
      link: rawLink,
      pubDate,
      source: source || 'Portal de Notícias',
      description: description.slice(0, 180),
    });
  }

  return items;
}

const rssCache = new Map<string, {timestamp: number; items: RssItem[]}>();
const RSS_TTL_MS = 5 * 60 * 1000;

function normalizeItem(rawTitle: string, link: string, pubDate: string, rawDescription: string, rawSource = ''): RssItem {
  let title = stripTags(rawTitle);
  let source = stripTags(rawSource);

  if (source && title.endsWith(` - ${source}`)) {
    title = title.slice(0, title.length - ` - ${source}`.length).trim();
  } else if (!source) {
    const dashIdx = title.lastIndexOf(' - ');
    if (dashIdx > 20) {
      source = title.slice(dashIdx + 3).trim();
      title = title.slice(0, dashIdx).trim();
    }
  }

  let description = stripTags(rawDescription);
  if (description.toLowerCase().startsWith(title.toLowerCase().slice(0, 24))) {
    description = '';
  }

  return {
    title,
    link,
    pubDate: stripTags(pubDate),
    source: source || 'Portal de Notícias',
    description: description.slice(0, 180),
  };
}

async function fetchGoogleNewsRss(query: string): Promise<RssItem[]> {
  const now = Date.now();
  const cached = rssCache.get(query);
  if (cached && now - cached.timestamp < RSS_TTL_MS) {
    return cached.items;
  }

  const rssUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=pt-BR&gl=BR&ceid=BR:pt-419`;

  // Primary: rss2json aggregator (reliable from cloud IPs)
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);
    try {
      const aggUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;
      const response = await fetch(aggUrl, {
        signal: controller.signal,
        headers: {Accept: 'application/json'},
      });
      if (response.ok) {
        const data = (await response.json()) as {
          status?: string;
          items?: Array<{
            title?: string;
            link?: string;
            pubDate?: string;
            author?: string;
            description?: string;
          }>;
        };
        if (data.status === 'ok' && Array.isArray(data.items) && data.items.length > 0) {
          const items = data.items
            .filter((item) => item.title && item.link)
            .map((item) =>
              normalizeItem(
                item.title || '',
                item.link || '',
                item.pubDate || '',
                item.description || '',
                item.author || '',
              ),
            );
          rssCache.set(query, {timestamp: now, items});
          return items;
        }
      }
    } finally {
      clearTimeout(timeout);
    }
  } catch {
    // Fall through to direct XML fetch
  }

  // Fallback: direct RSS XML fetch
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(rssUrl, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        Accept: 'application/rss+xml, application/xml, text/xml',
      },
    });
    if (!response.ok) {
      throw new Error(`RSS upstream returned ${response.status}`);
    }
    const xml = await response.text();
    const items = parseRssXml(xml);
    if (items.length > 0) {
      rssCache.set(query, {timestamp: now, items});
    }
    return items;
  } finally {
    clearTimeout(timeout);
  }
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ok: true});
  });

  app.get('/api/rss', async (req: Request, res: Response) => {
    const rawQuery = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    if (!rawQuery || rawQuery.length > 180) {
      res.status(400).json({error: 'Parâmetro de busca inválido.'});
      return;
    }

    try {
      const items = await fetchGoogleNewsRss(rawQuery);
      res.setHeader('Cache-Control', 'public, max-age=180');
      res.json({status: 'ok', items});
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro ao consultar feed RSS.';
      res.status(502).json({status: 'error', error: message, items: []});
    }
  });

  app.get('/api/weather', async (_req: Request, res: Response) => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    try {
      const url =
        'https://api.open-meteo.com/v1/forecast?latitude=-23.4195&longitude=-51.4244&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&hourly=temperature_2m,precipitation_probability&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=America%2FSao_Paulo&forecast_days=1';
      const response = await fetch(url, {signal: controller.signal});
      if (!response.ok) {
        throw new Error(`Weather upstream returned ${response.status}`);
      }
      const data = await response.json();
      res.setHeader('Cache-Control', 'public, max-age=300');
      res.json(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro ao consultar previsão do tempo.';
      res.status(502).json({error: message});
    } finally {
      clearTimeout(timeout);
    }
  });

  app.get('/api/stream', (req: Request, res: Response) => {
    const upstreamReq = http.get(
      RADIO_STREAM_URL,
      {
        headers: {
          'User-Agent': 'PortalArapongasWebPlayer/1.0',
          'Icy-MetaData': '0',
        },
        timeout: 10000,
      },
      (upstreamRes) => {
        if (!upstreamRes.statusCode || upstreamRes.statusCode >= 400) {
          res.status(502).end();
          upstreamRes.resume();
          return;
        }

        res.setHeader('Content-Type', upstreamRes.headers['content-type'] || 'audio/mpeg');
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Connection', 'keep-alive');

        upstreamRes.pipe(res);

        upstreamRes.on('error', () => {
          if (!res.headersSent) res.status(502).end();
          else res.end();
        });
      },
    );

    upstreamReq.on('timeout', () => {
      upstreamReq.destroy();
      if (!res.headersSent) res.status(504).end();
    });

    upstreamReq.on('error', () => {
      if (!res.headersSent) res.status(502).end();
    });

    req.on('close', () => {
      upstreamReq.destroy();
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portal Arapongas server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
