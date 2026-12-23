"use client";
import { useState, useEffect, createContext, useContext, SetStateAction } from "react";



type ThemeType = "light" | "dark";


interface ThemeContextType {
    theme: ThemeType;
    setTheme: React.Dispatch<SetStateAction<ThemeType>>;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {

    const [theme, setTheme] = useState<ThemeType>("light");
    const [mounted, setMounted] = useState(false);


    useEffect(() => {

        const savedTheme = localStorage.getItem("theme") as ThemeType | null;

        if (savedTheme === "light" || savedTheme === "dark") {
            setTheme(savedTheme);
        }

        setMounted(true);
    }, []);

    useEffect(() => {
        if (!mounted) return;

        document.documentElement.classList.toggle("dark", theme === "dark");
        localStorage.setItem("theme", theme);
    }, [theme, mounted]);

    const toggleTheme = () => {
        setTheme(prev => prev === "light" ? "dark" : "light");
    };

    return (
        <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("useTheme must be used within ThemeProvider");
    }

    return context;
};