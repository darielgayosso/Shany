'use client';

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, Sparkles, Heart, Copy, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '@/lib/soundUtils';

interface CustomLetterBuilderProps {
  recipientName: string;
}

export function CustomLetterBuilder({ recipientName }: CustomLetterBuilderProps) {
  const [toName, setToName] = useState(recipientName || 'Shany');
  const [fromName, setFromName] = useState('Dariel');
  const [title, setTitle] = useState('Para mi persona favorita');
  const [letterBody, setLetterBody] = useState(
    `Mi amor hermoso,\n\nDesde que llegaste a mi vida cada segundo tiene más luz y alegría. No hay palabras suficientes para describir cuánto te amo, lo feliz que me haces y lo agradecido que estoy con la vida por tenerte a mi lado.\n\nEres mi hogar, mi refugio y mi persona favorita en todo el universo. Te elijo hoy, mañana y siempre.`
  );
  const [paperStyle, setPaperStyle] = useState<'vintage' | 'romantic' | 'minimal'>('romantic');
  const [copied, setCopied] = useState(false);

  const printRef = useRef<HTMLDivElement>(null);

  const handlePrintOrDownload = () => {
    sounds.playWinSound();
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#FF69B4', '#FF1493', '#FFB6C1', '#FF4500'],
    });

    const printContents = printRef.current?.innerHTML;
    if (!printContents) return;

    // Window style based on paperStyle
    let printBg = '#FFF0F5';
    let printBorder = '4px double #F43F5E';
    let printTextColor = '#881337';
    let printHeadingColor = '#E11D48';
    let printFont = "'Georgia', serif";

    if (paperStyle === 'vintage') {
      printBg = '#FBF2D5';
      printBorder = '8px double #92400E';
      printTextColor = '#451A03';
      printHeadingColor = '#78350F';
      printFont = "'Palatino Linotype', 'Book Antiqua', Palatino, serif";
    } else if (paperStyle === 'minimal') {
      printBg = '#FFFFFF';
      printBorder = '1px solid #E2E8F0';
      printTextColor = '#0F172A';
      printHeadingColor = '#1E293B';
      printFont = "system-ui, -apple-system, sans-serif";
    }

    const printWindow = window.open('', '_blank', 'width=850,height=900');
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>Carta para ${toName} - Shariel</title>
            <style>
              @page {
                size: A4 portrait;
                margin: 15mm;
              }
              body {
                margin: 0;
                padding: 0;
                font-family: ${printFont};
                background: white;
                color: ${printTextColor};
              }
              .letter-card {
                max-width: 680px;
                margin: 20px auto;
                padding: 45px 50px;
                border: ${printBorder};
                border-radius: ${paperStyle === 'minimal' ? '8px' : '24px'};
                background: ${printBg};
                box-shadow: none;
                position: relative;
              }
              .heart-icon {
                text-align: center;
                font-size: 32px;
                margin-bottom: 12px;
              }
              h1 {
                text-align: center;
                font-size: 26px;
                color: ${printHeadingColor};
                margin-bottom: 24px;
                font-weight: 900;
                letter-spacing: ${paperStyle === 'minimal' ? '1px' : 'normal'};
              }
              .salute {
                font-size: 16px;
                font-weight: bold;
                color: ${printHeadingColor};
                margin-bottom: 18px;
              }
              .content {
                font-size: 15px;
                line-height: 1.9;
                white-space: pre-line;
                text-align: justify;
                color: ${printTextColor};
              }
              .signature {
                margin-top: 40px;
                text-align: right;
                font-size: 16px;
                font-style: italic;
                color: ${printHeadingColor};
              }
              .footer-stamp {
                text-align: center;
                margin-top: 35px;
                font-size: 11px;
                opacity: 0.6;
                border-top: 1px dashed rgba(0,0,0,0.15);
                padding-top: 12px;
              }
            </style>
          </head>
          <body>
            <div class="letter-card">
              <div class="heart-icon">${paperStyle === 'vintage' ? '📜' : paperStyle === 'minimal' ? '🖤' : '💖'}</div>
              <h1>${title}</h1>
              <div class="salute">Para: ${toName}</div>
              <div class="content">${letterBody}</div>
              <div class="signature">Con todo mi amor,<br/><strong>${fromName}</strong> ✨</div>
              <div class="footer-stamp">Shariel 💕 • Hecho con todo mi amor</div>
            </div>
            <script>
              window.onload = function() {
                window.focus();
                window.print();
                setTimeout(() => window.close(), 1000);
              };
            </script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  const handleCopy = () => {
    sounds.playPop();
    const fullText = `${title}\n\nPara: ${toName}\n\n${letterBody}\n\nCon todo mi amor,\n${fromName} ✨`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="w-full max-w-4xl mx-auto px-4 py-8">
      {/* Title */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-xs font-bold mb-3 shadow-xs">
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          <span>Creador de Cartas Románticas</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-pink-600 via-rose-500 to-red-500 bg-clip-text text-transparent">
          Escribe y Descarga tu Carta 💌
        </h2>
        <p className="text-sm text-pink-800/80 mt-2 max-w-md mx-auto">
          Personaliza tu carta de amor, dale estilo y descárgala o imprímela en PDF lista para regalar.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Editor Controls (5 cols) */}
        <div className="lg:col-span-5 bg-white/90 backdrop-blur-md rounded-3xl p-6 border border-pink-100 shadow-xl space-y-4">
          <h3 className="font-extrabold text-gray-800 text-base flex items-center gap-2 border-b border-pink-100 pb-3">
            <Sparkles className="w-4 h-4 text-pink-500" />
            <span>Personalizar Carta</span>
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-gray-600 block mb-1">Para:</label>
              <input
                type="text"
                value={toName}
                onChange={(e) => setToName(e.target.value)}
                className="w-full text-xs font-medium p-2.5 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-pink-50/40"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 block mb-1">De:</label>
              <input
                type="text"
                value={fromName}
                onChange={(e) => setFromName(e.target.value)}
                className="w-full text-xs font-medium p-2.5 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-pink-50/40"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-600 block mb-1">Título de la Carta:</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full text-xs font-medium p-2.5 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-pink-50/40"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-600 block mb-1">Contenido de la Carta:</label>
            <textarea
              rows={9}
              value={letterBody}
              onChange={(e) => setLetterBody(e.target.value)}
              placeholder="Escribe aquí tus sentimientos más bonitos..."
              className="w-full text-xs font-medium p-3 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-pink-50/40 leading-relaxed resize-none"
            />
          </div>

          {/* Selector de estilos mucho más visual y contrastante */}
          <div>
            <label className="text-xs font-bold text-gray-700 block mb-2">
              Estilo de Hoja:
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  sounds.playPop();
                  setPaperStyle('romantic');
                }}
                className={`flex flex-col items-center gap-1 p-2.5 rounded-2xl border-2 transition text-center cursor-pointer ${
                  paperStyle === 'romantic'
                    ? 'border-pink-500 bg-gradient-to-br from-pink-100 to-rose-200 text-rose-800 font-extrabold shadow-md scale-102 ring-2 ring-pink-300'
                    : 'border-pink-200 bg-rose-50/70 hover:bg-rose-100/60 text-gray-600'
                }`}
              >
                <span className="text-lg">🌸</span>
                <span className="text-[11px] font-bold">Romántico</span>
                <span className="text-[9px] opacity-75">Rosa pastel</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  sounds.playPop();
                  setPaperStyle('vintage');
                }}
                className={`flex flex-col items-center gap-1 p-2.5 rounded-2xl border-2 transition text-center cursor-pointer ${
                  paperStyle === 'vintage'
                    ? 'border-amber-600 bg-gradient-to-br from-amber-100 to-amber-200 text-amber-950 font-extrabold shadow-md scale-102 ring-2 ring-amber-400'
                    : 'border-amber-200 bg-amber-50/70 hover:bg-amber-100/60 text-gray-600'
                }`}
              >
                <span className="text-lg">📜</span>
                <span className="text-[11px] font-bold">Vintage</span>
                <span className="text-[9px] opacity-75">Pergamino oro</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  sounds.playPop();
                  setPaperStyle('minimal');
                }}
                className={`flex flex-col items-center gap-1 p-2.5 rounded-2xl border-2 transition text-center cursor-pointer ${
                  paperStyle === 'minimal'
                    ? 'border-slate-800 bg-gradient-to-br from-slate-100 to-slate-200 text-slate-900 font-extrabold shadow-md scale-102 ring-2 ring-slate-400'
                    : 'border-slate-200 bg-white hover:bg-slate-50 text-gray-600'
                }`}
              >
                <span className="text-lg">🤍</span>
                <span className="text-[11px] font-bold">Minimal</span>
                <span className="text-[9px] opacity-75">Blanco puro</span>
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={handlePrintOrDownload}
              className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 hover:from-pink-600 hover:to-rose-600 text-white font-extrabold text-xs shadow-lg hover:shadow-pink-300/60 transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Descargar / Imprimir Carta (PDF) 📄</span>
            </button>

            <button
              onClick={handleCopy}
              className="w-full py-2 px-3 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-700 font-bold text-xs border border-pink-200 transition flex items-center justify-center gap-1.5"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? '¡Copiado al portapapeles!' : 'Copiar Texto'}</span>
            </button>
          </div>
        </div>

        {/* Live Preview Card (7 cols) - Distinct visual themes */}
        <div className="lg:col-span-7">
          <div className="text-xs font-bold text-gray-500 mb-2 flex items-center gap-1.5 px-2">
            <span>Vista previa en vivo:</span>
            <span className="text-rose-500 font-semibold">
              ({paperStyle === 'vintage' ? 'Estilo Pergamino Antiguo' : paperStyle === 'romantic' ? 'Estilo Romántico Floral' : 'Estilo Moderno Minimalista'})
            </span>
          </div>

          <div
            ref={printRef}
            className={`w-full min-h-[490px] rounded-3xl p-8 sm:p-10 shadow-2xl transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
              paperStyle === 'vintage'
                ? 'bg-[#FBF2D5] border-8 border-double border-[#B45309] text-[#451A03] shadow-amber-900/20'
                : paperStyle === 'romantic'
                ? 'bg-gradient-to-b from-[#FFF0F5] to-[#FFE4E6] border-4 border-dashed border-[#FB7185] text-[#881337] shadow-pink-500/20'
                : 'bg-white border-2 border-slate-200 text-slate-800 shadow-slate-300/40'
            }`}
          >
            {/* Theme Watermarks & Ornaments */}
            {paperStyle === 'vintage' && (
              <>
                <div className="absolute top-2 left-2 text-2xl text-amber-700/40 select-none">❧</div>
                <div className="absolute top-2 right-2 text-2xl text-amber-700/40 select-none">❧</div>
                <div className="absolute bottom-2 left-2 text-2xl text-amber-700/40 select-none">❧</div>
                <div className="absolute bottom-2 right-2 text-2xl text-amber-700/40 select-none">❧</div>
                <div className="absolute inset-0 bg-[radial-gradient(#92400e_1px,transparent_1px)] [background-size:16px_16px] opacity-5 pointer-events-none" />
              </>
            )}

            {paperStyle === 'romantic' && (
              <div className="absolute top-4 right-4 text-pink-300/40 pointer-events-none">
                <Heart className="w-40 h-40 fill-current" />
              </div>
            )}

            {paperStyle === 'minimal' && (
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-slate-400 via-rose-400 to-slate-400" />
            )}

            <div className="relative z-10">
              {/* Header */}
              <div className="text-center mb-6">
                <div
                  className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center shadow-md mb-2 ${
                    paperStyle === 'vintage'
                      ? 'bg-amber-800 text-amber-100 border-2 border-amber-500'
                      : paperStyle === 'romantic'
                      ? 'bg-gradient-to-tr from-rose-500 to-pink-500 text-white border-2 border-white'
                      : 'bg-slate-900 text-white'
                  }`}
                >
                  {paperStyle === 'vintage' ? '📜' : paperStyle === 'minimal' ? '🖤' : <Heart className="w-6 h-6 fill-white" />}
                </div>

                <h3
                  className={`text-2xl font-black ${
                    paperStyle === 'vintage'
                      ? 'font-serif text-[#78350F] tracking-wide'
                      : paperStyle === 'romantic'
                      ? 'font-serif text-[#BE123C]'
                      : 'font-sans text-slate-900 tracking-tight'
                  }`}
                >
                  {title || 'Carta de Amor'}
                </h3>

                <div
                  className={`text-xs font-bold mt-1 ${
                    paperStyle === 'vintage'
                      ? 'text-[#92400E]'
                      : paperStyle === 'romantic'
                      ? 'text-rose-600'
                      : 'text-slate-500 uppercase tracking-wider'
                  }`}
                >
                  Para: <span className="underline decoration-pink-300">{toName}</span>
                </div>
              </div>

              {/* Body */}
              <div
                className={`p-5 sm:p-7 rounded-2xl text-sm sm:text-base leading-relaxed whitespace-pre-line shadow-xs ${
                  paperStyle === 'vintage'
                    ? 'font-serif bg-[#FDE68A]/30 border border-[#F59E0B]/40 text-[#451A03]'
                    : paperStyle === 'romantic'
                    ? 'font-serif bg-white/70 border border-pink-200 text-[#881337]'
                    : 'font-sans bg-slate-50 border border-slate-200 text-slate-800'
                }`}
              >
                {letterBody || 'Tu carta aparecerá aquí...'}
              </div>
            </div>

            {/* Signature & Stamp */}
            <div
              className={`relative z-10 mt-8 pt-4 border-t flex items-center justify-between text-xs ${
                paperStyle === 'vintage'
                  ? 'border-amber-400/60 text-[#78350F] font-serif'
                  : paperStyle === 'romantic'
                  ? 'border-pink-300/80 text-rose-600 font-serif'
                  : 'border-slate-200 text-slate-600 font-sans'
              }`}
            >
              <span className="italic font-bold">Shariel 💕</span>
              <div className="text-right">
                <span className="block italic opacity-80">Con todo mi amor,</span>
                <span className="font-extrabold text-sm">{fromName} ✨</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
