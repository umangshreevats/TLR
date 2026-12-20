import { Suspense } from "react";
import AuthGuard from "./AuthGuard";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <Suspense fallback={<div>Checking authentication...</div>}>
            <AuthGuard>
                {children}
            </AuthGuard>
        </Suspense>
    );
}