import styled from "@emotion/styled";

type Variant = "primary" | "secondary" | "danger" | "ghost";
type Size = "sm" | "md" | "lg";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: Variant;
    size?: Size;
    fullWidth?: boolean;
};

const heightBySize: Record<Size, (t: any) => number> = {
    sm: (t) => t.component.button.height.sm,
    md: (t) => t.component.button.height.md,
    lg: (t) => t.component.button.height.lg
};

export const Button = styled.button<ButtonProps>`
    appearance: none;
    border: 1px solid ${({ theme }) => theme.tokens.color.border};
    border-radius: ${({ theme }) => theme.tokens.radius.md}px;
    padding: 0 ${({ theme }) => theme.tokens.space[4]}px;
    height: ${({ theme, size = "md" }) => heightBySize[size](theme)}px;
    font-weight: ${({ theme }) => theme.tokens.font.weight.semibold};
    cursor: pointer;
    width: ${({ fullWidth }) => (fullWidth ? "100%" : "auto")};

    transition:
        transform 0.06s ease,
        opacity 0.12s ease,
        background 0.12s ease;

    &:active {
        transform: translateY(1px);
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }

    ${({ theme, variant = "primary" }) => {
        const c = theme.tokens.color;
        switch (variant) {
            case "secondary":
                return `
          background: ${c.surface};
          color: ${c.text};
        `;
            case "danger":
                return `
          background: ${c.danger};
          color: #0b0f17;
          border-color: transparent;
        `;
            case "ghost":
                return `
          background: transparent;
          color: ${c.text};
        `;
            case "primary":
            default:
                return `
          background: ${c.primary};
          color: #0b0f17;
          border-color: transparent;
        `;
        }
    }}
`;
