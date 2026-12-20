"use client";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";

const TopSearch = ({ displayOnly = false }: { displayOnly?: boolean }) => {

    const router = useRouter();

    const handleNavigation = () => {

        if(displayOnly) {
            router.push("/portal/search");
        }
    }

    return <form className="w-full flex gap-5 items-center">

        <input
        readOnly={displayOnly}
        onClick={handleNavigation} 
        type="text" placeholder="Search any item" className="flex-1 p-3 border border-accent 
        bg-surface text-secondary-text rounded-md" />

        {!displayOnly && <button 
        onClick={handleNavigation}
        type="submit" className="p-3 rounded-md border-2 cursor-pointer border-text">
            <Search />
        </button>}
    </form>
}


export default TopSearch;