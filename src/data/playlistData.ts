export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
}

export const PLAYLIST: Track[] = [
  {
    id: 'collide',
    title: 'Collide',
    artist: 'Paris Jackson',
    url: '/audio/collide.mp3',
  },
  {
    id: 'tus-ojos',
    title: 'Tus Ojos',
    artist: 'Los Cafres',
    url: '/audio/tus-ojos.mp3',
  },
  {
    id: 'casi-que-me-pierdo',
    title: 'Casi Que Me Pierdo',
    artist: 'Los Cafres',
    url: '/audio/casi-que-me-pierdo.mp3',
  },
  {
    id: 'mas-de-mil-veces',
    title: 'Más de Mil Veces',
    artist: 'Norykko',
    url: '/audio/mas-de-mil-veces.mp3',
  },
  {
    id: 'no-signal',
    title: 'No Signal',
    artist: 'Embers',
    url: '/audio/no-signal.mp3',
  },
];
