import { createTheme } from "@mui/material/styles";

/**
 * MUI theme tuned so MUI components render like the original Tailwind/shadcn markup.
 * MUI supplies structure and behaviour; the exact look comes from each component's CSS module.
 */

// The original site loads Geist/Manrope but never applies them, so it renders in Tailwind's default stack.
export const FONT_SANS =
  'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"';

const inherit = {
  fontFamily: "inherit",
  fontSize: "inherit",
  fontWeight: "inherit",
  lineHeight: "inherit",
  letterSpacing: "inherit",
  textTransform: "none" as const,
};

export const theme = createTheme({
  // Tailwind breakpoints.
  breakpoints: { values: { xs: 0, sm: 640, md: 768, lg: 1024, xl: 1280 } },
  palette: {
    primary: { main: "#1e40af", contrastText: "#ffffff" },
    secondary: { main: "#fcd34d", contrastText: "#1f2937" },
    error: { main: "#dc2626" },
    text: { primary: "#374151", secondary: "#4b5563" },
    divider: "#e5e7eb",
    background: { default: "#ffffff", paper: "#f9fafb" },
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: FONT_SANS,
    htmlFontSize: 16,
    fontSize: 14,
    h1: inherit,
    h2: inherit,
    h3: inherit,
    h4: inherit,
    h5: inherit,
    h6: inherit,
    subtitle1: inherit,
    subtitle2: inherit,
    body1: inherit,
    body2: inherit,
    button: inherit,
    caption: inherit,
    overline: inherit,
  },
  components: {
    MuiTypography: {
      defaultProps: { variant: "inherit" },
    },
    MuiButtonBase: {
      defaultProps: { disableRipple: true, disableTouchRipple: true },
    },
    MuiButton: {
      defaultProps: { disableElevation: true, disableRipple: true, disableFocusRipple: true },
      styleOverrides: {
        root: {
          ...inherit,
          minWidth: 0,
          padding: 0,
          borderRadius: 0,
          color: "inherit",
          "&:hover": { backgroundColor: "transparent" },
        },
      },
    },
    MuiIconButton: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: { padding: 0, borderRadius: 0, color: "inherit", "&:hover": { backgroundColor: "transparent" } },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: { backgroundImage: "none", backgroundColor: "transparent", color: "inherit", borderRadius: 0 },
      },
    },
    MuiCard: {
      styleOverrides: { root: { overflow: "visible" } },
    },
    MuiCardHeader: {
      defaultProps: { disableTypography: true },
      styleOverrides: { root: { padding: 0, display: "block" }, content: { flex: "none" } },
    },
    MuiCardContent: {
      styleOverrides: { root: { padding: 0, "&:last-child": { paddingBottom: 0 } } },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: "transparent" },
      styleOverrides: { root: { boxShadow: "none" } },
    },
    MuiToolbar: {
      styleOverrides: { root: { minHeight: 0, padding: 0, "@media (min-width: 640px)": { minHeight: 0, padding: 0 } } },
    },
    MuiInputBase: {
      styleOverrides: {
        root: { ...inherit, color: "inherit" },
        input: {
          padding: 0,
          height: "auto",
          "&::placeholder": { opacity: 1, color: "inherit" },
        },
      },
    },
    MuiFormLabel: {
      styleOverrides: { root: { ...inherit, color: "inherit", "&.Mui-focused": { color: "inherit" } } },
    },
    MuiLink: {
      defaultProps: { underline: "none", color: "inherit" },
    },
    MuiSvgIcon: {
      // Match lucide/Tailwind: stroke icons, block display, sized by --icon-size unless a module class sets w/h.
      styleOverrides: {
        root: {
          fill: "none",
          display: "block",
          verticalAlign: "middle",
          fontSize: "inherit",
          width: "var(--icon-size, 24px)",
          height: "var(--icon-size, 24px)",
          transition: "none",
          userSelect: "auto",
        },
      },
    },
  },
});
