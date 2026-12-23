"use client";

import LostAndFound from "@/components/portal/LostAndFound";
import Footer from "../landing/Footer";


const PortalFeature = ({ items }: { items: any[] }) => {

    return <div className="flex-1 flex-col gap-5 items-center p-5">
        <LostAndFound
            items={items} />

        <div className="hidden md:block">
            <Footer />
        </div>
    </div>
}


export default PortalFeature;