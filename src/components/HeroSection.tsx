import {useEffect, useState} from 'react';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  MapPin,
  Sun,
} from 'lucide-react';
import {HERO_SLIDES, WEATHER_CODES} from '../data/portalData';
import {ResilientImage} from './ResilientImage';

interface WeatherState {
  temp: number;
  feelsLike: number;
  humidity: number;
  tempMax: number;
  tempMin: number;
  rainChanceToday: number;
  code: number;
  windSpeed: number;
  nextHours: Array<{time: string; temp: number; rainProb: number}>;
  updatedAt: string;
}

interface HeroSectionProps {
  onPlayRadio: () => void;
}

function WeatherGlyph({type}: {type: 'sun' | 'partly' | 'cloud' | 'fog' | 'rain' | 'storm'}) {
  const cls = 'w-10 h-10 text-[#ffd447] shrink-0';
  switch (type) {
    case 'sun':
      return <Sun className={cls} aria-hidden="true" />;
    case 'partly':
      return <CloudSun className={cls} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={cls} aria-hidden="true" />;
    case 'fog':
      return <CloudFog className={cls} aria-hidden="true" />;
    case 'rain':
      return <CloudRain className={cls} aria-hidden="true" />;
    case 'storm':
      return <CloudLightning className={cls} aria-hidden="true" />;
  }
}

