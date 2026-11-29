'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Play, Pause, RotateCcw, Globe } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '@/lib/soundUtils';

export interface LovePhrase {
  phrase: string;
  lang: string;
  flag: string;
}

const LOVE_PHRASES: LovePhrase[] = [
  { phrase: 'Te Amo', lang: 'Español', flag: '🇪🇸' },
  { phrase: 'I Love You', lang: 'Inglés', flag: '🇺🇸' },
  { phrase: 'Je t’aime', lang: 'Francés', flag: '🇫🇷' },
  { phrase: 'Ti amo', lang: 'Italiano', flag: '🇮🇹' },
  { phrase: 'Ich liebe dich', lang: 'Alemán', flag: '🇩🇪' },
  { phrase: 'Eu te amo', lang: 'Portugués', flag: '🇧🇷' },
  { phrase: 'Aishiteru (愛してる)', lang: 'Japonés', flag: '🇯🇵' },
  { phrase: 'Saranghae (사랑해)', lang: 'Coreano', flag: '🇰🇷' },
  { phrase: 'Wǒ ài nǐ (我爱你)', lang: 'Chino Mandarín', flag: '🇨🇳' },
  { phrase: 'Ya tebya lyublyu (Я тебя люблю)', lang: 'Ruso', flag: '🇷🇺' },
  { phrase: 'S’agapó (Σ’ αγαπώ)', lang: 'Griego', flag: '🇬🇷' },
  { phrase: 'Seni seviyorum', lang: 'Turco', flag: '🇹🇷' },
  { phrase: 'Ik hou van jou', lang: 'Holandés', flag: '🇳🇱' },
  { phrase: 'Kocham cię', lang: 'Polaco', flag: '🇵🇱' },
  { phrase: 'Jeg elsker deg', lang: 'Noruego', flag: '🇳🇴' },
  { phrase: 'Jag älskar dig', lang: 'Sueco', flag: '🇸🇪' },
  { phrase: 'Ana bahebak (أنا بحبك)', lang: 'Árabe', flag: '🇸🇦' },
  { phrase: 'Main tumse pyar karta hoon (मैं तुमसे प्यार करता हूँ)', lang: 'Hindi', flag: '🇮🇳' },
  { phrase: 'Mahal kita', lang: 'Filipino', flag: '🇵🇭' },
  { phrase: 'Anh yêu em', lang: 'Vietnamita', flag: '🇻🇳' },
  { phrase: 'Aku cinta kamu', lang: 'Indonesio', flag: '🇮🇩' },
  { phrase: 'Nakupenda', lang: 'Swahili', flag: '🇰🇪' },
  { phrase: 'Chan rak ther (ฉันรักเธอ)', lang: 'Tailandés', flag: '🇹🇭' },
  { phrase: 'T’estimo', lang: 'Catalán', flag: '🇦🇩' },
  { phrase: 'Maite zaitut', lang: 'Vasco', flag: '🇪🇸' },
  { phrase: 'Amote', lang: 'Gallego', flag: '🇪🇸' },
  { phrase: 'Volim te', lang: 'Croata', flag: '🇭🇷' },
  { phrase: 'Szeretlek', lang: 'Húngaro', flag: '🇭🇺' },
  { phrase: 'Miluji tě', lang: 'Checo', flag: '🇨🇿' },
  { phrase: 'Te iubesc', lang: 'Rumano', flag: '🇷🇴' },
  { phrase: 'Obicham te (Обичам те)', lang: 'Búlgaro', flag: '🇧🇬' },
  { phrase: 'Taim i’ ngra leat', lang: 'Irlandés', flag: '🇮🇪' },
  { phrase: 'Rwy’n dy garu di', lang: 'Galés', flag: '🇬🇧' },
  { phrase: 'Ani ohev otakh (אני אוהב אותך)', lang: 'Hebreo', flag: '🇮🇱' },
  { phrase: 'Dooset daram (دوستت دارم)', lang: 'Persa', flag: '🇮🇷' },
  { phrase: 'Mina armastan sind', lang: 'Estonio', flag: '🇪🇪' },
  { phrase: 'Es tevi mīlu', lang: 'Letón', flag: '🇱🇻' },
  { phrase: 'Aš tave myliu', lang: 'Lituano', flag: '🇱🇹' },
  { phrase: 'Rakastan sinua', lang: 'Finés', flag: '🇫🇮' },
  { phrase: 'Aloha wau iā ‘oe', lang: 'Hawaiano', flag: '🌺' },
  { phrase: 'Ke a go rata', lang: 'Setsuana', flag: '🇧🇼' },
  { phrase: 'Ndiyakuthanda', lang: 'Xhosa', flag: '🇿🇦' },
  { phrase: 'Ngiyakuthanda', lang: 'Zulú', flag: '🇿🇦' },
  { phrase: 'Ndimakukonda', lang: 'Chichewa', flag: '🇲🇼' },
  { phrase: 'Kuv hlub koj', lang: 'Hmong', flag: '🌏' },
  { phrase: 'M’bi fe', lang: 'Bambara', flag: '🇲🇱' },
  { phrase: 'Nalingi yo', lang: 'Lingala', flag: '🇨🇬' },
  { phrase: 'Inhobbok', lang: 'Maltés', flag: '🇲🇹' },
];

