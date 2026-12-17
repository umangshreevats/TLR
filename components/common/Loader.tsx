"use client";
import { ShoppingBag } from "lucide-react";


const Loader = ({ displayText = "know your stuff" }: { displayText?: string }) => {

    return <div className="flex flex-col items-cente justify-center gap-5">
        <div className="relative flex h-14 w-14 items-center justify-center">
            <div className="absolute inset-0 rounded-full border-[3px] border-[var(--surface-secondary)] border-t-[var(--accent)] animate-spin" />

            <ShoppingBag
                size={23}
                className="text-[var(--accent)]"
            />
        </div>

        <p className="text-sm font-medium text-[var(--accent)]">
            {displayText}
        </p>
    </div>
}


export default Loader;