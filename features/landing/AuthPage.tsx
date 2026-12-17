"use client";

import AppInfo from "@/components/landing/AppInfo";
import Login from "@/components/landing/Login";
import Register from "@/components/landing/Register";
import { schoolCampus } from "@/data/images";


const AuthPage = ({ newUser }: { newUser: boolean }) => {


    return (
        <div className="w-screen h-screen md:overflow-y-hidden 
        flex flex-col md:flex-row gap-0"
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
            <AppInfo />
            {newUser ? <Register /> : <Login />}
        </ div>
    );
}


export default AuthPage;