// Parametric Heart Curve Formula
// x = 16 * sin^3(t)
// y = -(13 * cos(t) - 5 * cos(2t) - 2 * cos(3t) - cos(4t))
function getHeartCoordinates(totalPoints: number, radius = 14) {
  const points = [];
  for (let i = 0; i < totalPoints; i++) {
    const t = (i / totalPoints) * 2 * Math.PI;
    const sinT = Math.sin(t);
    const x = 16 * Math.pow(sinT, 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    points.push({
      x: x * radius,
      y: y * radius,
      angle: t,
    });
  }
  return points;
}

export function HeartLanguagesAnimation() {
  const [revealedCount, setRevealedCount] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speedMs, setSpeedMs] = useState<number>(250);
  const [activeWordIndex, setActiveWordIndex] = useState<number>(0);

  const totalPoints = LOVE_PHRASES.length;
  const heartPoints = useRef(getHeartCoordinates(totalPoints, 10)).current;

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setRevealedCount((prev) => {
        if (prev >= totalPoints) {
          // Completed full heart formation
          confetti({
            particleCount: 100,
            spread: 90,
            origin: { y: 0.5 },
            colors: ['#FF1493', '#FF69B4', '#FF4500', '#FFD700'],
          });
          sounds.playWinSound();
          setIsPlaying(false);
          return totalPoints;
        }
        sounds.playPop();
        setActiveWordIndex(prev);
        return prev + 1;
      });
    }, speedMs);

    return () => clearInterval(timer);
  }, [isPlaying, speedMs, totalPoints]);

  const handleRestart = () => {
    sounds.playPop();
    setRevealedCount(0);
    setActiveWordIndex(0);
    setIsPlaying(true);
  };

  const currentPhrase = LOVE_PHRASES[Math.min(activeWordIndex, LOVE_PHRASES.length - 1)];

  return (
    <section className="w-full max-w-5xl mx-auto px-4 py-8 flex flex-col items-center">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-xs font-bold mb-3 shadow-xs">
          <Globe className="w-3.5 h-3.5 text-pink-500" />
          <span>Amor Sin Fronteras</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-pink-600 via-rose-500 to-red-500 bg-clip-text text-transparent">
          El Corazón Multilingüe 💖
        </h2>
        <p className="text-sm text-pink-800/80 mt-2 max-w-lg mx-auto">
          El amor hacia ti no cabe en un solo idioma. Mira cómo cada "Te Amo" del planeta va construyendo nuestro corazón latiente.
        </p>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center gap-3 mb-6 bg-white/80 backdrop-blur-md px-5 py-2.5 rounded-full border border-pink-200 shadow-md">
        <button
          onClick={() => {
            sounds.playPop();
            setIsPlaying(!isPlaying);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold transition active:scale-95 cursor-pointer"
        >
          {isPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5" />
              <span>Pausar</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" />
              <span>{revealedCount >= totalPoints ? 'Comenzar' : 'Continuar'}</span>
            </>
          )}
        </button>

        <button
          onClick={handleRestart}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pink-50 hover:bg-pink-100 text-pink-700 text-xs font-bold border border-pink-200 transition active:scale-95 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reiniciar</span>
        </button>

        <div className="text-xs text-rose-700 font-extrabold flex items-center gap-1 pl-2 border-l border-pink-200">
          <span>{revealedCount}</span>
          <span className="text-gray-400 font-normal">/ {totalPoints} idiomas</span>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="relative w-full max-w-2xl h-[460px] sm:h-[520px] bg-gradient-to-b from-white/90 via-pink-50/70 to-rose-50/90 rounded-3xl border border-pink-200 shadow-2xl overflow-hidden flex items-center justify-center p-4">
        {/* Decorative Floating Background Pulsing Glow */}
        <div className="absolute w-72 h-72 bg-gradient-to-tr from-pink-400/20 via-rose-300/30 to-red-400/20 rounded-full blur-3xl pointer-events-none animate-pulse" />

        {/* Center Glowing Heart Showcase */}
        <div className="relative z-10 flex flex-col items-center justify-center pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-rose-500 to-pink-500 text-white flex items-center justify-center shadow-2xl border-4 border-white mb-3"
          >
            <Heart className="w-10 h-10 sm:w-12 sm:h-12 fill-white" />
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentPhrase.phrase}
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="text-center bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl border border-pink-200 shadow-lg max-w-[280px]"
            >
              <div className="text-sm font-black text-rose-600 truncate">
                {currentPhrase.flag} {currentPhrase.phrase}
              </div>
              <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                {currentPhrase.lang}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Points Forming the Heart Shape */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {heartPoints.map((point, index) => {
            const isRevealed = index < revealedCount;
            const isCurrent = index === activeWordIndex;
            const item = LOVE_PHRASES[index];

            return (
              <div
                key={index}
                style={{
                  transform: `translate(${point.x}px, ${point.y}px)`,
                }}
                className="absolute transition-all duration-300 flex items-center justify-center"
              >
                {isRevealed && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: isCurrent ? 1.4 : 1, opacity: 1 }}
                    className={`group/tag pointer-events-auto cursor-pointer relative flex items-center justify-center transition-all ${
                      isCurrent
                        ? 'z-30 text-rose-600 font-extrabold scale-125'
                        : 'z-20 text-gray-700 font-semibold'
                    }`}
                    onClick={() => {
                      sounds.playPop();
                      setActiveWordIndex(index);
                    }}
                  >
                    <span
                      className={`text-[9px] sm:text-[11px] px-1.5 py-0.5 rounded-full whitespace-nowrap shadow-xs border transition-all ${
                        isCurrent
                          ? 'bg-rose-500 text-white border-white shadow-md'
                          : 'bg-white/90 hover:bg-pink-100 hover:text-rose-600 text-rose-900/90 border-pink-200/80 backdrop-blur-xs'
                      }`}
                      title={`${item.lang}: ${item.phrase}`}
                    >
                      {item.phrase}
                    </span>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

        {/* Completion Banner */}
        {revealedCount >= totalPoints && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute bottom-4 z-40 bg-white/95 backdrop-blur-md px-6 py-2.5 rounded-full border border-pink-300 shadow-2xl flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
            <span className="text-xs sm:text-sm font-extrabold text-rose-600">
              ¡Corazón Completo! Te amo en cada idioma del mundo, Shany 💕
            </span>
          </motion.div>
        )}
      </div>

      {/* Grid of All Phrases */}
      <div className="w-full mt-8 bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-pink-100 shadow-xl">
        <h4 className="text-xs font-extrabold text-gray-500 uppercase tracking-wider mb-4 text-center">
          Explora los {totalPoints} idiomas de amor:
        </h4>
        <div className="flex flex-wrap gap-2 justify-center max-h-56 overflow-y-auto p-2 scrollbar-thin">
          {LOVE_PHRASES.map((item, idx) => (
            <button
              key={idx}
              onClick={() => {
                sounds.playPop();
                setActiveWordIndex(idx);
                if (idx >= revealedCount) {
                  setRevealedCount(idx + 1);
                }
              }}
              className={`text-xs px-3 py-1.5 rounded-full border transition flex items-center gap-1.5 cursor-pointer ${
                idx === activeWordIndex
                  ? 'bg-rose-500 text-white border-rose-500 shadow-sm font-bold'
                  : idx < revealedCount
                  ? 'bg-pink-50 hover:bg-pink-100 text-pink-800 border-pink-200 font-medium'
                  : 'bg-gray-50 hover:bg-gray-100 text-gray-400 border-gray-200'
              }`}
            >
              <span>{item.flag}</span>
              <span className="font-semibold">{item.phrase}</span>
              <span className="text-[10px] opacity-75">({item.lang})</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
