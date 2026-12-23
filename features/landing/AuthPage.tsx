"use client";

import AppInfo from "@/components/landing/AppInfo";
import Login from "@/components/landing/Login";
import Register from "@/components/landing/Register";
import Footer from "./Footer";


const AuthPage = ({ newUser }: { newUser: boolean }) => {


    return (
        <div className="w-screen min-h-screen md:overflow-y-hidden flex flex-col items-center"
            style={{
                background: `
            linear-gradient(
                to bottom,
                var(--accent) 0%,
                color-mix(in srgb, var(--accent), var(--surface) 25%) 25%,
                color-mix(in srgb, var(--accent), var(--surface) 50%) 50%,
                color-mix(in srgb, var(--accent), var(--surface) 75%) 75%,
                var(--surface) 100%
            )
        `
            }}>
            <div className="flex flex-col md:pt-20 md:flex-row md:gap-50">
                <AppInfo />
                {newUser ? <Register /> : <Login />}
            </div>

            <div className="flex-1"></div>
            <Footer />
        </ div>
    );
}


export default AuthPage;