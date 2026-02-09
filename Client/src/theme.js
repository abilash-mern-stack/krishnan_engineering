import { alpha, createTheme } from '@mui/material/styles';

const PRIMARY = '#FF6F00';
const SECONDARY = '#5D4037';
const WHITE = '#FFFFFF';
const DARK = '#1a1a1a';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { 
      main: PRIMARY, 
      light: '#FF8F33',
      dark: '#E65100',
      contrastText: WHITE 
    },
    secondary: { 
      main: SECONDARY, 
      light: '#8D6E63',
      dark: '#3E2723',
      contrastText: WHITE 
    },
    background: { 
      default: WHITE, 
      paper: '#FAFAFA',
    },
    text: { 
      primary: DARK, 
      secondary: '#666666' 
    },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: '"Inter", "SF Pro Display", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { 
      fontWeight: 900, 
      fontSize: '4rem',
      lineHeight: 1.1, 
      letterSpacing: -1.5,
      '@media (max-width:600px)': { fontSize: '2.5rem' }
    },
    h2: { 
      fontWeight: 800, 
      fontSize: '3rem',
      lineHeight: 1.2, 
      letterSpacing: -1,
      '@media (max-width:600px)': { fontSize: '2rem' }
    },
    h3: { 
      fontWeight: 700, 
      fontSize: '2.25rem',
      lineHeight: 1.3,
      '@media (max-width:600px)': { fontSize: '1.75rem' }
    },
    h4: { fontWeight: 700, fontSize: '1.75rem' },
    h5: { fontWeight: 600, fontSize: '1.5rem' },
    h6: { fontWeight: 600, fontSize: '1.25rem' },
    body1: { fontSize: '1.1rem', lineHeight: 1.7 },
    body2: { fontSize: '1rem', lineHeight: 1.6 },
    button: { fontWeight: 700, letterSpacing: 0.5, textTransform: 'none' },
  },
  shadows: [
    'none',
    '0px 2px 4px rgba(0,0,0,0.05)',
    '0px 4px 8px rgba(0,0,0,0.08)',
    '0px 8px 16px rgba(0,0,0,0.1)',
    '0px 12px 24px rgba(0,0,0,0.12)',
    '0px 16px 32px rgba(0,0,0,0.15)',
    '0px 20px 40px rgba(0,0,0,0.18)',
    ...Array(18).fill('0px 24px 48px rgba(0,0,0,0.20)')
  ],
  components: {
    MuiButton: {
      defaultProps: { disableElevation: false },
      styleOverrides: {
        root: {
          borderRadius: 14,
          padding: '12px 28px',
          fontSize: '1rem',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        },
        containedPrimary: {
          background: `linear-gradient(135deg, ${PRIMARY} 0%, #FF8F33 100%)`,
          boxShadow: `0 8px 24px ${alpha(PRIMARY, 0.4)}`,
          '&:hover': {
            background: `linear-gradient(135deg, #E65100 0%, ${PRIMARY} 100%)`,
            boxShadow: `0 12px 32px ${alpha(PRIMARY, 0.5)}`,
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          overflow: 'hidden',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          border: `1px solid ${alpha('#000', 0.08)}`,
        },
      },
    },
  },
});

export default theme;