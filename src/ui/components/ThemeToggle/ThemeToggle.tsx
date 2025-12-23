import { Button } from "../Button/index";

export function ThemeToggle({ onToggle }: { onToggle: () => void }) {
    return (
        <Button variant="ghost" onClick={onToggle}>
            Toggle theme
        </Button>
    );
}
