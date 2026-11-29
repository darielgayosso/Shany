'use client';

import React, { useState, useEffect, useRef } from 'react';
import { PolaroidMemory } from '@/data/albumData';
import {
  Heart,
  MapPin,
  Calendar,
  RotateCw,
  Maximize2,
  Sparkles,
  Filter,
  Plus,
  Trash2,
  Image as ImageIcon,
  X,
  Upload,
} from 'lucide-react';
import { sounds } from '@/lib/soundUtils';
import { getAllPhotos, saveCustomPhoto, deleteCustomPhoto } from '@/lib/photoStorage';
import confetti from 'canvas-confetti';

export function PolaroidGallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>('todas');
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [activeModalPhoto, setActiveModalPhoto] = useState<PolaroidMemory | null>(null);

  // Photos state loaded from defaults + localStorage
  const [allPhotos, setAllPhotos] = useState<PolaroidMemory[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New photo form state
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('Hoy');
  const [newLocation, setNewLocation] = useState('');
  const [newCategory, setNewCategory] = useState<'citas' | 'viajes' | 'risas' | 'especiales'>('especiales');
  const [newBackNote, setNewBackNote] = useState('');
  const [newImagePreview, setNewImagePreview] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setAllPhotos(getAllPhotos());
  }, []);

  const categories = [
    { id: 'todas', label: 'Todas 💕' },
    { id: 'citas', label: 'Citas 🌹' },
    { id: 'viajes', label: 'Viajes ✈️' },
    { id: 'risas', label: 'Risas 😂' },
    { id: 'especiales', label: 'Especiales ✨' },
  ];

  const filteredMemories =
    selectedCategory === 'todas'
      ? allPhotos
      : allPhotos.filter((m) => m.category === selectedCategory);

  const toggleFlip = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    sounds.playPop();
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setNewImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleAddPhotoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newImagePreview) {
      alert('Por favor agrega un título y una imagen para la foto.');
      return;
    }

    const rotations = ['rotate-1', '-rotate-1', 'rotate-2', '-rotate-2', 'rotate-3', '-rotate-3'];
    const randomRotation = rotations[Math.floor(Math.random() * rotations.length)];

    const createdMemory: PolaroidMemory = {
      id: `custom-${Date.now()}`,
      title: newTitle.trim(),
      image: newImagePreview,
      date: newDate.trim() || 'Fecha especial',
      location: newLocation.trim() || undefined,
      category: newCategory,
      backNote: newBackNote.trim() || 'Un momento inolvidable juntos grabado en nuestro corazón.',
      rotation: randomRotation,
    };

    saveCustomPhoto(createdMemory);
    setAllPhotos(getAllPhotos());
    setIsAddModalOpen(false);

    // Reset Form
    setNewTitle('');
    setNewDate('Hoy');
    setNewLocation('');
    setNewBackNote('');
    setNewImagePreview('');

    sounds.playWinSound();
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 },
    });
  };

  const handleDeletePhoto = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('¿Seguro que deseas eliminar este recuerdo del álbum?')) {
      deleteCustomPhoto(id);
      setAllPhotos(getAllPhotos());
      sounds.playPop();
    }
  };

  return (
    <section className="w-full max-w-5xl mx-auto px-4 py-8">
      {/* Title Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-xs font-bold mb-3 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-pink-500" />
          <span>Álbum de Recuerdos Polaroid</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-pink-600 via-rose-500 to-red-500 bg-clip-text text-transparent">
          Nuestras Fotos Especiales 📸
        </h2>
        <p className="text-sm text-pink-800/80 mt-2 max-w-md mx-auto">
          Haz clic en cualquier foto para girarla y leer el secreto al reverso. ¡Ahora también puedes subir nuevas fotos! 💌
        </p>

        {/* Action Button: Add New Photo */}
        <div className="mt-5">
          <button
            onClick={() => {
              sounds.playPop();
              setIsAddModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 hover:from-pink-600 hover:to-rose-600 text-white font-extrabold text-xs shadow-lg hover:shadow-pink-300/50 transition-all active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Agregar Nueva Foto al Álbum ✨</span>
          </button>
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
        <Filter className="w-4 h-4 text-pink-400 mr-1 hidden sm:inline" />
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              sounds.playPop();
              setSelectedCategory(cat.id);
            }}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all transform active:scale-95 shadow-sm ${
              selectedCategory === cat.id
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-pink-200 shadow-md scale-105'
                : 'bg-white text-gray-600 hover:bg-pink-50 hover:text-pink-600 border border-pink-100'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid of Polaroid Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
        {filteredMemories.map((memory) => {
          const isFlipped = flippedCards[memory.id] || false;
          const isCustom = memory.id.startsWith('custom-');

          return (
            <div
              key={memory.id}
              className={`group perspective cursor-pointer transition-transform duration-300 hover:scale-[1.02] ${
                memory.rotation || ''
              }`}
              onClick={() => toggleFlip(memory.id)}
            >
              <div
                className={`relative w-full h-[400px] transition-transform duration-700 transform-style-3d shadow-xl hover:shadow-2xl rounded-2xl ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* FRONT OF POLAROID */}
                <div className="absolute inset-0 w-full h-full bg-white border border-pink-100 p-4 rounded-2xl shadow-inner flex flex-col justify-between backface-hidden">
                  {/* Decorative Washi Tape */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-pink-200/60 backdrop-blur-xs border border-pink-300/40 rotate-1 rounded-sm shadow-xs z-20 pointer-events-none flex items-center justify-center">
                    <span className="text-[10px] text-pink-700/60 font-mono">
                      {memory.date}
                    </span>
                  </div>

                  {/* Photo Container */}
                  <div className="relative w-full h-64 bg-pink-50 rounded-lg overflow-hidden border border-pink-100/50 mt-2">
                    <img
                      src={memory.image}
                      alt={memory.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-2 right-2 flex gap-1 z-10">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          sounds.playPop();
                          setActiveModalPhoto(memory);
                        }}
                        className="p-1.5 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-xs transition"
                        title="Ver en pantalla completa"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>

                      {isCustom && (
                        <button
                          onClick={(e) => handleDeletePhoto(memory.id, e)}
                          className="p-1.5 bg-red-500/80 hover:bg-red-600 text-white rounded-full backdrop-blur-xs transition"
                          title="Eliminar foto subida"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Polaroid Bottom Label */}
                  <div className="pt-3 pb-1 flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="font-bold text-gray-800 text-base leading-tight truncate">
                        {memory.title}
                      </h3>
                      {memory.location && (
                        <p className="text-xs text-rose-500 flex items-center gap-1 mt-1 font-medium">
                          <MapPin className="w-3 h-3 text-rose-400" />
                          <span>{memory.location}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-pink-100/60 text-[11px] text-pink-600 font-semibold">
                      <span className="flex items-center gap-1 text-gray-400">
                        <Calendar className="w-3 h-3 text-pink-400" />
                        {memory.date}
                      </span>
                      <span className="flex items-center gap-1 text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-100">
                        Girar nota <RotateCw className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* BACK OF POLAROID (Secret Note) */}
                <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-amber-50 to-pink-50/80 border-2 border-pink-200 p-6 rounded-2xl shadow-xl flex flex-col justify-between rotate-y-180 backface-hidden overflow-hidden">
                  <div className="flex items-center justify-between border-b border-pink-200/70 pb-2">
                    <span className="text-xs font-bold text-rose-600 flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                      Mensaje Secreto
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono">
                      {memory.date}
                    </span>
                  </div>

                  <div className="flex-1 flex items-center justify-center my-4 px-2">
                    <p className="text-sm sm:text-base font-serif italic text-gray-700 leading-relaxed text-center">
                      "{memory.backNote}"
                    </p>
                  </div>

                  <div className="pt-3 border-t border-pink-200/70 flex items-center justify-between text-xs text-pink-600 font-medium">
                    <span className="italic text-gray-500">Con todo mi amor, Dariel</span>
                    <button
                      onClick={(e) => toggleFlip(memory.id, e)}
                      className="flex items-center gap-1 px-3 py-1 bg-white hover:bg-pink-100 rounded-full border border-pink-200 shadow-xs text-rose-600 text-xs font-bold"
                    >
                      Volver a foto <RotateCw className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {activeModalPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setActiveModalPhoto(null)}
        >
          <div
            className="relative bg-white rounded-3xl overflow-hidden max-w-2xl w-full shadow-2xl border border-pink-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModalPhoto(null)}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition"
            >
              ✕
            </button>
            <div className="max-h-[70vh] w-full bg-black flex items-center justify-center">
              <img
                src={activeModalPhoto.image}
                alt={activeModalPhoto.title}
                className="max-h-[70vh] w-full object-contain"
              />
            </div>
            <div className="p-6 bg-white">
              <h3 className="text-xl font-extrabold text-gray-900">
                {activeModalPhoto.title}
              </h3>
              <p className="text-xs text-rose-500 font-medium mt-1 flex items-center gap-2">
                <span>📅 {activeModalPhoto.date}</span>
                {activeModalPhoto.location && <span>📍 {activeModalPhoto.location}</span>}
              </p>
              <div className="mt-4 p-4 rounded-xl bg-pink-50 border border-pink-100">
                <p className="text-sm italic text-gray-700 font-serif">
                  "{activeModalPhoto.backNote}"
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Add New Photo */}
      {isAddModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setIsAddModalOpen(false)}
        >
          <div
            className="relative bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-pink-200 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-pink-500 text-white flex items-center justify-center shadow-md">
                <ImageIcon className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-black text-gray-800">
                Agregar Recuerdo al Álbum 📸
              </h3>
            </div>

            <form onSubmit={handleAddPhotoSubmit} className="space-y-4">
              {/* File Upload Selector */}
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  Selecciona tu Foto:
                </label>
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                />

                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full h-44 rounded-2xl border-2 border-dashed border-pink-300 hover:border-pink-500 bg-pink-50/50 hover:bg-pink-50 flex flex-col items-center justify-center cursor-pointer transition overflow-hidden relative"
                >
                  {newImagePreview ? (
                    <img
                      src={newImagePreview}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-pink-600">
                      <Upload className="w-7 h-7 text-pink-500 animate-bounce" />
                      <span className="text-xs font-bold">Haz clic para subir una foto</span>
                      <span className="text-[10px] text-gray-400">JPG, PNG, WebP</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Title Input */}
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  Título del Recuerdo:
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Tarde de helados juntos 🍦"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full text-xs font-medium p-2.5 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-pink-50/30"
                />
              </div>

              {/* Date & Location */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Fecha:</label>
                  <input
                    type="text"
                    placeholder="Ej. 16 de Agosto"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full text-xs font-medium p-2.5 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-pink-50/30"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Lugar (opcional):</label>
                  <input
                    type="text"
                    placeholder="Ej. En el parque"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    className="w-full text-xs font-medium p-2.5 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-pink-50/30"
                  />
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Categoría:</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as any)}
                  className="w-full text-xs font-medium p-2.5 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-pink-50/30"
                >
                  <option value="especiales">Especiales ✨</option>
                  <option value="citas">Citas 🌹</option>
                  <option value="viajes">Viajes ✈️</option>
                  <option value="risas">Risas 😂</option>
                </select>
              </div>

              {/* Back note text */}
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  Dedicatoria o anécdota al reverso:
                </label>
                <textarea
                  rows={3}
                  placeholder="Lo que sentiste en ese momento o lo que le quieres recordar a Shany..."
                  value={newBackNote}
                  onChange={(e) => setNewBackNote(e.target.value)}
                  className="w-full text-xs font-medium p-2.5 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-pink-50/30 resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 hover:from-pink-600 hover:to-rose-600 text-white font-extrabold text-xs shadow-lg transition active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Guardar Foto en el Álbum</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
