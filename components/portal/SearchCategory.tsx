"use client";

import { type Category, categories } from "@/features/portal/ReportItem";
import { SetStateAction } from "react";




const SearchCategory = ({ category, setCategory }: {
    category: Category,
    setCategory: React.Dispatch<SetStateAction<Category>>
}) => {

    return (
        <div className="w-full min-w-0 flex flex-col gap-2 p-2 rounded-md bg-accent">

            {/* Scrollable container */}
            <div
                className="w-full min-w-0 overflow-x-auto"
                style={{ scrollbarWidth: "none"
                 }}
            >
                {/* Inner content */}
                <div className="flex w-max gap-4">
                    {categories.map((cat) => {

                        const Icon = cat.icon;
                        return <button
                            key={cat.value}
                            type="button"
                            onClick={() => setCategory(cat.value as Category)}
                            className={`size-30 shrink-0 p-2 flex items-center 
                                justify-center rounded-md
                                flex-col
                                cursor-pointer
                            ${cat.value === category ? "bg-accent text-surface-surface border border-surface-surface" : 
                                "bg-secondary-accent text-surface"}
                                `}
                        >
                            <Icon size={30} />
                            {cat.label}
                        </button>
                    })}
                </div>
            </div>
        </div>
    );
};

export default SearchCategory;