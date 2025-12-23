import { Global, css, useTheme } from "@emotion/react";

export function GlobalStyles() {
    const t = useTheme();

    return (
        <Global
            styles={css`
                :root {
                    color-scheme: ${t.mode};
                }
                body {
                    margin: 0;
                    background: ${t.tokens.color.bg};
                    color: ${t.tokens.color.text};
                    font-family: ${t.tokens.font.family};
                }
            `}
        />
    );
}
