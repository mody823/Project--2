export type Theme = {
  bg: string;
  sf: string;
  sf2: string;
  ink: string;
  ink2: string;
  mu: string;
  ln: string;
  ln2: string;
  ac: string;
  dark: boolean;
};

export const LIGHT: Theme = {
  bg: '#F6F5F2',
  sf: '#FFFFFF',
  sf2: '#EFEDE8',
  ink: '#1B1A18',
  ink2: '#3D3A36',
  mu: '#6E6961',
  ln: '#E5E2DC',
  ln2: '#CFCBC3',
  ac: '#8B5E3C',
  dark: false,
};

export const DARK: Theme = {
  bg: '#121211',
  sf: '#1B1A18',
  sf2: '#23211D',
  ink: '#F1EFEA',
  ink2: '#D8D4CC',
  mu: '#A09B92',
  ln: '#2C2A26',
  ln2: '#3B3833',
  ac: '#C08A62',
  dark: true,
};

// Summer mode accent, one per scheme.
export const SUMMER_AC: Record<'light' | 'dark', string> = {
  light: '#A0773A',
  dark: '#C39A5B',
};

// Font families loaded in the root layout.
export const F = {
  r: 'Inter_400Regular',
  m: 'Inter_500Medium',
  sb: 'Inter_600SemiBold',
  b: 'Inter_700Bold',
  h: 'Newsreader_600SemiBold',
  hm: 'Newsreader_500Medium',
};
