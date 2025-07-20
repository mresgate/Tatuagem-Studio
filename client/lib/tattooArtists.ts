// Lista centralizada de tatuadoras com persistência em localStorage
export type TattooArtist = {
  id: string;
  name: string;
  specialty: string;
  avatar?: string;
};

const STORAGE_KEY = 'tattooArtists';
const MAX_ARTISTS = 3;

// Inicializa com Ana Resgate se não houver nada salvo
function getInitialArtists(): TattooArtist[] {
  return [
    {
      id: '1',
      name: 'Ana Resgate',
      specialty: 'Especialidade',
      avatar: '/placeholder.svg',
    },
    {
      id: '2',
      name: 'Tatuadora Virtual 1',
      specialty: 'Realismo',
      avatar: '/placeholder.svg',
    },
    {
      id: '3',
      name: 'Tatuadora Virtual 2',
      specialty: 'Old School',
      avatar: '/placeholder.svg',
    },
  ];
}

export function getTattooArtists(): TattooArtist[] {
  if (typeof window === 'undefined') return [];
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : getInitialArtists();
}

export function addTattooArtist(artist: TattooArtist): boolean {
  // Busca novamente do localStorage para garantir atomicidade
  const saved = localStorage.getItem(STORAGE_KEY);
  const artists: TattooArtist[] = saved ? JSON.parse(saved) : getInitialArtists();
  if (artists.length >= MAX_ARTISTS) return false;
  artists.push(artist);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(artists));
  return true;
}

export function removeTattooArtist(id: string): void {
  const artists = getTattooArtists().filter((a) => a.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(artists));
}

export function canAddTattooArtist(): boolean {
  return getTattooArtists().length < MAX_ARTISTS;
} 