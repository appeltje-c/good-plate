import { createTheme } from '@mui/material/styles';
import type { Grade } from './types';

/**
 * Single source of truth for the look of the app. Components only use MUI components and
 * theme tokens, so a new design is applied here (palette, shape, typography, component
 * defaults) without touching the screens.
 */
export const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#0B7847' },
        secondary: { main: '#F2B40D' },
        background: { default: '#F4F6F3', paper: '#FFFFFF' },
      },
    },
    dark: {
      palette: {
        primary: { main: '#22D082' },
        secondary: { main: '#F4C549' },
        background: { default: '#0E1210', paper: '#171D19' },
      },
    },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif',
    h1: { fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.02em' },
    h2: { fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.01em' },
    h3: { fontSize: '1rem', fontWeight: 700 },
    overline: { fontWeight: 700, letterSpacing: '0.08em' },
    button: { textTransform: 'none', fontWeight: 700 },
  },
  components: {
    MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { borderRadius: 12, minHeight: 44 } } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
    MuiTextField: { defaultProps: { fullWidth: true, size: 'small' } },
  },
});

/** Official Nutri-Score colours for the A–E grade. */
export const GRADE_COLORS: Record<Grade, { bg: string; fg: string }> = {
  A: { bg: '#038141', fg: '#fff' },
  B: { bg: '#6AA51F', fg: '#fff' },
  C: { bg: '#FECB02', fg: '#3B2F00' },
  D: { bg: '#EE8100', fg: '#fff' },
  E: { bg: '#E63E11', fg: '#fff' },
};

/** Widest the app gets: it is a phone app, so on a desktop browser it stays a phone-wide column. */
export const PHONE_WIDTH = 480;
