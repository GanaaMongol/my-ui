import styled from "@emotion/styled";

export const AppLayout = styled.div`
    display: flex;
    min-height: 100vh;
    background-color: ${({ theme }) => theme.tokens.color.bg};
`;
