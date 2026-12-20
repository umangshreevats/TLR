"use client";
import TopSearch from "@/components/portal/TopSearch";
import { useState } from "react";
import {
    PanelsTopLeft,
    LayoutGrid,
    List
} from "lucide-react";
import { NavOption } from "@/components/common/Dropdown";
import Dropdown from "@/components/common/Dropdown";
import Items from "@/components/portal/Items";


type ViewMode = "post" | "grid" | "list";

const HomePage = () => {

    const [currFilter, setCurrFilter] = useState<"allI" | "lostI" | "foundI">("allI");
    const filters = [
        { id: "allI", name: "All Items", current: currFilter === "allI" },
        { id: "lostI", name: "Lost Items", current: currFilter === "lostI" },
        { id: "foundI", name: "Found Items", current: currFilter === "foundI" }
    ];

    const [viewMode, setViewMode] = useState<ViewMode>("post");
    const viewOptions: NavOption[] = [
        {
            id: "post",
            name: "Post View",
            icon: PanelsTopLeft,
            selected: viewMode === "post",
            onClick: () => setViewMode("post")
        },
        {
            id: "grid",
            name: "Grid View",
            icon: LayoutGrid,
            selected: viewMode === "grid",
            onClick: () => setViewMode("grid")
        },
        {
            id: "list",
            name: "List View",
            icon: List,
            selected: viewMode === "list",
            onClick: () => setViewMode("list")
        }
    ];

    return <section className="w-full md:w-[70%] overflow-scroll flex flex-col gap-5 p-5"
    style={{
        scrollbarWidth: "none"
    }}>
        <TopSearch displayOnly={true} />
        <div className="relative w-full flex gap-2 items-center">
            {filters.map((f) => <button key={f.id}
                onClick={() => setCurrFilter(f.id as "allI" | "lostI" | "foundI")}
                type="button" className={`p-2 rounded-xl border border-accent
            cursor-pointer text-secondary ${f.current && "bg-secondary-accent text-surface border-none"}`}>
                {f.name}
            </button>)}

            <div className="flex-1" />

            <Dropdown navOptions={viewOptions} className="p-2 rounded-lg border border-border">
                {viewMode === "post" && <PanelsTopLeft size={20} />}
                {viewMode === "grid" && <LayoutGrid size={20} />}
                {viewMode === "list" && <List size={20} />}
            </Dropdown>
        </div>

        <Items />

    </section>
}


export default HomePage;