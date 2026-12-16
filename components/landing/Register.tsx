"use client";

import Link from "next/link";



const Register = () => {


    return <div className="flex-1 h-full flex flex-col justify-center p-10">
        <form className="w-full min-h-[500px] bg-secondary-accent rounded-2xl p-10">
            <h2 className="font-bold text-4xl text-surface">
                Register
            </h2>

            <div className="mt-16 gap-5 flex flex-col">
                <input type="text" placeholder="Enter your Username" className="w-full p-2 outline-none rounded-sm text-lg bg-surface text-text" />

                <input type="email" placeholder="Enter your email" className="w-full p-2 outline-none rounded-sm text-lg bg-surface text-text" />

                <input type="password" placeholder="Enter your password" className="w-full outline-none p-2 rounded-sm text-lg bg-surface text-text" />

                <input type="text" placeholder="Enter your school/collage Id" className="w-full outline-none p-2 rounded-sm text-lg bg-surface text-text" />

                <button type="submit" className="w-full cursor-pointer p-2 text-lg text-surface bg-accent rounded-sm">
                    Register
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