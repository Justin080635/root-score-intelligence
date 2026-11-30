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
      slateStrong: '#4A5851',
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
      neutralText: '#4A5851',
      neutralSurface: '#F7F6F0',
      neutralBorder: '#DDE3DD',
    },
  },
  typography: {
    primaryFont: 'Plus Jakarta Sans',
    dataFont: 'IBM Plex Mono',
  },
  spacing: {
    baseUnitPx: 4,
    pageMaxWidthPx: 1440,
    sidebarExpandedPx: 256,
    sidebarCollapsedPx: 80,
    headerHeightPx: 72,
  },
  radii: {
    control: '0.625rem',
    card: '0.75rem',
    cardStandard: '1rem',
    featureContainer: '1.375rem',
  },
  surfaces: {
    primary: {
      background: '#FFFFFF',
      border: 'rgba(23, 75, 58, 0.11)',
      shadow: '0 10px 28px -12px rgba(23, 75, 58, 0.08)',
    },
    glass: {
      background: 'rgba(255, 255, 255, 0.82)',
      sageTint: 'rgba(233, 239, 232, 0.78)',
      border: 'rgba(255, 255, 255, 0.76)',
      blur: '20px',
      shadow: '0 16px 36px -14px rgba(23, 75, 58, 0.11)',
    },
    emphasis: {
      background: '#174B3A',
      border: 'rgba(198, 214, 90, 0.22)',
      highlight: 'rgba(233, 239, 232, 0.16)',
      shadow: '0 20px 44px -18px rgba(15, 51, 39, 0.42)',
    },
  },
  motion: {
    durationsMs: {
      micro: 170,
      card: 200,
      overlay: 250,
      page: 240,
      story: 420,
    },
    easeOut: [0.16, 1, 0.3, 1] as const,
  },
} as const;
