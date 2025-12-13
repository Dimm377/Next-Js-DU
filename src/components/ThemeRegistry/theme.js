import { createTheme } from "@mui/material/styles";
import { Inter } from "next/font/google";

const inter = Inter({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#89b4fa",
      light: "#b4befe",
      dark: "#74c7ec",
      contrastText: "#11111b",
    },
    secondary: {
      main: "#f5c2e7",
      light: "#f2cdcd",
      dark: "#cba6f7",
    },
    background: {
      default: "#1e1e2e",
      paper: "#1e1e2e",
      subtle: "#181825",
    },
    text: {
      primary: "#cdd6f4",
      secondary: "#a6adc8",
    },
    error: { main: "#f38ba8" },
    warning: { main: "#f9e2af" },
    info: { main: "#89b4fa" },
    success: { main: "#a6e3a1" },
    divider: "rgba(166, 173, 200, 0.12)",
  },
  typography: {
    fontFamily: inter.style.fontFamily,
    h1: { fontWeight: 700, letterSpacing: "-0.02em" },
    h2: { fontWeight: 700, letterSpacing: "-0.01em" },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundImage: "radial-gradient(circle at 50% 0%, #313244 0%, #1e1e2e 70%)",
          backgroundAttachment: "fixed",
          scrollbarWidth: "thin",
          "&::-webkit-scrollbar": {
            width: "8px",
          },
          "&::-webkit-scrollbar-track": {
            background: "transparent",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "#45475a",
            borderRadius: "4px",
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: "10px 24px",
          transition: "all 0.2s ease-in-out",
          "&:hover": {
            transform: "translateY(-1px)",
            boxShadow: "0 4px 12px rgba(137, 180, 250, 0.25)",
          },
        },
        contained: {
          boxShadow: "none",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: "rgba(30, 30, 46, 0.7)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255, 255, 255, 0.05)",
          backgroundImage: "none",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            "& fieldset": {
              borderColor: "rgba(166, 173, 200, 0.2)",
            },
            "&:hover fieldset": {
              borderColor: "rgba(166, 173, 200, 0.4)",
            },
            "&.Mui-focused fieldset": {
              borderColor: "#89b4fa",
              borderWidth: 2,
            },
          },
        },
      },
    },
  },
});

export default theme;
