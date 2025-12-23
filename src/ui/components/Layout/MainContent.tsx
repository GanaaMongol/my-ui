import styled from "@emotion/styled";

export const MainContent = styled.main`
    flex: 1 1 auto;
    min-width: 0; /* чухал: доторх урт контент overflow хийхгүй бол */
    padding: ${({ theme }) => theme.tokens.space[8]}px;
    overflow: auto;
`;
