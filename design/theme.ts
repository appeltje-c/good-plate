import { createTheme } from '@mui/material/styles';
import type { Grade } from '../src/types';

/**
 * "Night shift": the dark Good Plate look drawn in design/canvas.
 * Drop-in replacement for src/theme.ts (change the types import to './types').
 * Fonts: Bricolage Grotesque (display), DM Sans (text), DM Mono (numbers); see design/README.md.
 */
export const tokens = {
  ground: '#0C0E0B',
  surface: '#161914',
  raised: '#23281F',
  bar: '#11140F',
  line: '#2B3027',
  lineStrong: '#3A4035',
  text: '#F2F4EC',
  muted: '#A7AD9A',
  accent: '#C8F53C',
  onAccent: '#10130A',
  treat: '#FF9B6A',
  good: '#7BE495',
  ok: '#F5C451',
  bad: '#FF8572',
  star: '#FFD23F',
} as const;

const display = '"Bricolage Grotesque", "Inter", system-ui, sans-serif';
const text = '"DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const mono = '"DM Mono", ui-monospace, "SF Mono", Menlo, monospace';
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
    h1: { fontFamily: display, fontSize: '2rem', fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.03em' },
    h2: { fontFamily: display, fontSize: '1.5rem', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.02em' },
    h3: { fontFamily: display, fontSize: '1.125rem', fontWeight: 700, letterSpacing: '-0.01em' },
    body1: { fontSize: '0.9375rem', lineHeight: 1.4 },
    caption: { fontFamily: mono, fontSize: '0.75rem' },
    overline: { fontFamily: mono, fontSize: '0.75rem', fontWeight: 400, letterSpacing: '0.08em' },
    button: { textTransform: 'none', fontWeight: 700 },
  },
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiCard: {
      defaultProps: { variant: 'outlined' },
      styleOverrides: { root: { borderRadius: 20, borderColor: tokens.line } },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: pill, minHeight: 44, paddingInline: 18 },
        outlined: { borderColor: tokens.lineStrong, color: tokens.text },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600, borderRadius: pill },
        outlined: { borderColor: tokens.line },
        sizeSmall: { fontFamily: mono, fontWeight: 400, fontSize: '0.6875rem' },
      },
    },
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: { padding: 4, gap: 4, borderRadius: pill, border: `1px solid ${tokens.line}`, backgroundColor: tokens.surface },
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
          '&.Mui-selected, &.Mui-selected:hover': { backgroundColor: tokens.accent, color: tokens.onAccent, fontWeight: 700 },
        },
      },
    },
    MuiTextField: { defaultProps: { fullWidth: true, size: 'small' } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: 16, backgroundColor: tokens.surface },
        notchedOutline: { borderColor: tokens.line },
      },
    },
    MuiBottomNavigation: { styleOverrides: { root: { height: 76, backgroundColor: tokens.bar, borderTop: `1px solid ${tokens.line}` } } },
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: {
          color: tokens.muted,
          gap: 4,
          '& .MuiSvgIcon-root': { width: 56, height: 30, padding: '4px 17px', borderRadius: 15, boxSizing: 'border-box' },
          '&.Mui-selected': { color: tokens.text },
          '&.Mui-selected .MuiSvgIcon-root': { backgroundColor: tokens.accent, color: tokens.onAccent },
        },
        label: { fontSize: '0.75rem', fontWeight: 600, '&.Mui-selected': { fontSize: '0.75rem', fontWeight: 700 } },
      },
    },
    MuiDrawer: { styleOverrides: { paper: { border: `1px solid ${tokens.line}` } } },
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
