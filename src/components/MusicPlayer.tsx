'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  VolumeX,
  Music,
  Heart,
  ListMusic,
  Check,
} from 'lucide-react';
import { PLAYLIST, Track } from '@/data/playlistData';
import { sounds } from '@/lib/soundUtils';

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.7);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack: Track = PLAYLIST[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Autoplay on first user click anywhere
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (audioRef.current && !isPlaying) {
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true);
            setAudioError(null);
          })
          .catch(() => {});
      }
      window.removeEventListener('click', handleFirstInteraction);
    };

    window.addEventListener('click', handleFirstInteraction, { once: true });
    return () => {
      window.removeEventListener('click', handleFirstInteraction);
    };
  }, [isPlaying]);

  // When track index changes, load and play
  const changeTrack = (newIndex: number, shouldPlay = true) => {
    setCurrentTrackIndex(newIndex);
    setAudioError(null);
    sounds.playPop();

    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.load();
        if (shouldPlay) {
          audioRef.current
            .play()
            .then(() => setIsPlaying(true))
            .catch((e) => {
              console.warn('Playback error on track change:', e);
              setAudioError('Coloca el archivo MP3 en public/audio/ para reproducir');
              setIsPlaying(false);
            });
        }
      }
    }, 50);
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setAudioError(null);
        })
        .catch((e) => {
          console.warn('Playback error:', e);
          setAudioError('Coloca el archivo MP3 en public/audio/ para reproducir');
          setIsPlaying(false);
        });
    }
  };

  const handleNextTrack = () => {
    const nextIndex = (currentTrackIndex + 1) % PLAYLIST.length;
    changeTrack(nextIndex, isPlaying);
  };

  const handlePrevTrack = () => {
    const prevIndex = (currentTrackIndex - 1 + PLAYLIST.length) % PLAYLIST.length;
    changeTrack(prevIndex, isPlaying);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onEnded={handleNextTrack}
        onError={() => {
          if (isPlaying) {
            setAudioError('Audio no encontrado en /public/audio/');
            setIsPlaying(false);
          }
        }}
        preload="auto"
      />

      {/* Main Player Bar */}
      <div className="relative flex items-center gap-2 sm:gap-3 bg-white/95 backdrop-blur-md border border-pink-200 shadow-xl rounded-full p-2 pr-3.5 sm:pr-4 transition-all duration-300 hover:shadow-pink-200/60 hover:shadow-2xl">
        {/* Animated Vinyl Disk */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="relative group focus:outline-none shrink-0"
          title="Ver lista de canciones"
        >
          <div
            className={`w-11 h-11 rounded-full bg-gradient-to-tr from-gray-900 via-rose-950 to-black flex items-center justify-center border-2 border-pink-300 shadow-md transition-transform duration-500 ${
              isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''
            }`}
          >
            {/* Inner vinyl grooves */}
            <div className="w-6 h-6 rounded-full border border-gray-700 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-pink-500 flex items-center justify-center text-[8px] text-white">
                💖
              </div>
            </div>
          </div>

          {isPlaying && (
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
            </span>
          )}
        </button>

        {/* Song Info */}
        <div
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex flex-col text-left max-w-[105px] sm:max-w-[150px] overflow-hidden cursor-pointer"
        >
          <div className="flex items-center gap-1 text-xs font-extrabold text-rose-700 truncate">
            <Music className="w-3 h-3 text-pink-500 shrink-0" />
            <span className="truncate">{currentTrack.title}</span>
          </div>
          <span className="text-[10px] text-pink-700/70 font-semibold truncate">
            {currentTrack.artist}
          </span>
        </div>

        {/* Prev Track */}
        <button
          onClick={handlePrevTrack}
          className="p-1.5 text-rose-600 hover:text-rose-800 rounded-full hover:bg-pink-50 transition active:scale-90"
          title="Canción anterior"
        >
          <SkipBack className="w-4 h-4 fill-current" />
        </button>

        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          className="w-9 h-9 rounded-full bg-gradient-to-tr from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-transform"
          title={isPlaying ? 'Pausar canción' : 'Reproducir'}
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 fill-white" />
          ) : (
            <Play className="w-4 h-4 fill-white ml-0.5" />
          )}
        </button>

        {/* Next Track */}
        <button
          onClick={handleNextTrack}
          className="p-1.5 text-rose-600 hover:text-rose-800 rounded-full hover:bg-pink-50 transition active:scale-90"
          title="Siguiente canción"
        >
          <SkipForward className="w-4 h-4 fill-current" />
        </button>

        {/* Playlist / Details Toggle */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`p-1.5 rounded-full transition ${
            isExpanded ? 'bg-pink-100 text-rose-600' : 'text-gray-400 hover:text-rose-600'
          }`}
          title="Abrir playlist"
        >
          <ListMusic className="w-4 h-4" />
        </button>

        {/* Mute Button */}
        <button
          onClick={toggleMute}
          className="p-1.5 text-pink-600 hover:text-rose-700 rounded-full hover:bg-pink-50 transition"
          title={isMuted ? 'Activar sonido' : 'Silenciar'}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Floating Playlist & Details Overlay */}
      {isExpanded && (
        <div className="absolute bottom-16 right-0 w-80 bg-white/95 backdrop-blur-xl border border-pink-200 shadow-2xl rounded-3xl p-5 text-center z-50 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex justify-between items-center mb-3 pb-2 border-b border-pink-100">
            <span className="text-xs font-bold text-rose-600 uppercase tracking-wider flex items-center gap-1.5">
              <ListMusic className="w-3.5 h-3.5" />
              Nuestra Playlist Romántica 💕
            </span>
            <button
              onClick={() => setIsExpanded(false)}
              className="text-xs text-gray-400 hover:text-gray-600 p-1"
            >
              ✕
            </button>
          </div>

          {/* Current track banner */}
          <div className="mb-4 bg-gradient-to-r from-pink-50 to-rose-50 p-3 rounded-2xl border border-pink-100 text-left">
            <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider block">
              Reproduciendo ahora:
            </span>
            <p className="text-sm font-black text-gray-900 truncate">
              {currentTrack.title}
            </p>
            <p className="text-xs text-rose-600 font-semibold truncate">
              {currentTrack.artist}
            </p>
          </div>

          {/* Playlist tracks list */}
          <div className="space-y-1.5 max-h-48 overflow-y-auto mb-4 pr-1 scrollbar-thin">
            {PLAYLIST.map((track, idx) => {
              const isCurrent = idx === currentTrackIndex;
              return (
                <button
                  key={track.id}
                  onClick={() => changeTrack(idx, true)}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left text-xs transition cursor-pointer ${
                    isCurrent
                      ? 'bg-rose-500 text-white font-bold shadow-sm'
                      : 'hover:bg-pink-50 text-gray-700 font-medium'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <span className="text-[10px] opacity-75">{idx + 1}.</span>
                    <span className="truncate">{track.title}</span>
                    <span className={`text-[10px] truncate ${isCurrent ? 'text-pink-100' : 'text-gray-400'}`}>
                      - {track.artist}
                    </span>
                  </div>
                  {isCurrent && <Check className="w-3.5 h-3.5 shrink-0 ml-1" />}
                </button>
              );
            })}
          </div>

          {/* Volume control */}
          <div className="flex items-center gap-2 px-2 py-1 bg-pink-50/60 rounded-xl border border-pink-100">
            <VolumeX className="w-3.5 h-3.5 text-gray-400" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-full accent-pink-500 h-1.5 bg-pink-200 rounded-lg cursor-pointer"
            />
            <Volume2 className="w-3.5 h-3.5 text-pink-500" />
          </div>

          {audioError && (
            <p className="text-[11px] text-amber-600 font-medium mt-2.5 bg-amber-50 p-1.5 rounded-lg border border-amber-200">
              ℹ️ {audioError}
            </p>
          )}

          <p className="text-[10px] text-gray-400 mt-3 italic flex items-center justify-center gap-1">
            <Heart className="w-3 h-3 text-rose-400 fill-rose-400" /> Canciones especiales para Shany & Dariel
          </p>
        </div>
      )}
    </div>
  );
}
