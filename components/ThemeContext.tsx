import React, { createContext, useContext, useEffect, useState } from 'react';

type ReactNode = React.ReactNode;

interface ThemeContextType {
    darkMode: boolean;
    toggleDarkMode: () => void;
    accessibilitySettings: {
        highContrast: boolean;
        largeText: boolean;
        reducedMotion: boolean;
        soundEnabled: boolean;
        screenReader: boolean;
        keyboardNavigation: boolean;
        colorBlind: boolean;
    };
    updateAccessibilitySettings: (
        settings: Partial<ThemeContextType['accessibilitySettings']>
    ) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [darkMode, setDarkMode] = useState(false);
    const [accessibilitySettings, setAccessibilitySettings] = useState({
        highContrast: false,
        largeText: false,
        reducedMotion: false,
        soundEnabled: true,
        screenReader: false,
        keyboardNavigation: false,
        colorBlind: false,
    });

    useEffect(() => {
        // Load theme from localStorage
        const savedDarkMode = localStorage.getItem('jadwala-dark-mode');
        const savedAccessibility = localStorage.getItem('jadwala-accessibility');

        if (savedDarkMode) {
            setDarkMode(JSON.parse(savedDarkMode));
        } else {
            // Check system preference
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            setDarkMode(prefersDark);
        }

        if (savedAccessibility) {
            setAccessibilitySettings(JSON.parse(savedAccessibility));
        }
    }, []);

    useEffect(() => {
        // Add transition class for smooth theme switching
        document.documentElement.classList.add('theme-transition');

        // Apply dark mode to document
        if (darkMode) {
            document.documentElement.classList.add('dark');
            document.documentElement.style.colorScheme = 'dark';
        } else {
            document.documentElement.classList.remove('dark');
            document.documentElement.style.colorScheme = 'light';
        }

        // Save to localStorage
        localStorage.setItem('jadwala-dark-mode', JSON.stringify(darkMode));

        // Remove transition class after transition completes
        setTimeout(() => {
            document.documentElement.classList.remove('theme-transition');
        }, 300);
    }, [darkMode]);

    useEffect(() => {
        // Apply accessibility settings
        const root = document.documentElement;

        if (accessibilitySettings.highContrast) {
            root.style.setProperty('--contrast-multiplier', '1.5');
        } else {
            root.style.removeProperty('--contrast-multiplier');
        }

        if (accessibilitySettings.largeText) {
            root.style.setProperty('--font-size-multiplier', '1.2');
        } else {
            root.style.removeProperty('--font-size-multiplier');
        }

        if (accessibilitySettings.reducedMotion) {
            root.style.setProperty('--animation-duration', '0.01ms');
        } else {
            root.style.removeProperty('--animation-duration');
        }

        // Save to localStorage
        localStorage.setItem('jadwala-accessibility', JSON.stringify(accessibilitySettings));
    }, [accessibilitySettings]);

    const toggleDarkMode = () => {
        setDarkMode((prev) => !prev);
    };

    const updateAccessibilitySettings = (
        newSettings: Partial<ThemeContextType['accessibilitySettings']>
    ) => {
        setAccessibilitySettings((prev) => ({ ...prev, ...newSettings }));
    };

    return (
        <ThemeContext.Provider
            value={{
                darkMode,
                toggleDarkMode,
                accessibilitySettings,
                updateAccessibilitySettings,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}
