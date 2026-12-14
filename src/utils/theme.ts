import { ColorScheme } from '../types';

export interface SchemeConfig {
  id: ColorScheme;
  labelEn: string;
  labelBm: string;
  primarySwatch: string;
  accentSwatch: string;
  primaryDarkSwatch: string;
  accentDarkSwatch: string;
}

export const COLOR_SCHEMES: Record<ColorScheme, SchemeConfig> = {
  classic: {
    id: 'classic',
    labelEn: 'Emerald & Crimson',
    labelBm: 'Zamrud & Merah',
    primarySwatch: '#047857',
    accentSwatch: '#be123c',
    primaryDarkSwatch: '#34d399',
    accentDarkSwatch: '#fb7185',
  },
  royal: {
    id: 'royal',
    labelEn: 'Midnight Editorial (Default)',
    labelBm: 'Tengah Malam Editorial',
    primarySwatch: '#1e3a8a',
    accentSwatch: '#0f766e',
    primaryDarkSwatch: '#38bdf8',
    accentDarkSwatch: '#34d399',
  },
  ocean: {
    id: 'ocean',
    labelEn: 'Deep Teal & Coral',
    labelBm: 'Teal & Karang',
    primarySwatch: '#0f766e',
    accentSwatch: '#c2410c',
    primaryDarkSwatch: '#2dd4bf',
    accentDarkSwatch: '#fb923c',
  },
  velvet: {
    id: 'velvet',
    labelEn: 'Royal Plum & Rose',
    labelBm: 'Ungu & Mawar',
    primarySwatch: '#6b21a8',
    accentSwatch: '#be185d',
    primaryDarkSwatch: '#c084fc',
    accentDarkSwatch: '#f472b6',
  },
};
