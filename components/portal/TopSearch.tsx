"use client";
import { Search } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

const TopSearch = ({ displayOnly = false }: { displayOnly?: boolean }) => {

    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState("");

    const handleDisplayOnly = () => {

        if (displayOnly) {
            router.push("/portal/search");
        }
    }
    const handleSubmit = (e: any) => {

        e.preventDefault();

        router.push(`/portal/search/query?query=${searchQuery}&page=1`)
    }

    return <form onSubmit={handleSubmit} className="w-full flex gap-5 items-center">

        <input
            onClick={handleDisplayOnly}
            readOnly={displayOnly}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            type="text" placeholder="Search any item" className="flex-1 p-3 border border-accent 
        bg-surface text-secondary-text rounded-md" />

        {!displayOnly && <button
            onClick={handleDisplayOnly}
            type="submit" className="p-3 rounded-md border-2 cursor-pointer border-text">
            <Search />
        </button>}
    </form>
}


export default TopSearch;