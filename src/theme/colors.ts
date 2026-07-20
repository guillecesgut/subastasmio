// Design tokens extracted from the SubastasMio / SellerDashboard prototype.

export const colors = {
  bg: '#f3f6f0',
  card: '#ffffff',
  ink: '#16231d',
  muted: '#5f6f67',
  line: 'rgba(22,35,29,0.10)',
  lineSoft: 'rgba(27,24,38,0.09)',
  placeholder: '#9aa8a1',

  accent: '#1b8a5a',
  accentDark: '#0f6b44',
  soft: '#e7f4ec',

  live: '#ff3b5c',
  urge: '#ee6c2b',
  urgeDark: '#c9531c',
  urgeSoft: '#fdecdf',

  star: '#f5a623',

  blue: '#2f6bd6',
  red: '#e04545',

  sideDark: '#0e2a20',
  sideDarkSub: '#7f9a8d',
} as const;

export type GradientKey = 'green' | 'teal' | 'orange' | 'blue' | 'gold' | 'green2';

export const gradients: Record<GradientKey, [string, string]> = {
  green: ['#1b8a5a', '#37b06f'],
  teal: ['#0f9b8e', '#2fd0bb'],
  orange: ['#ee6c2b', '#f59248'],
  blue: ['#2f6bd6', '#5aa0ff'],
  gold: ['#e08a1e', '#f5b84e'],
  green2: ['#1f9d63', '#46c98a'],
};

export const gradientPalette: GradientKey[] = ['green', 'teal', 'orange', 'blue', 'gold', 'green2'];

export function nextGradient(idx: number): GradientKey {
  return gradientPalette[idx % gradientPalette.length];
}

export const shadow = {
  card: {
    shadowColor: '#16231d',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  accentButton: {
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 4,
  },
  liveButton: {
    shadowColor: colors.live,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 18,
    elevation: 4,
  },
} as const;
