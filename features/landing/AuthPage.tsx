"use client";

import AppInfo from "@/components/landing/AppInfo";
import Login from "@/components/landing/Login";
import Register from "@/components/landing/Register";



const AuthPage = ({ newUser }: { newUser: boolean }) => {


    return (
        <div className="w-screen h-screen overflow-y-hidden flex gap-0 bg-background">
            <AppInfo />
            {newUser ? <Register /> : <Login />}
        </ div>
    );
}


export default AuthPage;