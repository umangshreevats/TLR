"use client";

import { type Category, categories } from "@/features/portal/ReportItem";
import { SetStateAction } from "react";




const SearchCategory = ({ category, setCategory }: {
    category: Category,
    setCategory: React.Dispatch<SetStateAction<Category>>
}) => {


    return <div className="w-full p-2 rounded-md bg-accent flex flex-col gap-2">
        {categories.map((cat) => (
            <button type="button"
            onClick={() => setCategory(cat.value as Category)}
            className="aspect-square p-5 flex items-center justify-center bg-secondary-accent
            text-surface rounded-md">
                {cat.label}
            </button>
        ))}
    </div>
}


export default SearchCategory;