import { ThemeProvider } from "@emotion/react";
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { createTheme } from "./ui/theme/createTheme";
import type { ThemeMode } from "./ui/theme/createTheme";
import { GlobalStyles } from "./ui/theme/GlobalStyles";
import App from "./App";

function Root() {
    const [mode, setMode] = useState<ThemeMode>(() => {
        return (localStorage.getItem("theme") as ThemeMode) ?? "dark";
    });

    useEffect(() => {
        localStorage.setItem("theme", mode);
    }, [mode]);

    return (
        <ThemeProvider theme={createTheme(mode)}>
            <GlobalStyles />
            <App themeMode={mode} onToggleTheme={() => setMode((m) => (m === "dark" ? "light" : "dark"))} />
        </ThemeProvider>
    );
}

const container = document.getElementById("root");

if (!container) {
    throw new Error("Root element not found");
}

createRoot(container).render(<Root />);
