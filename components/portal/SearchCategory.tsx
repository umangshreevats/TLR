"use client";

import { type Category, categories } from "@/features/portal/ReportItem";
import { useRouter } from "next/navigation";




const SearchCategory = ({ category, query, page, filter, order }: {
    category: Category,
    query: string,
    page: string,
    filter: "all" | "lost" | "found",
    order: "asc" | "desc"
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
                            onClick={() => {
                                window.location.replace(`/portal/search/query?query=${query}&category=${cat.value}&page=${page}&filter=${filter}&order=${order || "asc"}`);
                            }}
                            className={`size-30 shrink-0 p-2 flex items-center 
                                justify-center rounded-md
                                flex-col
                                cursor-pointer
                            ${cat.value === category ? "bg-accent text-surface border-2 border-surface" : 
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