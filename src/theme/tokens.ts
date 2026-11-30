export const ROOT_SCORE_TOKENS = {
  colors: {
    primary: {
      rootForest: '#174B3A',
      livingGreen: '#347C65',
    },
    foundation: {
      sageMist: '#E9EFE8',
      warmParchment: '#F7F6F0',
    },
    accents: {
      citrus: '#C6D65A',
      harvest: '#D9A441',
      terracotta: '#C96C55',
    },
    neutrals: {
      ink: '#202B27',
      slate: '#65736C',
      border: '#DDE3DD',
      white: '#FFFFFF',
    },
    semantic: {
      positiveText: '#174B3A',
      positiveSurface: '#E9EFE8',
      positiveBorder: '#B9CDC4',
      cautionText: '#6E4B0A',
      cautionSurface: '#FDF7EA',
      cautionBorder: '#E9D3A3',
      lossText: '#8F3824',
      lossSurface: '#FBF0ED',
      lossBorder: '#E9C2B8',
      neutralText: '#65736C',
      neutralSurface: '#F7F6F0',
      neutralBorder: '#DDE3DD',
    },
  },
  typography: {
    primaryFont: 'Manrope',
    dataFont: 'IBM Plex Mono',
  },
  radii: {
    control: '0.5rem',
    card: '0.75rem',
    cardStandard: '1rem',
    featureContainer: '1.25rem',
  },
  surfaces: {
    primary: {
      background: '#FFFFFF',
      border: '#DDE3DD',
      shadow: '0 1px 2px rgba(23, 75, 58, 0.04)',
    },
    glass: {
      background: 'rgba(255, 255, 255, 0.74)',
      sageTint: 'rgba(233, 239, 232, 0.68)',
      border: 'rgba(23, 75, 58, 0.11)',
      blur: '16px',
      shadow: '0 8px 28px rgba(23, 75, 58, 0.07)',
    },
    emphasis: {
      background: '#174B3A',
      border: '#174B3A',
      highlight: 'rgba(233, 239, 232, 0.14)',
      shadow: '0 12px 32px rgba(23, 75, 58, 0.14)',
    },
  },
  motion: {
    durationsMs: {
      micro: 160,
      card: 220,
      overlay: 260,
      page: 240,
      story: 440,
    },
    easeOut: [0.16, 1, 0.3, 1] as const,
  },
} as const;
