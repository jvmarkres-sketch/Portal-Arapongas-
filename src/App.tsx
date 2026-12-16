import {useCallback, useEffect, useRef, useState} from 'react';
import {TopNav} from './components/TopNav';
import {RadioBar} from './components/RadioBar';
import {HeroSection} from './components/HeroSection';
import {NewsSection} from './components/NewsSection';
import {ServicesSection} from './components/ServicesSection';
import {ProgrammingAndClubSection} from './components/ProgrammingAndClubSection';
import {GalleryAndHoroscopeSection} from './components/GalleryAndHoroscopeSection';

const STREAM_PROXY_URL = '/api/stream';

export default function App() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [statusText, setStatusText] = useState('Conectada com você!');
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  const handleTogglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
      setIsConnecting(false);
      setStatusText('Transmissão pausada');
      return;
    }

    setHasError(false);
    setIsConnecting(true);
    setStatusText('Conectando à rádio...');

    try {
      // Ensure fresh live stream mount when starting playback
      if (!audio.getAttribute('src')) {
        audio.src = STREAM_PROXY_URL;
      }
      await audio.play();
    } catch {
      setIsPlaying(false);
      setIsConnecting(false);
      setHasError(true);
      setStatusText('Transmissão indisponível no momento');
    }
  }, []);

  const handleStartPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      await handleTogglePlay();
    }
  }, [handleTogglePlay]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7fc] text-[#19213d]">
      <audio
        ref={audioRef}
        preload="none"
        onPlaying={() => {
          setIsPlaying(true);
          setIsConnecting(false);
          setHasError(false);
          setStatusText('Você está ao vivo!');
        }}
        onPause={() => {
          setIsPlaying(false);
          setIsConnecting(false);
          if (!hasError) setStatusText('Transmissão pausada');
        }}
        onWaiting={() => {
          setIsConnecting(true);
        }}
        onError={() => {
          setIsPlaying(false);
          setIsConnecting(false);
          setHasError(true);
          setStatusText('Não foi possível conectar à transmissão agora');
        }}
      />

      <TopNav isPlaying={isPlaying} onTogglePlay={handleTogglePlay} />

      <RadioBar
        isPlaying={isPlaying}
        isConnecting={isConnecting}
        statusText={statusText}
        hasError={hasError}
        volume={volume}
        isMuted={isMuted}
        onTogglePlay={handleTogglePlay}
        onVolumeChange={(val) => {
          setVolume(val);
          if (val > 0 && isMuted) setIsMuted(false);
        }}
        onToggleMute={() => setIsMuted((prev) => !prev)}
      />

      <main className="flex-1">
        <HeroSection onPlayRadio={handleStartPlay} />
        <NewsSection />
        <ServicesSection />
        <ProgrammingAndClubSection />
        <GalleryAndHoroscopeSection />
      </main>
    </div>
  );
}
