
export interface FeaturedAnimal {
  name: string;
  description: string;
  imageHint: string;
}

export interface AnimalInfo {
  name: string;
  scientificName: string;
  era: string;
  period: string;
  description: string;
  evolutionarySignificance: string;
  habitat: string;
  extinct: boolean;
  imageUrl?: string;
}

export enum HistoricalEra {
  PALEOZOIC = 'Paleozoikum',
  MESOZOIC = 'Mesozoikum',
  CENOZOIC = 'Kenozoikum',
  MODERN = 'Modern'
}

export interface EraDetail {
  id: HistoricalEra;
  title: string;
  years: string;
  description: string;
  featuredAnimals: FeaturedAnimal[];
  color: string;
  bgClass: string;
}
