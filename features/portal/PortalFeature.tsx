"use client";

import LostAndFound from "@/components/portal/LostAndFound";


const PortalFeature = ({ items }: { items: any[] }) => {

    return <div className="flex-1 flex-col items-center p-5">
        <LostAndFound
        items={items} />
    </div>
}


export default PortalFeature;