import type { ImageSourcePropType } from 'react-native';

// Local photos (same files as the web prototype). Metro needs static require calls.
export const PHOTO = {
  'agadir': require('../assets/photos/agadir.jpg'),
  'ain-diab': require('../assets/photos/ain-diab.jpg'),
  'bahia': require('../assets/photos/bahia.jpg'),
  'cap': require('../assets/photos/cap.jpg'),
  'city-agadir': require('../assets/photos/city-agadir.jpg'),
  'city-casablanca': require('../assets/photos/city-casablanca.jpg'),
  'city-essaouira': require('../assets/photos/city-essaouira.jpg'),
  'city-marrakech': require('../assets/photos/city-marrakech.jpg'),
  'city-tangier': require('../assets/photos/city-tangier.jpg'),
  'dining': require('../assets/photos/dining.jpg'),
  'hafa': require('../assets/photos/hafa.jpg'),
  'hammam': require('../assets/photos/hammam.jpg'),
  'hassan': require('../assets/photos/hassan.jpg'),
  'hero': require('../assets/photos/hero.jpg'),
  'kite': require('../assets/photos/kite.jpg'),
  'ourika': require('../assets/photos/ourika.jpg'),
  'paradise': require('../assets/photos/paradise.jpg'),
  'port': require('../assets/photos/port.jpg'),
  'quad': require('../assets/photos/quad.jpg'),
  'riad': require('../assets/photos/riad.jpg'),
  'rooftop': require('../assets/photos/rooftop.jpg'),
  'surf': require('../assets/photos/surf.jpg'),
} satisfies Record<string, ImageSourcePropType>;

export type PhotoSlug = keyof typeof PHOTO;

export const photo = (slug: string): ImageSourcePropType =>
  PHOTO[slug as PhotoSlug] ?? PHOTO.hero;
