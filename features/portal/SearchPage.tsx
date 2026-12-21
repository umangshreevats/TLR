"use client";
import { useState } from "react";
import SearchCategory from "@/components/portal/SearchCategory";
import { Category } from "./ReportItem";

const SearchPage = () => {

    const [category, setCategory] = useState<Category>("other");
    return <div className="w-full p-5 flex flex-col gap-5">
        <SearchCategory category={category} setCategory={setCategory} />
    </div>
}


export default SearchPage;