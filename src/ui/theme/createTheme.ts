import { baseTokens } from "./baseTokens";
import { darkColors, lightColors } from "./colors";

export type ThemeMode = "dark" | "light";

export function createTheme(mode: ThemeMode) {
    const colors = mode === "dark" ? darkColors : lightColors;

    return {
        mode,
        tokens: {
            ...baseTokens,
            color: colors
        },
        component: {
            button: {
                height: { sm: 34, md: 40, lg: 48 }
            }
        }
    } as const;
}

export type AppTheme = ReturnType<typeof createTheme>;
