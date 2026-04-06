import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'salespilot-theme';
const VALID = new Set(['dark', 'light']);

function readStoredTheme() {
    if (typeof window === 'undefined') return 'dark';
    try {
        const v = localStorage.getItem(STORAGE_KEY);
        return VALID.has(v) ? v : 'dark';
    } catch {
        return 'dark';
    }
}

function applyDomTheme(theme) {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme === 'light' ? 'light' : 'dark';
}

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
    const [theme, setThemeState] = useState(readStoredTheme);

    useEffect(() => {
        applyDomTheme(theme);
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch {
            /* ignore */
        }
    }, [theme]);

    const setTheme = useCallback((next) => {
        setThemeState(VALID.has(next) ? next : 'dark');
    }, []);

    const toggleTheme = useCallback(() => {
        setThemeState((t) => (t === 'light' ? 'dark' : 'light'));
    }, []);

    const value = useMemo(
        () => ({ theme, setTheme, toggleTheme }),
        [theme, setTheme, toggleTheme],
    );

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
    return ctx;
}
