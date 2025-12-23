import { useState } from "react";
import { Card, Text, Button, AppLayout, LeftPanel, MainContent, LeftPanelFooter } from "./ui";
import { ThemeToggle } from "./ui/components/ThemeToggle/ThemeToggle";
import type { ThemeMode } from "./ui/theme/createTheme";

type AppProps = {
    themeMode: ThemeMode;
    onToggleTheme: () => void;
};

function App({ themeMode, onToggleTheme }: AppProps) {
    return (
        <AppLayout>
            <LeftPanel>
                <Text as="h3" weight="bold">
                    Menu
                </Text>
                <Button variant="ghost" fullWidth>
                    Dashboard
                </Button>
                <Button variant="ghost" fullWidth>
                    Orders
                </Button>
                <Button variant="ghost" fullWidth>
                    Settings
                </Button>
            </LeftPanel>
            <LeftPanelFooter>
                <ThemeToggle onToggle={onToggleTheme} />
            </LeftPanelFooter>
            <MainContent>
                <div style={{ padding: 24, maxWidth: 520 }}>
                    <Card>
                        <Text as="h2" size="xl" weight="bold">
                            UI сангийн эхлэл
                        </Text>
                        <Text tone="muted" style={{ marginTop: 8 }}>
                            Emotion + ThemeProvider суурьтай.
                        </Text>

                        <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
                            <Button>Primary</Button>
                            <Button variant="secondary">Secondary</Button>
                            <Button variant="ghost">Ghost</Button>
                            <Button variant="danger">Danger</Button>
                        </div>
                    </Card>
                </div>
            </MainContent>
        </AppLayout>
    );
}

export default App;
