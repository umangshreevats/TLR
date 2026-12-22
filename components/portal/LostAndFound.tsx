"use client";
import { useState } from "react";



const LostAndFound = ({ items }: { items: any[] }) => {

    const total = items.length;
    const found = items.filter(item => item.report_type === "found").length;
    const lost = items.filter(item => item.report_type === "lost").length;
    return <div className="w-full bg-surface p-5 gap-5 rounded-md grid grid-rows-1 
    grid-cols-3 md:grid-rows-3 md:grid-cols-1 lg:grid-rows-1 lg:grid-cols-3">
        <div className="w-full p-3 aspect-square bg-accent text-center flex flex-col items-center justify-center rounded-md text-surface">
            <p className="text-2xl font-bold text-background">{total}</p>
            <p className="text-xl text-surface">Total Items</p>
        </div>

        <div className="w-full p-3 aspect-square bg-accent text-center flex flex-col items-center justify-center rounded-md text-surface">
            <p className="text-2xl font-bold text-background">{lost}</p>
            <p className="text-xl text-surface">Lost Items</p>
        </div>

        <div className="w-full aspect-square p-3 bg-accent text-center flex flex-col items-center justify-center rounded-md text-surface">
            <p className="text-2xl font-bold text-background">{found}</p>
            <p className="text-xl text-surface">Found Items</p>
        </div>
    </div>
}


export default LostAndFound;