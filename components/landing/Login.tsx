"use client";

import Link from "next/link";
import { useState } from "react";


const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


    return <div className="flex-1 h-full flex flex-col justify-center p-10">
        <form className="w-full min-h-[500px] bg-secondary-accent rounded-2xl p-10">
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

                <button type="submit" className="w-full cursor-pointer p-2 text-lg text-surface bg-accent rounded-sm">
                    Login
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