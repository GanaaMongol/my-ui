import styled from "@emotion/styled";

export const Card = styled.div`
    background: ${({ theme }) => theme.tokens.color.surface};
    border: 1px solid ${({ theme }) => theme.tokens.color.border};
    border-radius: ${({ theme }) => theme.tokens.radius.sm}px;
    box-shadow: ${({ theme }) => theme.tokens.shadow.sm};
    padding: ${({ theme }) => theme.tokens.space[6]}px;
`;
