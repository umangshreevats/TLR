"use client";

import LostAndFound from "@/components/portal/LostAndFound";
import Footer from "../landing/Footer";
import AsideBar from "@/components/portal/AsideBar";


const PortalFeature = ({ items, className = "" }: { items?: any[], className?: string }) => {

    return <div className={`flex-1 flex w-full md:w-auto md:max-w-[500px] flex-col-reverse md:flex-col gap-5 p-1 md:p-5 ${className}`}>
        <div className="hidden md:block">
            <LostAndFound
                items={items || []} />
        </div>

        <div className="w-full md:hidden block">
            <AsideBar />
        </div>
        <div className="hidden md:block">
            <Footer />
        </div>
    </div>
}


export default PortalFeature;