export const tokens = {
    color: {
        bg: "#0B0F17",
        surface: "#111827",
        text: "#E5E7EB",
        muted: "#9CA3AF",
        primary: "#3B82F6",
        danger: "#EF4444",
        border: "rgba(255,255,255,0.10)"
    },
    radius: {
        sm: 10,
        md: 14,
        lg: 18,
        pill: 999
    },
    space: {
        0: 0,
        1: 4,
        2: 8,
        3: 12,
        4: 16,
        5: 20,
        6: 24,
        8: 32,
        10: 40,
        12: 48
    },
    font: {
        family: `ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial`,
        size: { xs: 12, sm: 14, md: 16, lg: 18, xl: 22 },
        weight: { regular: 400, medium: 500, semibold: 600, bold: 700 }
    },
    shadow: {
        sm: "0 6px 20px rgba(0,0,0,.25)",
        md: "0 12px 40px rgba(0,0,0,.35)"
    }
} as const;
