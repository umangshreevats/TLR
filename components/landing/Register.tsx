"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

const Register = () => {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [id, setId] = useState("");

    const [loading, setLoading] = useState(false);

    const handleRegisterSubmit = async (e: any) => {

        e.preventDefault();
        
        try {

            if(username.trim().length === 0 || email.trim().length === 0 || password.trim().length === 0) {
                toast.error("One or more fields are empty");
                return;
            }

            setLoading(true);

            const response = await fetch("/api/auth/register", {
                method: "POST",
                body: JSON.stringify({
                    name: username,
                    email,
                    password,
                    id
                })
            });

            const result = await response.json();

            if(!response.ok) {
                toast.error("Some error occured while registering: " + result.message);
                setLoading(false);
                return;
            }

            toast.success("Registering successful");
            window.location.replace("/portal");
        } catch(error: unknown) {

            if(error instanceof Error) {
                toast.error("Some error occured while registering in: " + error.message);
            }
        } finally {
            setLoading(false);
        }
    }

    return <div className="flex-1 h-full flex flex-col justify-center p-5">
        <form onSubmit={handleRegisterSubmit} className="w-full md:w-[400px] min-h-[500px] bg-secondary-accent rounded-2xl p-10">
            <h2 className="font-bold text-4xl text-surface">
                Register
            </h2>

            <div className="mt-16 gap-5 flex flex-col">
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your Username" 
                className="w-full p-2 outline-none rounded-sm text-lg bg-surface text-text" />

                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} 
                placeholder="Enter your Email" 
                className="w-full p-2 outline-none rounded-sm text-lg bg-surface text-text" />

                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your Password" 
                className="w-full outline-none p-2 rounded-sm text-lg bg-surface text-text" />

                <input type="text" value={id} onChange={(e) => setId(e.target.value)} 
                placeholder="Enter your school/collage Id" 
                className="w-full outline-none p-2 rounded-sm text-lg bg-surface text-text" />

                <button type="submit" disabled={loading} className="w-full disabled:cursor-not-allowed cursor-pointer p-2 text-lg text-surface bg-accent rounded-sm">
                    {loading ? "Submitting..." : "Register"}
                </button>

                <p className="w-full p-1 text-surface">
                    Already have an account? 
                    <Link href="/login" className="font-bold">
                     {" Login"}
                    </Link>
                </p>
            </div>
        </form>
    </div>
}


export default Register;