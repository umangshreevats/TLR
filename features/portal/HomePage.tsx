"use client";
import TopSearch from "@/components/portal/TopSearch";
import { useState } from "react";

const HomePage = () => {

    const [currFilter, setCurrFilter] = useState<"allI" | "lostI" | "foundI">("allI");
    const filters = [
        { id: "allI", name: "All Items", current: currFilter === "allI" },
        { id: "lostI", name: "Lost Items", current: currFilter === "lostI" },
        { id: "foundI", name: "Found Items", current: currFilter === "foundI" }
    ];

    return <section className="w-full md:w-[60%] flex flex-col gap-5 p-5">
        <TopSearch />

        <div className="w-full flex gap-2">
            {filters.map((f) => <button key={f.id} 
            onClick={() => setCurrFilter(f.id as "allI" | "lostI" | "foundI")}
            type="button" className={`p-2 rounded-xl border border-accent
            cursor-pointer text-secondary ${f.current && "bg-secondary-accent text-surface border-none"}`}>
                {f.name}
            </button>)}
        </div>
    </section>
}


export default HomePage;