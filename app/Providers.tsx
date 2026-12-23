"use client";

import { Toaster } from "sonner";
import { ThemeProvider } from "./ThemeProviders";

export default function Providers({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ThemeProvider>
            {children}
            <Toaster
                position="top-right"
                richColors
                closeButton
                duration={3000}
            />
        </ThemeProvider>
    );
}