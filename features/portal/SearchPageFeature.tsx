"use client";
import { useState } from "react";
import SearchCategory from "@/components/portal/SearchCategory";
import { Category } from "./ReportItem";

const SearchPageFeature = () => {

    const [category, setCategory] = useState<Category>("other");
    return <div className="w-full flex flex-col min-w-0 gap-5">
        <SearchCategory category={category} setCategory={setCategory} />
    </div>
}


export default SearchPageFeature;