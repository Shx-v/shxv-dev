import { useRoutes } from "react-router-dom";
import { createTheme, ThemeProvider } from "@mui/material";
import { routes } from "./Route";

export const App = () => {
  const theme = createTheme({
    palette: {
      mode: "dark",
      primary: {
        main: "#90caf9",
        light: "#a6d4fa",
        dark: "#648dae",
        contrastText: "#000",
      },
      secondary: {
        main: "#ce93d8",
        light: "#e7b8f3",
        dark: "#9c64a6",
        contrastText: "#000",
      },
      error: {
        main: "#f44336",
        light: "#e57373",
        dark: "#d32f2f",
      },
      warning: {
        main: "#ffa726",
        light: "#ffb74d",
        dark: "#f57c00",
      },
      info: {
        main: "#29b6f6",
        light: "#4fc3f7",
        dark: "#0288d1",
      },
      success: {
        main: "#66bb6a",
        light: "#81c784",
        dark: "#388e3c",
      },
      background: {
        default: "#030014",
        paper: "#1d1d1d",
      },
      text: {
        primary: "#fff",
        secondary: "#bbb",
        disabled: "#666",
      },
    },
  });

  const elements = useRoutes(routes);

  return <ThemeProvider theme={theme}>{elements}</ThemeProvider>;
};

export default App;
