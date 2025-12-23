import "@emotion/react";
import type { AppTheme } from "./createTheme";

declare module "@emotion/react" {
    export interface Theme extends AppTheme {}
}
