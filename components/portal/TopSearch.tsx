"use client";
import { Search } from "lucide-react";


const TopSearch = () => {


    return <form className="w-full flex gap-5 items-center">

        <input type="text" placeholder="Search" className="flex-1 p-3 border border-accent 
        bg-surface text-secondary-text rounded-md" />

        <button type="submit" className="p-3 rounded-md border-2 cursor-pointer border-text">
            <Search />
        </button>
    </form>
}


export default TopSearch;