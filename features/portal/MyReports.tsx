"use client";
import { toast } from "sonner";
import { useState, useEffect, useRef } from "react";
import Items from "@/components/portal/Items";
import PortalFeature from "./PortalFeature";


const MyReports = () => {

    const [items, setItems] = useState<any[]>([]);
    const [skip, setSkip] = useState(0);
    const [limitReached, setLimitReached] = useState(false);
    const [loading, setLoading] = useState(false);
    const fetchRef = useRef(false);


    const loadUserReports = async () => {

        setLoading(true);

        try {

            const response = await fetch(`/api/report?limit=10&skip${skip}`);

            const result = await response.json();

            if (!response.ok) {
                toast.error("Error fetching the reports!" + result.message);
                setLoading(false);
                return;
            }

            setLimitReached(result.limitReached);
            setSkip(result.nextSkip);
            setItems(prev => [...prev, ...result.items]);
        } catch (error: unknown) {

            if (error instanceof Error) {
                toast.error("Error fetching the reports!" + error.message);
            }
        } finally {
            setLoading(false);
        }
    }


    useEffect(() => {


        if (fetchRef.current) return;

        fetchRef.current = true;

        loadUserReports();
    }, []);

    return <div className="w-full min-w-0 flex-1 flex flex-col-reverse md:flex-row">
        <section
            className="w-full min-w-0 flex-1 md:flex-none md:w-[900px]
    overflow-y-auto flex flex-col gap-5 p-5"
            style={{ scrollbarWidth: "none" }}
        >
            {items.length === 0 ? <div className="w-full text-center">There isn't seems to be anything here!</div> :
                <div className="flex flex-col gap-5">
                    {items?.map((item) => (
                        <div key={item.id}>
                            <Items item={item} />
                        </div>
                    ))}
                </div>}

            {!limitReached ? <button disabled={loading || limitReached} type="button"
                onClick={async () => await loadUserReports()}
                className="p-2 outline-none cursor-pointer rounded-sm border border-accent 
                    bg-surface text-text">
                {loading ? "Loading..." : "Load More"}
            </button> : <div className="w-full text-center">No more reports</div>}
        </section>
        <PortalFeature items={items} className="hidden xl:flex" />
    </div>
}


export default MyReports;