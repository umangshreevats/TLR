"use client";
import { useState } from "react";
import SearchCategory from "@/components/portal/SearchCategory";
import { Category } from "./ReportItem";
import Items from "@/components/portal/Items";
import Dropdown from "@/components/common/Dropdown";
import {
    ArrowDown,
    ArrowUp
} from "lucide-react";
import { useRouter } from "next/navigation";

const SearchPageFeatures = ({ items, filter, order, query, page, selectedCategory, totalPages }: { items?: any, filter: "all" | "lost" | "found", order: "asc" | "desc", query: string, page: string, selectedCategory: Category, totalPages?: number }) => {

    const router = useRouter();
    const [currFilter, setCurrFilter] = useState<"all" | "lost" | "found">(filter ?? "all");
    const filters = [
        { id: "all", name: "All Items", current: currFilter === "all" },
        { id: "lost", name: "Lost Items", current: currFilter === "lost" },
        { id: "found", name: "Found Items", current: currFilter === "found" }
    ];

    const viewOptions: any[] = [
        {
            id: "asc",
            name: "Oldest First",
            icon: ArrowUp,
            selected: order === "asc",
            onClick: () => {
                const params = new URLSearchParams(window.location.search);
                params.set("query", query);
                params.set("category", selectedCategory);
                params.set("page", page);
                params.set("filter", filter ?? "all");
                params.set("order", "asc");
                window.location.replace(`${window.location.pathname}?${params.toString()}`);
            }
        },
        {
            id: "desc",
            name: "Newest First",
            icon: ArrowDown,
            selected: order === "desc",
            onClick: () => {
                const params = new URLSearchParams(window.location.search);
                params.set("query", query);
                params.set("category", selectedCategory);
                params.set("page", page);
                params.set("filter", filter ?? "all");
                params.set("order", "desc");
                window.location.replace(`${window.location.pathname}?${params.toString()}`);
            }
        }
    ];

    const currentPage = Number(page) || 1;
    const pages = totalPages ?? 0;

    const navigateToPage = (newPage: number) => {
        const params = new URLSearchParams({
            query,
            category: selectedCategory,
            page: String(newPage),
            filter,
            order
        });

        window.location.replace(`/portal/search/query?${params.toString()}`);
    };
    return <div className="w-full flex flex-col min-w-0 gap-5  overflow-auto"
        style={{
            scrollbarWidth: "auto"
        }}>
        <div className="relative w-full flex gap-2 items-center">
            {filters.map((f) => <button key={f.id}
                onClick={() => {
                    window.location.replace(`/portal/search/query?query=${query}&category=${selectedCategory}&page=${page}&filter=${f.id}&order=${order || "asc"}`);
                }}
                type="button" className={`p-2 rounded-xl border border-accent
            cursor-pointer text-secondary ${f.id === currFilter && "bg-secondary-accent text-surface border-none"}`}>
                {f.name}
            </button>)}

            <div className="flex-1" />

            <Dropdown navOptions={viewOptions} className="p-2 rounded-lg border border-border">
                {order === "asc" ? (
                    <ArrowUp size={20} />
                ) : (
                    <ArrowDown size={20} />
                )}
                {order === "asc" ? "Oldest First" : "Newest First"}
            </Dropdown>
        </div>
        <SearchCategory
            query={query}
            order={order}
            page={page}
            filter={filter}
            category={selectedCategory} />

        {items && <div className="w-full flex flex-col items-center gap-5"
            style={{
                scrollbarWidth: "none"
            }}>
            {items.map((item: any) => (
                <div key={item.id}>
                    <Items item={item} />
                </div>
            ))}
        </div>}

        {/* Pagination */}
        <div className="w-full flex items-center justify-center gap-5">

            <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => navigateToPage(currentPage - 1)}
                className="px-4 py-2 rounded-lg border border-accent disabled:opacity-40 disabled:cursor-not-allowed"
            >
                Previous
            </button>

            <span className="text-secondary font-medium">
                Page {currentPage} of {pages}
            </span>

            <button
                type="button"
                disabled={currentPage >= pages || pages === 0}
                onClick={() => navigateToPage(currentPage + 1)}
                className="px-4 py-2 rounded-lg border border-accent disabled:opacity-40 disabled:cursor-not-allowed"
            >
                Next
            </button>

        </div>
    </div>
}


export default SearchPageFeatures;