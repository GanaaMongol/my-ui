import styled from "@emotion/styled";

type Tone = "default" | "muted";
type Size = "xs" | "sm" | "md" | "lg" | "xl";
type Weight = "regular" | "medium" | "semibold" | "bold";

export const Text = styled.p<{
    tone?: Tone;
    size?: Size;
    weight?: Weight;
    as?: React.ElementType;
}>`
    margin: 0;
    color: ${({ theme, tone = "default" }) => (tone === "muted" ? theme.tokens.color.muted : theme.tokens.color.text)};
    font-size: ${({ theme, size = "md" }) => theme.tokens.font.size[size]}px;
    font-weight: ${({ theme, weight = "regular" }) => theme.tokens.font.weight[weight]};
    line-height: 1.35;
`;
