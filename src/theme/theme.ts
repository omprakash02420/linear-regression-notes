import { createTheme, PaletteMode, ThemeOptions } from '@mui/material/styles';

export function buildAppTheme(mode: PaletteMode) {
  const isLight = mode === 'light';

  const options: ThemeOptions = {
    palette: {
      mode,
      primary: {
        main: isLight ? '#1a73e8' : '#6ea8fe',
        light: isLight ? '#4285f4' : '#9ec5fe',
        dark: isLight ? '#1557b0' : '#3d8bfd',
      },
      secondary: {
        main: isLight ? '#0f766e' : '#2dd4bf',
      },
      background: {
        default: isLight ? '#f5f7fb' : '#0d1117',
        paper: isLight ? '#ffffff' : '#161b22',
      },
      text: {
        primary: isLight ? '#1f2937' : '#e6edf3',
        secondary: isLight ? '#4b5563' : '#9ba3af',
      },
      divider: isLight ? '#e2e8f0' : '#2d333b',
      success: {
        main: isLight ? '#15803d' : '#3fb950',
      },
      warning: {
        main: isLight ? '#b45309' : '#d29922',
      },
      error: {
        main: isLight ? '#b91c1c' : '#f85149',
      },
      info: {
        main: isLight ? '#0369a1' : '#58a6ff',
      },
    },
    typography: {
      fontFamily: "'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      h1: {
        fontSize: '1.875rem',
        fontWeight: 700,
        lineHeight: 1.25,
        letterSpacing: '-0.015em',
      },
      h2: {
        fontSize: '1.5rem',
        fontWeight: 600,
        lineHeight: 1.3,
        letterSpacing: '-0.01em',
      },
      h3: {
        fontSize: '1.2rem',
        fontWeight: 600,
        lineHeight: 1.4,
      },
      body1: {
        fontSize: '1rem',
        lineHeight: 1.7,
      },
      body2: {
        fontSize: '0.9rem',
        lineHeight: 1.6,
      },
    },
    shape: {
      borderRadius: 10,
    },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
      MuiCard: {
        defaultProps: {
          variant: 'outlined',
        },
        styleOverrides: {
          root: {
            borderColor: isLight ? '#e2e8f0' : '#2d333b',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 500,
            borderRadius: 8,
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          head: {
            fontWeight: 600,
            backgroundColor: isLight ? '#f8fafc' : '#1c2128',
          },
        },
      },
    },
  };

  return createTheme(options);
}
