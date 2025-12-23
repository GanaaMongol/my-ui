import styled from "@emotion/styled";

export const LeftPanel = styled.aside`
    width: 290px;
    flex: 0 0 290px;

    background: ${({ theme }) => theme.tokens.color.bg};
    border-right: 1px solid ${({ theme }) => theme.tokens.color.border};

    /* sidebar өөрөө full height */
    height: 100vh;

    display: flex;
    flex-direction: column;

    /* чухал: доторх scroll хэсэг ажиллахын тулд */
    min-height: 0;
`;

export const LeftPanelHeader = styled.div`
    padding: ${({ theme }) => theme.tokens.space[6]}px;
    border-bottom: 1px solid ${({ theme }) => theme.tokens.color.border};
    flex: 0 0 auto;
`;

export const LeftPanelBody = styled.div`
    padding: ${({ theme }) => theme.tokens.space[4]}px;
    display: flex;
    flex-direction: column;
    gap: ${({ theme }) => theme.tokens.space[2]}px;

    /* эндээс scroll үүснэ */
    overflow: auto;
    flex: 1 1 auto;
    min-height: 0;
`;

export const LeftPanelFooter = styled.div`
    padding: ${({ theme }) => theme.tokens.space[4]}px;
    border-top: 1px solid ${({ theme }) => theme.tokens.color.border};
    flex: 0 0 auto;
`;
