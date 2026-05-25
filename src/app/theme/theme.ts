import { createTheme } from '@mui/material/styles'
import { tokens } from './tokens'

const { color: c } = tokens

export const appTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: c.accent,
      dark: c.accentHover,
      contrastText: '#fff',
    },
    secondary: {
      main: c.textMuted,
    },
    background: {
      default: c.bg,
      paper: c.surface,
    },
    text: {
      primary: c.text,
      secondary: c.textMuted,
    },
    divider: c.border,
    success: { main: '#15803d' },
    warning: { main: '#a16207' },
    error: { main: '#b91c1c' },
  },
  typography: {
    fontFamily: tokens.font.sans,
    fontSize: 14,
    h1: { fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.3, color: c.text },
    h2: { fontSize: '1.125rem', fontWeight: 600, lineHeight: 1.35, color: c.text },
    body1: { fontSize: '0.875rem', lineHeight: 1.5 },
    body2: { fontSize: '0.8125rem', lineHeight: 1.45 },
    caption: { fontSize: '0.75rem', color: c.textMuted, lineHeight: 1.4 },
    button: { textTransform: 'none', fontWeight: 500, fontSize: '0.8125rem' },
  },
  shape: { borderRadius: tokens.radius.sm },
  shadows: Array.from({ length: 25 }, (_, i) =>
    i === 0 ? 'none' : '0 1px 2px rgba(0,0,0,0.04)',
  ) as ReturnType<typeof createTheme>['shadows'],
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: c.bg },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: tokens.radius.sm },
        outlined: {
          borderColor: c.borderStrong,
          color: c.text,
          '&:hover': { borderColor: c.textFaint, backgroundColor: c.rowHover },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: tokens.radius.sm,
          '&:focus-visible': { outline: `2px solid ${c.accent}`, outlineOffset: 2 },
        },
      },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined', size: 'small' },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: tokens.radius.sm,
            backgroundColor: c.surface,
            '& fieldset': { borderColor: c.border },
            '&:hover fieldset': { borderColor: c.borderStrong },
            '&.Mui-focused fieldset': { borderColor: c.accent, borderWidth: 1 },
          },
        },
      },
    },
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: {
          border: `1px solid ${c.border}`,
          borderRadius: tokens.radius.sm,
          p: 0.25,
          bgcolor: c.bg,
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          border: 'none',
          borderRadius: `${tokens.radius.sm - 2}px`,
          px: 1.25,
          py: 0.5,
          fontSize: '0.8125rem',
          color: c.textMuted,
          textTransform: 'none',
          '&.Mui-selected': {
            bgcolor: c.surface,
            color: c.text,
            boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
          },
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: tokens.radius.md },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
      },
    },
  },
})

export const tableStyles = {
  header: {
    display: 'flex',
    alignItems: 'center',
    minHeight: tokens.table.headerHeight,
    backgroundColor: c.bg,
    borderBottom: `1px solid ${c.borderStrong}`,
    position: 'sticky' as const,
    top: 0,
    zIndex: 2,
  },
  row: (opts: { isEditing: boolean; isHovered?: boolean }) => ({
    display: 'flex',
    alignItems: 'center',
    minHeight: tokens.table.rowHeight,
    borderBottom: `1px solid ${c.border}`,
    backgroundColor: opts.isEditing ? c.rowEdit : opts.isHovered ? c.rowHover : c.surface,
    transition: 'background-color 0.12s ease',
    boxShadow: opts.isEditing ? `inset 2px 0 0 ${c.accent}` : 'none',
  }),
  surface: {
    borderRadius: `${tokens.radius.md}px`,
    border: `1px solid ${c.border}`,
    background: c.surface,
  },
  scrollArea: {
    overflowX: 'hidden' as const,
    overflowY: 'auto' as const,
    width: '100%',
  },
}
