'use client';

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, Sparkles, Printer, Heart, RefreshCw, Copy, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '@/lib/soundUtils';

interface CustomLetterBuilderProps {
  recipientName: string;
}

const TEMPLATES = [
  {
    title: 'Amor Eterno 💖',
    body: `Mi amor hermoso,\n\nDesde que llegaste a mi vida cada segundo tiene más luz y alegría. No hay palabras suficientes para describir cuánto te amo, lo feliz que me haces y lo agradecido que estoy con la vida por tenerte a mi lado.\n\nEres mi hogar, mi refugio y mi persona favorita en todo el universo. Te elijo hoy, mañana y siempre.`,
  },
  {
    title: 'Agradecimiento Dulce 🌸',
    body: `Mi cielo,\n\nQuería escribirte esto para darte las gracias por ser tan especial, por tus abrazos cálidos que calman todo y por hacerme sonreír incluso en los días difíciles.\n\nTu dulzura y tu amor son el mejor regalo que podría desear. Te amo con todo mi corazón.`,
  },
  {
    title: 'Mi Promesa Contigo ✨',
    body: `Para el amor de mi vida,\n\nPrometo escucharte siempre, sostener tu mano en las buenas y en las malas, celebrar tus victorias y hacerte sonreír cada vez que lo necesites.\n\nContigo quiero construir miles de memorias más. Gracias por ser mi novia hermosa, te amo infinitamente.`,
  },
];

export function CustomLetterBuilder({ recipientName }: CustomLetterBuilderProps) {
  const [toName, setToName] = useState(recipientName || 'Shany');
  const [fromName, setFromName] = useState('Dariel');
  const [title, setTitle] = useState('Para mi persona favorita');
  const [letterBody, setLetterBody] = useState(TEMPLATES[0].body);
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

    // Open print window styled for PDF / printer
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
                margin: 20mm;
              }
              body {
                margin: 0;
                padding: 0;
                font-family: 'Georgia', 'Times New Roman', serif;
                background: white;
                color: #2D3748;
              }
              .letter-card {
                max-width: 650px;
                margin: 0 auto;
                padding: 40px;
                border: 2px solid #FBCFE8;
                border-radius: 20px;
                background: ${
                  paperStyle === 'vintage'
                    ? '#FFFBEB'
                    : paperStyle === 'romantic'
                    ? '#FFF5F7'
                    : '#FFFFFF'
                };
                box-shadow: none;
                position: relative;
              }
              .heart-icon {
                text-align: center;
                font-size: 28px;
                margin-bottom: 12px;
                color: #E11D48;
              }
              h1 {
                text-align: center;
                font-size: 24px;
                color: #BE185D;
                margin-bottom: 24px;
                font-weight: bold;
              }
              .salute {
                font-size: 16px;
                font-weight: bold;
                color: #9D174D;
                margin-bottom: 16px;
              }
              .content {
                font-size: 15px;
                line-height: 1.8;
                white-space: pre-line;
                text-align: justify;
                color: #374151;
              }
              .signature {
                margin-top: 40px;
                text-align: right;
                font-size: 16px;
                font-style: italic;
                color: #BE185D;
              }
              .footer-stamp {
                text-align: center;
                margin-top: 30px;
                font-size: 11px;
                color: #9CA3AF;
                border-top: 1px dashed #FBCFE8;
                padding-top: 10px;
              }
            </style>
          </head>
          <body>
            <div class="letter-card">
              <div class="heart-icon">💖</div>
              <h1>${title}</h1>
              <div class="salute">Para: ${toName}</div>
              <div class="content">${letterBody}</div>
              <div class="signature">Con todo mi amor,<br/><strong>${fromName}</strong> ✨</div>
              <div class="footer-stamp">Shariel 💕 • Hecho con amor</div>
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

          {/* Plantillas Rápidas */}
          <div>
            <label className="text-xs font-bold text-gray-600 block mb-1">
              Plantillas de inspiración:
            </label>
            <div className="flex gap-2 flex-wrap">
              {TEMPLATES.map((tmpl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    setTitle(tmpl.title);
                    setLetterBody(tmpl.body);
                  }}
                  className="text-xs px-2.5 py-1 bg-pink-50 hover:bg-pink-100 text-pink-700 font-semibold rounded-full border border-pink-200 transition"
                >
                  {tmpl.title}
                </button>
              ))}
            </div>
          </div>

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
              rows={8}
              value={letterBody}
              onChange={(e) => setLetterBody(e.target.value)}
              placeholder="Escribe aquí tus sentimientos más bonitos..."
              className="w-full text-xs font-medium p-3 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-pink-50/40 leading-relaxed resize-none"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-600 block mb-1.5">Estilo de Hoja:</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'romantic', label: 'Romántico 🌸', bg: 'bg-rose-50' },
                { id: 'vintage', label: 'Vintage 📜', bg: 'bg-amber-50' },
                { id: 'minimal', label: 'Blanco Puro 🤍', bg: 'bg-white' },
              ].map((style) => (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    setPaperStyle(style.id as any);
                  }}
                  className={`text-[11px] font-bold p-2 rounded-xl border transition ${
                    paperStyle === style.id
                      ? 'border-rose-500 bg-rose-100/70 text-rose-700 shadow-sm'
                      : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                  }`}
                >
                  {style.label}
                </button>
              ))}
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

        {/* Live Preview Card (7 cols) */}
        <div className="lg:col-span-7">
          <div className="text-xs font-bold text-gray-500 mb-2 flex items-center gap-1.5 px-2">
            <span>Vista previa en vivo:</span>
          </div>

          <div
            ref={printRef}
            className={`w-full min-h-[460px] rounded-3xl p-8 sm:p-10 shadow-2xl border transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
              paperStyle === 'vintage'
                ? 'bg-amber-50/90 border-amber-200/80 text-amber-950'
                : paperStyle === 'romantic'
                ? 'bg-gradient-to-b from-rose-50/90 to-pink-50/90 border-pink-200 text-gray-800'
                : 'bg-white border-gray-200 text-gray-800'
            }`}
          >
            {/* Watermark Heart */}
            <div className="absolute top-4 right-4 text-pink-200/30 pointer-events-none">
              <Heart className="w-36 h-36 fill-current" />
            </div>

            <div>
              {/* Header */}
              <div className="text-center mb-6">
                <div className="w-10 h-10 mx-auto rounded-full bg-rose-500 text-white flex items-center justify-center shadow-md mb-2">
                  <Heart className="w-5 h-5 fill-white" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-rose-600 font-serif">
                  {title || 'Carta de Amor'}
                </h3>
                <div className="text-xs font-bold text-rose-700/80 mt-1">
                  Para: <span className="underline decoration-pink-300">{toName}</span>
                </div>
              </div>

              {/* Body */}
              <div className="font-serif text-sm sm:text-base leading-relaxed whitespace-pre-line text-gray-700 bg-white/40 p-4 sm:p-6 rounded-2xl border border-pink-100/60 shadow-xs">
                {letterBody || 'Tu carta aparecerá aquí...'}
              </div>
            </div>

            {/* Signature & Stamp */}
            <div className="mt-8 pt-4 border-t border-pink-200/60 flex items-center justify-between text-xs text-rose-600 font-serif">
              <span className="italic text-gray-400">Shariel 💕</span>
              <div className="text-right">
                <span className="block text-gray-500 italic">Con todo mi amor,</span>
                <span className="font-bold text-rose-700 text-sm">{fromName} ✨</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