export function HeroSection({onPlayRadio}: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [weather, setWeather] = useState<WeatherState | null>(null);
  const [weatherError, setWeatherError] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    let cancelled = false;

    async function loadWeather() {
      try {
        const res = await fetch('/api/weather');
        if (!res.ok) throw new Error('Weather unavailable');
        const data = await res.json();
        if (cancelled || !data?.current || !data?.daily) return;

        const now = new Date();
        const nextHours: WeatherState['nextHours'] = [];
        if (Array.isArray(data.hourly?.time)) {
          data.hourly.time.forEach((iso: string, idx: number) => {
            const dt = new Date(iso);
            if (dt > now && nextHours.length < 3) {
              nextHours.push({
                time: dt.toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'}),
                temp: Math.round(data.hourly.temperature_2m[idx]),
                rainProb: Math.round(data.hourly.precipitation_probability[idx] ?? 0),
              });
            }
          });
        }

        setWeather({
          temp: Math.round(data.current.temperature_2m),
          feelsLike: Math.round(data.current.apparent_temperature),
          humidity: Math.round(data.current.relative_humidity_2m),
          tempMax: Math.round(data.daily.temperature_2m_max[0]),
          tempMin: Math.round(data.daily.temperature_2m_min[0]),
          rainChanceToday: Math.round(data.daily.precipitation_probability_max[0] ?? 0),
          code: Number(data.current.weather_code ?? 1),
          windSpeed: Math.round(data.current.wind_speed_10m ?? 0),
          nextHours,
          updatedAt: new Date().toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'}),
        });
        setWeatherError(false);
      } catch {
        if (!cancelled) setWeatherError(true);
      }
    }

    loadWeather();
    const interval = window.setInterval(loadWeather, 15 * 60 * 1000);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, []);

  const currentSlide = HERO_SLIDES[activeSlide];
  const wxMeta = weather ? WEATHER_CODES[weather.code] ?? {label: 'Condição variável', type: 'partly' as const} : null;
  const showRainAlert = weather && (weather.rainChanceToday >= 65 || weather.code >= 80);

  return (
    <section id="inicio" className="pt-6 pb-8">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
        {/* Hero Carousel */}
        <div
          className="relative rounded-2xl overflow-hidden bg-[#101b4b] shadow-[0_18px_44px_rgba(16,27,75,0.14)] h-[320px] sm:h-[430px] lg:h-[500px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <ResilientImage
                  src={slide.image}
                  alt={slide.alt}
                  priority={idx === 0}
                  className={
                    slide.bannerOnly
                      ? 'w-full h-full object-contain sm:object-cover object-center bg-[#0c1644]'
                      : 'w-full h-full object-cover object-center'
                  }
                />
                <div
                  className={`absolute inset-0 ${
                    slide.bannerOnly
                      ? 'bg-gradient-to-t from-[#080f30]/85 via-transparent to-transparent'
                      : 'bg-gradient-to-t from-[#080f30]/95 via-[#080f30]/65 to-[#080f30]/20 sm:bg-gradient-to-r sm:from-[#080f30]/92 sm:via-[#080f30]/55 sm:to-transparent'
                  }`}
                />

                {!slide.bannerOnly ? (
                  <div className="absolute inset-0 flex items-end pb-16 sm:items-center sm:pb-0 px-5 sm:px-12 lg:px-16">
                    <div className="max-w-xl text-white">
                      {slide.kicker && (
                        <p className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#ffd447] uppercase mb-1.5 sm:mb-3">
                          {slide.kicker}
                        </p>
                      )}
                      <h1 className="font-display font-extrabold text-[1.85rem] sm:text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.06] tracking-tight text-white mb-2.5 sm:mb-4">
                        {slide.titlePrefix}
                        <br />
                        <span className="text-[#ffd447]">{slide.titleHighlight}</span>
                      </h1>
                      {slide.description && (
                        <p className="text-xs sm:text-base text-white/90 leading-relaxed max-w-lg mb-4 sm:mb-6 line-clamp-2 sm:line-clamp-none">
                          {slide.description}
                        </p>
                      )}
                      {slide.ctaLabel && (
                        slide.ctaAction === 'play' ? (
                          <button
                            type="button"
                            onClick={onPlayRadio}
                            className="inline-flex items-center px-4 py-2.5 sm:px-5 sm:py-3 rounded-lg bg-[#ffd447] text-[#101b4b] font-bold text-xs sm:text-sm hover:bg-[#ffe073] transition-colors duration-150 cursor-pointer whitespace-nowrap"
                          >
                            {slide.ctaLabel}
                          </button>
                        ) : (
                          <a
                            href={slide.ctaHref}
                            className="inline-flex items-center px-4 py-2.5 sm:px-5 sm:py-3 rounded-lg bg-[#ffd447] text-[#101b4b] font-bold text-xs sm:text-sm hover:bg-[#ffe073] transition-colors duration-150 whitespace-nowrap"
                          >
                            {slide.ctaLabel}
                          </a>
                        )
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-12">
                    <a
                      href={slide.ctaHref}
                      className="inline-flex items-center px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg bg-[#ffd447] text-[#101b4b] font-bold text-xs sm:text-sm hover:bg-[#ffe073] transition-colors duration-150 whitespace-nowrap"
                    >
                      {slide.ctaLabel}
                    </a>
                  </div>
                )}
              </div>
            );
          })}

          {/* Carousel Controls */}
          <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 z-20 flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
              aria-label="Slide anterior"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#080f30]/75 text-white hover:bg-[#080f30] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-1.5 px-1 sm:px-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Ir para slide ${idx + 1}: ${s.titlePrefix || s.alt}`}
                  aria-current={idx === activeSlide}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2 sm:h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                    idx === activeSlide ? 'w-5 sm:w-7 bg-[#ffd447]' : 'w-2 sm:w-2.5 bg-white/60 hover:bg-white'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
              aria-label="Próximo slide"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#080f30]/75 text-white hover:bg-[#080f30] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <span className="sr-only">{currentSlide.alt}</span>
        </div>

        {/* Live Weather & City Pulse Strip */}
        <div
          id="tempo"
          className="rounded-2xl bg-gradient-to-r from-[#122058] via-[#173078] to-[#1e4596] text-white p-6 sm:p-7 shadow-[0_12px_32px_rgba(16,27,75,0.12)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* Left: Current Temp */}
            <div className="flex items-center gap-5">
              {wxMeta ? <WeatherGlyph type={wxMeta.type} /> : <CloudSun className="w-10 h-10 text-[#ffd447] shrink-0" />}
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#cbd8ff]">
                  <MapPin className="w-3.5 h-3.5 text-[#ffd447]" aria-hidden="true" />
                  <span>Arapongas, PR</span>
                  <span aria-hidden="true">·</span>
                  <span>Tempo agora</span>
                </div>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="font-display font-extrabold text-4xl sm:text-5xl tabular-nums leading-none">
                    {weather ? `${weather.temp}°C` : '--°C'}
                  </span>
                  <span className="text-sm text-[#e0e8ff] font-medium">
                    {weatherError
                      ? 'Condições indisponíveis'
                      : wxMeta?.label || 'Consultando previsão...'}
                  </span>
                </div>
              </div>
            </div>

            {/* Middle: Daily Metrics */}
            <div className="grid grid-cols-2 gap-4 text-sm md:border-x md:border-white/15 md:px-6 tabular-nums">
              <div>
                <div className="text-xs text-[#b7c6f4]">Máxima / Mínima</div>
                <div className="font-semibold text-white mt-0.5">
                  {weather ? `${weather.tempMax}° / ${weather.tempMin}°` : '-- / --'}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#b7c6f4]">Sensação / Umidade</div>
                <div className="font-semibold text-white mt-0.5">
                  {weather ? `${weather.feelsLike}°C · ${weather.humidity}%` : '-- · --'}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#b7c6f4]">Chuva hoje</div>
                <div className="font-semibold text-white mt-0.5">
                  {weather ? `${weather.rainChanceToday}%` : '--'}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#b7c6f4]">Vento</div>
                <div className="font-semibold text-white mt-0.5">
                  {weather ? `${weather.windSpeed} km/h` : '--'}
                </div>
              </div>
            </div>

            {/* Right: Next Hours */}
            <div className="space-y-2 tabular-nums">
              <div className="flex items-center justify-between text-xs text-[#b7c6f4]">
                <span className="font-semibold text-white">Próximas horas</span>
                {weather && <span>Atualizado {weather.updatedAt}</span>}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {weather?.nextHours.length ? (
                  weather.nextHours.map((h) => (
                    <div
                      key={h.time}
                      className="rounded-xl bg-white/10 px-3 py-2 text-center border border-white/10"
                    >
                      <div className="text-xs text-[#cbd8ff]">{h.time}</div>
                      <div className="font-display font-bold text-base text-white mt-0.5">
                        {h.temp}°
                      </div>
                      <div className="text-[11px] text-[#ffd447]">{h.rainProb}% chuva</div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-3 text-xs text-[#cbd8ff] py-2">
                    {weatherError
                      ? 'Não foi possível carregar as próximas horas.'
                      : 'Carregando previsão horária...'}
                  </div>
                )}
              </div>
            </div>
          </div>

          {showRainAlert && weather && (
            <div className="mt-5 pt-4 border-t border-white/15 flex items-center gap-2.5 text-xs sm:text-sm text-[#ffd447]">
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                Atenção em Arapongas: probabilidade elevada de chuva ({weather.rainChanceToday}%) hoje. Planeje seus deslocamentos.
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
