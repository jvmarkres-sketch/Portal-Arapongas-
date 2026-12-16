import {Pause, Play, Volume2, VolumeX} from 'lucide-react';

interface RadioBarProps {
  isPlaying: boolean;
  isConnecting: boolean;
  statusText: string;
  hasError: boolean;
  volume: number;
  isMuted: boolean;
  onTogglePlay: () => void;
  onVolumeChange: (val: number) => void;
  onToggleMute: () => void;
}

export function RadioBar({
  isPlaying,
  isConnecting,
  statusText,
  hasError,
  volume,
  isMuted,
  onTogglePlay,
  onVolumeChange,
  onToggleMute,
}: RadioBarProps) {
  return (
    <div
      id="player"
      role="region"
      aria-label="Player da Rádio Web Portal Arapongas"
      className="sticky top-0 z-30 bg-[#080f30]/95 backdrop-blur-md text-white border-b border-white/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pausar transmissão ao vivo' : 'Tocar transmissão ao vivo'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#ffd447] text-[#101b4b] hover:bg-[#ffe073] transition-transform duration-150 active:scale-95 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
            )}
          </button>

          <div className="min-w-0 flex flex-col">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white truncate">
              {isPlaying && (
                <span
                  className="inline-block w-2 h-2 rounded-full bg-[#ff5a6e] animate-pulse shrink-0"
                  aria-hidden="true"
                />
              )}
              <span className="truncate">Rádio Web Portal Arapongas</span>
              <span className="hidden sm:inline text-white/40" aria-hidden="true">
                ·
              </span>
              <span
                className={`hidden sm:inline text-xs font-medium ${
                  hasError ? 'text-amber-300' : 'text-[#b6c3ef]'
                }`}
              >
                {isConnecting ? 'Conectando à transmissão...' : statusText}
              </span>
            </div>
            <span
              className={`sm:hidden text-[11px] truncate ${
                hasError ? 'text-amber-300' : 'text-[#b6c3ef]'
              }`}
            >
              {isConnecting ? 'Conectando...' : statusText}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:flex items-center gap-2 text-xs text-white/75 pr-2 border-r border-white/15">
            <span>Arapongas, PR</span>
            <span aria-hidden="true">·</span>
            <span>{isPlaying ? 'No ar agora' : 'Ao vivo 24h'}</span>
          </div>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted || volume === 0 ? 'Ativar som' : 'Silenciar'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={isMuted ? 0 : volume}
            onChange={(e) => onVolumeChange(Number(e.target.value))}
            aria-label="Volume do player"
            className="hidden sm:block w-24 accent-[#ffd447] cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
