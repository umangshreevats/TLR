"use client";

import AppName from "../common/AppName";
import { usePathname } from "next/navigation";
import { ClipboardList, FilePlus, LogOut, House, Search, SunMoon } from "lucide-react";
import Link from "next/link";
import { authClient } from "@/lib/auth/client";
import { useAuth } from "@/app/(protected)/AuthProvider";
import { useTheme } from "@/app/ThemeProviders";

const AsideBar = () => {


    const { user } = useAuth();
    const { toggleTheme } = useTheme();
    const pathname = usePathname();
    const current = pathname.split("/")[2];
    const asideOptions = [
        { id: "home", name: "Home", icon: House, link: "/portal/home", current: current === "home" },
        { id: "search", name: "Search Lost Items", icon: Search, link: "/portal/search", current: current === "search" },
        { id: "report", name: "Report Lost/Found", icon: FilePlus, link: "/portal/report", current: current === "report" },
        { id: "my-reports", name: "My Reports", icon: ClipboardList, link: "/portal/my-reports", current: current === "my-reports" }
    ];


    const handleLogout = async () => {
        const { error } = await authClient.signOut();

        if (!error) {
            window.location.replace("/");
        }
    };

    return <div className="w-full md:w-64 md:h-full md:bg-sidebar p-1 md:p-5 flex flex-col gap-1 md:gap-5 md:overflow-y-scroll" style={{
        scrollbarWidth: "none"
    }}>

        <div className="w-full flex justify-between items-center">
            <Link href="/portal/">
                <AppName />
            </Link>
            <div className="flex gap-2 items-center">
                <div className="md:hidden relative h-10 w-10 shrink-0 
                font-bold items-center justify-center flex rounded-full overflow-hidden bg-accent text-surface">
                    {user.name[0].toUpperCase()}
                </div>

                <button
                    type="button"
                    onClick={toggleTheme}
                    className="md:hidden flex w-auto md:w-full cursor-pointer items-center justify-center gap-2
    rounded-full border border-border p-2.5
    text-sm font-semibold text-accent
    bg-surface hover:bg-sidebar
    hover:border-accent/40
    transition-all duration-200"
                >
                    <SunMoon size={18} />
                </button>
                {/* Logout Button */}
                <button
                    type="button"
                    onClick={handleLogout}
                    className="flex md:hidden rounded-full cursor-pointer items-center justify-center gap-2
        border border-border p-2
        text-sm font-medium text-red-500
        hover:bg-red-500/10 transition-colors"
                >
                    <LogOut size={17} />
                </button>
            </div>
        </div>

        <ul className="w-full md:mt-10 flex md:flex-col gap-5">
            {asideOptions.map((opt) => {

                const Icon = opt.icon;

                return <li className="w-full rounded-md" key={opt.id}>
                    <Link href={opt.link} className={`w-full p-2 flex gap-2 text-lg
                        items-center 
                        ${opt.current ? "text-accent font-extrabold" : "text-text font-bold"}`}>
                        {Icon && <Icon size={25} className="font-bold" />}
                        <span className="hidden md:inline">{opt.name}</span>
                    </Link>
                </li>
            })}
        </ul>

        {/* Profile Details */}
        <div className="hidden mt-50 md:flex items-center gap-3">
            <div className="relative h-11 w-11 shrink-0 font-bold items-center justify-center flex rounded-full overflow-hidden bg-accent text-surface">
                {user.name[0].toUpperCase()}
            </div>

            <div className="flex flex-col min-w-0">
                <span className="text-sm font-semibold truncate">
                    {user.name}
                </span>

                <span className="text-sm font-light text-secondary-text truncate">
                    {user.email}
                </span>
            </div>
        </div>

        {/*Theme Button*/}
        <button
            type="button"
            onClick={toggleTheme}
            className="hidden md:flex w-full cursor-pointer items-center justify-center gap-2
    rounded-lg border border-border p-2.5
    text-sm font-semibold text-accent
    bg-surface hover:bg-sidebar
    hover:border-accent/40
    transition-all duration-200"
        >
            <SunMoon size={18} />
            Change Theme
        </button>


        {/* Logout Button */}
        <button
            type="button"
            onClick={handleLogout}
            className="hidden md:flex w-full cursor-pointer items-center justify-center gap-2
        rounded-lg border border-border p-2
        text-sm font-medium text-red-500
        hover:bg-red-500/10 transition-colors"
        >
            <LogOut size={17} />
            Logout
        </button>
    </div>
}


export default AsideBar;