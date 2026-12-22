import TopSearch from "@/components/portal/TopSearch";
import { Search } from "lucide-react";


export default function SearchPage() {

    return <div className="flex-1 w-full min-w-0 p-5 flex flex-col gap-5 items-center">
        <TopSearch />
        <div className="w-full text-xl h-screen overflow-none flex items-center justify-center flex-col gap-3">

            <Search size={40} className="text-secondary-text" />
            <p className="w-[50%] text-center text-secondary-text">
                Search any item, that you might have lost, and are looking for, or if you found
                any item that you might think other have lost.
            </p>
        </div>
    </div>
}