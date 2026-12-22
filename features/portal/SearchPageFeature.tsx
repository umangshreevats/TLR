"use client";
import { useState } from "react";
import SearchCategory from "@/components/portal/SearchCategory";
import { Category } from "./ReportItem";
import Items from "@/components/portal/Items";

const SearchPageFeatures = ({ items }: { items?: any }) => {

    const [category, setCategory] = useState<Category>("other");
    return <div className="w-full flex flex-col min-w-0 gap-5  overflow-auto"
    style={{
        scrollbarWidth: "auto"
    }}>
        <SearchCategory category={category} setCategory={setCategory} />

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
    </div>
}


export default SearchPageFeatures;