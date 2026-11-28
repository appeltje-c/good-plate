import { createTheme } from '@mui/material/styles';
import type { Grade } from '../src/types';

/**
 * Violet: the dark Good Plate look drawn in design/canvas.
 * Drop-in replacement for src/theme.ts (change the types import to './types').
 * Fonts: Sora (headings, numbers) and Inter (text); see design/README.md.
 */
export const tokens = {
  ground: '#0E0D14',
  surface: '#191724',
  raised: '#252236',
  bar: '#252236',
  line: '#2E2B40',
  lineStrong: '#3A3752',
  text: '#F3F1FA',
  muted: '#A9A6BD',
  accent: '#9D8CFF',
  onAccent: '#0E0D14',
  treat: '#9D8CFF',
  good: '#7BE495',
  ok: '#F5C451',
  bad: '#FF8572',
  star: '#FFD23F',
} as const;

const display = '"Sora", "Inter", system-ui, sans-serif';
const text = '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const pill = 999;

export const theme = createTheme({
  cssVariables: true,
  defaultColorScheme: 'dark',
  colorSchemes: {
    dark: {
      palette: {
        primary: { main: tokens.accent, contrastText: tokens.onAccent },
        secondary: { main: tokens.star, contrastText: tokens.onAccent },
        success: { main: tokens.good, contrastText: tokens.onAccent },
        warning: { main: tokens.treat, contrastText: tokens.onAccent },
        error: { main: tokens.bad, contrastText: tokens.onAccent },
        background: { default: tokens.ground, paper: tokens.surface },
        text: { primary: tokens.text, secondary: tokens.muted },
        divider: tokens.line,
      },
    },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: text,
    h1: { fontFamily: display, fontSize: '1.875rem', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.03em' },
    h2: { fontFamily: display, fontSize: '1.375rem', fontWeight: 700, lineHeight: 1.15, letterSpacing: '-0.02em' },
    h3: { fontFamily: display, fontSize: '1.0625rem', fontWeight: 700, letterSpacing: '-0.02em' },
    body1: { fontSize: '0.9375rem', lineHeight: 1.4 },
    caption: { fontSize: '0.75rem' },
    overline: { fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em' },
    button: { textTransform: 'none', fontWeight: 700 },
  },
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiCard: {
      defaultProps: { variant: 'outlined' },
      styleOverrides: { root: { borderRadius: 24, border: 0 } },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: pill, minHeight: 44, paddingInline: 18 },
        outlined: { border: 0, backgroundColor: tokens.raised, color: tokens.text },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600, borderRadius: pill },
        outlined: { border: 0, backgroundColor: tokens.raised },
        sizeSmall: { fontWeight: 700, fontSize: '0.75rem' },
      },
    },
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: { padding: 4, gap: 4, borderRadius: pill, backgroundColor: tokens.surface },
        grouped: { border: 0, borderRadius: `${pill}px !important`, margin: 0 },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          minHeight: 44,
          textTransform: 'none',
          fontWeight: 600,
          color: tokens.muted,
          '&.Mui-selected, &.Mui-selected:hover': { backgroundColor: tokens.raised, color: tokens.text, fontWeight: 700 },
        },
      },
    },
    MuiTextField: { defaultProps: { fullWidth: true, size: 'small' } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: 16, backgroundColor: tokens.surface },
        notchedOutline: { borderColor: 'transparent' },
      },
    },
    MuiBottomNavigation: { styleOverrides: { root: { height: 60, padding: 6, gap: 6, backgroundColor: tokens.bar } } },
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: {
          color: tokens.muted,
          borderRadius: 24,
          flexDirection: 'row',
          gap: 8,
          minWidth: 72,
          '&.Mui-selected': { backgroundColor: tokens.accent, color: tokens.onAccent },
          '&:not(.Mui-selected)': { flex: '0 0 72px' },
          '&:not(.Mui-selected) .MuiBottomNavigationAction-label': { display: 'none' },
        },
        label: { fontFamily: display, fontSize: '0.875rem', fontWeight: 700, '&.Mui-selected': { fontSize: '0.875rem' } },
      },
    },
    MuiDrawer: { styleOverrides: { paper: { backgroundColor: tokens.surface } } },
    MuiDialog: { styleOverrides: { paper: { borderRadius: 24 } } },
    MuiAppBar: { styleOverrides: { root: { backgroundColor: tokens.surface, backgroundImage: 'none' } } },
    MuiAlert: { styleOverrides: { root: { borderRadius: 16 } } },
    MuiLinearProgress: { styleOverrides: { root: { backgroundColor: tokens.line } } },
    MuiDivider: { styleOverrides: { root: { borderColor: tokens.line } } },
    MuiTableCell: { styleOverrides: { root: { borderColor: tokens.line } } },
  },
});

/** Official Nutri-Score colours; letter colours picked for contrast on each. */
export const GRADE_COLORS: Record<Grade, { bg: string; fg: string }> = {
  A: { bg: '#038141', fg: '#fff' },
  B: { bg: '#6AA51F', fg: '#10130A' },
  C: { bg: '#FECB02', fg: '#3B2F00' },
  D: { bg: '#EE8100', fg: '#10130A' },
  E: { bg: '#E63E11', fg: '#fff' },
};

/** Widest the app gets: it is a phone app, so on a desktop browser it stays a phone-wide column. */
export const PHONE_WIDTH = 480;
