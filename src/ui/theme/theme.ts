import { tokens } from "./tokens";

export const theme = {
    tokens,
    component: {
        button: {
            height: { sm: 34, md: 40, lg: 48 }
        }
    }
} as const;

export type AppTheme = typeof theme;
