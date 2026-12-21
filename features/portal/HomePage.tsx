"use client";
import TopSearch from "@/components/portal/TopSearch";
import { useEffect, useState, useRef } from "react";
import {
    PanelsTopLeft,
    LayoutGrid,
    List
} from "lucide-react";
import { NavOption } from "@/components/common/Dropdown";
import Dropdown from "@/components/common/Dropdown";
import Items from "@/components/portal/Items";
import { useAuth } from "@/app/(protected)/AuthProvider";
import { toast } from "sonner";

type ViewMode = "post" | "grid" | "list";
const HomePage = () => {

    const { user } = useAuth();
    const [currFilter, setCurrFilter] = useState<"allI" | "lostI" | "foundI">("allI");
    const filters = [
        { id: "allI", name: "All Items", current: currFilter === "allI" },
        { id: "lostI", name: "Lost Items", current: currFilter === "lostI" },
        { id: "foundI", name: "Found Items", current: currFilter === "foundI" }
    ];

    const [viewMode, setViewMode] = useState<ViewMode>("post");
    const [items, setItems] = useState<any[]>([]);
    const [limitReached, setLimitReached] = useState(false);
    const [loading, setLoading] = useState(false);
    const [skip, setSkip] = useState(0);
    const hasFetched = useRef(false);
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

    const loadReports = async () => {

        setLoading(true);
        try {

            const response = await fetch(`/api/report/${user.institution_id}?limit=10&skip=${skip}`);

            const result = await response.json();

            if (!response.ok) {
                toast.error("Error fetching the reports!" + result.message);
                return;
            }

            setItems(prev => [...prev, ...result.items]);
            setSkip(prev => prev + result.nextSkip);
            setLimitReached(result.limitReached);
        } catch (error: unknown) {

            if (error instanceof Error) {
                toast.error("Error fetching the reports!" + error.message);
            }
        } finally {
            setLoading(false);
        }
    }


    useEffect(() => {

        if (hasFetched.current) return;

        hasFetched.current = true;
        loadReports();
    }, []);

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

        {items.length === 0 ? <div className="w-full text-center">There isn't seems to be anything here!</div> : 
        <div className="flex flex-col gap-5">
            {items?.map((item) => (
                <div key={item.id}>
                    <Items item={item} />
                </div>
            ))}
        </div>}

        {!limitReached ? <button disabled={loading || limitReached} type="button"
            onClick={async () => await loadReports()}
            className="p-2 outline-none cursor-pointer rounded-sm border border-accent 
            bg-surface text-text">
            {loading ? "Loading..." : "Load More"}
        </button> : <div className="w-full text-center">No more reports</div>}
    </section>
}


export default HomePage;