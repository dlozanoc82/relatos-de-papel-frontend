import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { ThemeContext } from './ThemeContext';
import type { Theme } from './ThemeContext';

interface ThemeProviderProps {
    children: ReactNode;
}

const STORAGE_KEY = 'relatos-de-papel-theme';

function getInitialTheme(): Theme {
    const savedTheme = localStorage.getItem(STORAGE_KEY);

    if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
    }

    const prefersDark = window.matchMedia(
        '(prefers-color-scheme: dark)'
    ).matches;

    return prefersDark ? 'dark' : 'light';
}

export function ThemeProvider({children, }: ThemeProviderProps){
    const [theme, setTheme] = useState<Theme>(getInitialTheme);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        localStorage.setItem(STORAGE_KEY, theme);
    }, [theme]);

    function toggleTheme() {
        setTheme((previousTheme) =>
            previousTheme === 'light' ? 'dark' : 'light'
        );
    }

    return (
        <ThemeContext.Provider
            value={{ theme, setTheme, toggleTheme }}
        >
            {children}
        </ThemeContext.Provider>
    );
}