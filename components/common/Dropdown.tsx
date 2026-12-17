"use client";
import { LucideIcon } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export type NavOption = {
    name: string,
    icon: LucideIcon,
    onClick: () => void,
    selected: boolean,
    id: string
}

const Dropdown = ({ children, className = "", navOptions }: { children: React.ReactNode, className?: string, navOptions: NavOption[] }) => {

    const buttonRef = useRef<HTMLButtonElement | null>(null);
    const [buttonPos, setButtonPos] = useState({
        x: 0,
        y: 0,
        width: 0,
        height: 0
    });
    const [open, setOpen] = useState(false);


    useEffect(() => {
        if (!buttonRef.current) return;

        const rect = buttonRef.current.getBoundingClientRect();
        setButtonPos({
            x: rect.left,
            y: rect.bottom,
            width: rect.width,
            height: rect.height
        });

    }, []);


    return <div className="relative inline-block">
        <button
            ref={buttonRef}
            onClick={() => setOpen(!open)}
            type="button" className={`${className} cursor-pointer`}>
            {children}
        </button>

        {open && <div className="fixed top-full right-0 mt-2 w-48 z-50
                    rounded-lg border border-border bg-surface
                    shadow-lg flex flex-col gap-1 p-2"
            style={{
                top: buttonPos.y + 8,
                left: buttonPos.x,
                transform: "translateX(-100%)"
            }}>
            {navOptions.map((no) => {

                const Icon = no.icon;
                return <button type="button" onClick={no.onClick} key={no.id} className={`w-full cursor-pointer 
                flex items-center gap-2 ${no.selected ? "bg-accent text-surface" : "bg-surface text-text"}`}>
                    {Icon && <Icon />}
                    {no.name}
                </button>
            })}
        </div>}
    </div>
}


export default Dropdown;