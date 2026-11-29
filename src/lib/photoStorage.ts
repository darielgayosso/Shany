import { PolaroidMemory, albumData } from '@/data/albumData';

const CUSTOM_PHOTOS_KEY = 'shariel_custom_photos_v1';

export function getCustomPhotos(): PolaroidMemory[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CUSTOM_PHOTOS_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading custom photos:', err);
    return [];
  }
}

export function saveCustomPhoto(photo: PolaroidMemory): PolaroidMemory[] {
  if (typeof window === 'undefined') return [];
  try {
    const current = getCustomPhotos();
    const updated = [photo, ...current];
    localStorage.setItem(CUSTOM_PHOTOS_KEY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error('Error saving custom photo:', err);
    return getCustomPhotos();
  }
}

export function deleteCustomPhoto(id: string): PolaroidMemory[] {
  if (typeof window === 'undefined') return [];
  try {
    const current = getCustomPhotos();
    const updated = current.filter((p) => p.id !== id);
    localStorage.setItem(CUSTOM_PHOTOS_KEY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error('Error deleting custom photo:', err);
    return getCustomPhotos();
  }
}

export function getAllPhotos(): PolaroidMemory[] {
  const custom = getCustomPhotos();
  return [...custom, ...albumData.polaroids];
}
