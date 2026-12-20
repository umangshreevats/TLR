"use client";
import { useState } from "react";
import { Search, PackageCheck } from "lucide-react";


const ReportItem = () => {


    const [itemInfo, setItemInfo] = useState({
        reporting_type: "lost",
        item_name: "",
        item_description: ""
    })
    return <section className="flex-1 bg-background overflow-y-scroll">

        <form className="w-full flex flex-col p-5 gap-10">
            <div className="w-full">
                <h1 className="text-4xl p-2 font-bold text-text border-b-2 border-dashed border-text">
                    Create an Item Report
                </h1>

                <p className="text-lg text-text-secondary px-3">
                    Report a lost or found item on your campus
                </p>
            </div>

            {/*Reporting type*/}
            <div className="w-full flex flex-col gap-5 border-b border-b-text pb-10">
                <h2 className="w-full font-bold text-text text-2xl">
                    What are you reporting?
                </h2>

                <div className="w-full grid grid-cols-2 gap-2">
                    <button
                        type="button"
                        onClick={() => setItemInfo(prev => ({
                            ...prev,
                            reporting_type: "lost"
                        }))}
                        className={`w-full h-50 flex flex-col items-center justify-center gap-3 rounded-md cursor-pointer border border-accent transition-colors
    ${itemInfo.reporting_type === "lost" ? "bg-secondary-accent text-surface" : "bg-inherit text-text hover:bg-secondary-accent/10"}`}
                    >
                        <Search size={36} />
                        <div className="flex flex-col items-center gap-1">
                            <h3 className="text-xl font-bold">Lost Item</h3>
                            <p className="text-sm opacity-80">I lost something and want to find it.</p>
                        </div>
                    </button>

                    <button
                        type="button"
                        onClick={() => setItemInfo(prev => ({
                            ...prev,
                            reporting_type: "found"
                        }))}
                        className={`w-full h-50 flex flex-col items-center justify-center gap-3 rounded-md cursor-pointer border border-accent transition-colors
    ${itemInfo.reporting_type === "found" ? "bg-secondary-accent text-surface" : "bg-inherit text-text hover:bg-secondary-accent/10"}`}
                    >
                        <PackageCheck size={36} />
                        <div className="flex flex-col items-center gap-1">
                            <h3 className="text-xl font-bold">Found Item</h3>
                            <p className="text-sm opacity-80">I found something and want to return it.</p>
                        </div>
                    </button>
                </div>
            </div>

            {/*Item informations*/}
            {/*Name*/}
            <div className="w-full flex flex-col gap-5">
                <h2 className="w-full font-bold text-text text-2xl">
                    Item Name
                </h2>

                <input type="text" 
                value={itemInfo.item_name}
                onChange={(e) => setItemInfo(prev => ({
                    ...prev,
                    item_name: e.target.value
                }))}
                className="w-full p-3 outline-none rounded-sm bg-surface border border-accent"
                    placeholder="What you found?" />
            </div>

            {/*Description*/}
             <div className="w-full flex flex-col gap-5">
                <h2 className="w-full font-bold text-text text-2xl">
                    Item Description
                </h2>

                <textarea 
                value={itemInfo.item_description}
                onChange={(e) => setItemInfo(prev => ({
                    ...prev,
                    item_description: e.target.value
                }))}
                className="w-full p-3 outline-none h-64 rounded-sm bg-surface border border-accent"
                    placeholder="Write description about the item?" />
            </div>
        </form>
    </section>
}

export default ReportItem;