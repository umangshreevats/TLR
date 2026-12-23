"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLoginSubmit = async (e: any) => {

        e.preventDefault();
        
        try {

            if(email.trim().length === 0 || password.trim().length === 0) {
                toast.error("One or more fields are empty");
                return;
            }

            setLoading(true);

            const response = await fetch("/api/auth/login", {
                method: "POST",
                body: JSON.stringify({
                    email,
                    password
                })
            });

            const result = await response.json();

            if(!response.ok) {
                toast.error("Some error occured while logging in: " + result.message);
                setLoading(false);
                return;
            }

            toast.success("Login successful");
            window.location.replace("/portal");
        } catch(error: unknown) {

            if(error instanceof Error) {
                toast.error("Some error occured while logging in: " + error.message);
            }
        } finally {
            setLoading(false);
        }
    }

    return <div className="flex-1 h-full flex flex-col justify-center p-5">
        <form onSubmit={handleLoginSubmit} className="w-full md:w-[400px] min-h-[500px] bg-secondary-accent rounded-2xl p-10">
            <h2 className="font-bold text-4xl text-surface">
                Login
            </h2>

            <div className="flex flex-col gap-5 mt-16">
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} 
                placeholder="Enter your Email" 
                className="w-full p-2 outline-none rounded-sm text-lg bg-surface text-text" />

                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your Password" 
                className="w-full outline-none p-2 rounded-sm text-lg bg-surface text-text" />

                <button type="submit" disabled={loading} className="w-full disabled:cursor-not-allowed cursor-pointer p-2 text-lg text-surface bg-accent rounded-sm">
                    {loading ? "Submitting..." : "Login"}
                </button>

                <p className="w-full p-1 text-surface">
                    New on this platform?
                    <Link href="/register" className="font-bold">
                        {" Register"}
                    </Link>
                </p>
            </div>
        </form>
    </div>
}


export default Login;