"use client";

import AppName from "../common/AppName";
import { usePathname } from "next/navigation";
import { ClipboardList, FilePlus, LogOut, House, Search } from "lucide-react";
import Link from "next/link";
import Image from "next/image";



const AsideBar = () => {

    const pathname = usePathname();
    const current = pathname.split("/")[2];
    const asideOptions = [
        { id: "home", name: "Home", icon: House, link: "/portal/home", current: current === "home" },
        { id: "search", name: "Search Lost Items", icon: Search, link: "/portal/search", current: current === "search" },
        { id: "report", name: "Report Lost/Found", icon: FilePlus, link: "/portal/report", current: current === "report" },
        { id: "my-reports", name: "My Reports", icon: ClipboardList, link: "/portal/my-reports", current: current === "my-reports" }
    ];

    return <div className="hidden md:block w-64 h-full bg-surface p-5 flex flex-col gap-5">

        <Link href="/portal/">
            <AppName />
        </Link>

        <ul className="w-full flex flex-col gap-5">
            {asideOptions.map((opt) => {

                const Icon = opt.icon;

                return <li className="w-full rounded-md" key={opt.id}>
                    <Link href={opt.link} className={`w-full p-2 flex gap-2 text-lg
                        items-center 
                        ${opt.current ? "text-accent font-extrabold" : "text-text font-bold"}`}>
                        {Icon && <Icon size={20} />}
                        {opt.name}
                    </Link>
                </li>
            })}
        </ul>

        {/* Profile Details */}
        <div className="mt-50 flex items-center gap-3">
            <div className="relative h-11 w-11 shrink-0 rounded-full overflow-hidden">
                <Image
                    src="/default-avatar.png"
                    alt="Profile"
                    fill
                    className="object-cover"
                />
            </div>

            <div className="flex flex-col min-w-0">
                <span className="text-sm font-semibold truncate">
                    Someone
                </span>
                <span className="text-xs text-muted truncate">
                    Student
                </span>
            </div>
        </div>

        {/* Logout Button */}
        <button
            className="w-full cursor-pointer flex items-center justify-center gap-2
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