"use client";
import { useState } from "react";
import { Search, PackageCheck,
    Laptop,
    Shirt,
    Watch,
    FileText,
    BookOpen,
    PenLine,
    Backpack,
    Gem,
    KeyRound,
    IdCard,
    Droplets,
    Dumbbell,
    Package,
 } from "lucide-react";

import MyDatePicker from "@/components/common/MyDatePicker";
import { toast } from "sonner";


export type Category =
  | "electronics"
  | "clothing"
  | "accessories"
  | "documents"
  | "books"
  | "stationery"
  | "bags"
  | "jewellery"
  | "keys"
  | "id_cards"
  | "water_bottles"
  | "sports_equipment"
  | "other";


export type Item = {
    reporting_type: "lost" | "found",
    item_name: string,
    category: Category,
    item_description: string,
    location: string,
    date: Date | null,
    item_image: File | null,
    next_step: string;
}


export const categories = [
    { value: "electronics", label: "Electronics", icon: Laptop },
    { value: "clothing", label: "Clothing", icon: Shirt },
    { value: "accessories", label: "Accessories", icon: Watch },
    { value: "documents", label: "Documents", icon: FileText },
    { value: "books", label: "Books", icon: BookOpen },
    { value: "stationery", label: "Stationery", icon: PenLine },
    { value: "bags", label: "Bags", icon: Backpack },
    { value: "jewellery", label: "Jewellery", icon: Gem },
    { value: "keys", label: "Keys", icon: KeyRound },
    { value: "id_cards", label: "ID Cards", icon: IdCard },
    { value: "water_bottles", label: "Water Bottles", icon: Droplets },
    { value: "sports_equipment", label: "Sports Equipment", icon: Dumbbell },
    { value: "other", label: "Other", icon: Package },
] as const;


const ReportItem = () => {
    const [itemInfo, setItemInfo] = useState<Item>({
        reporting_type: "lost",
        item_name: "",
        category: "other",
        item_description: "",
        location: "",
        date: null,
        item_image: null,
        next_step: ""
    });
    const [loading, setLoading] = useState(false);

    const handleReportSubmit = async (e: any) => {

        e.preventDefault();

        try {

            if (itemInfo.reporting_type.length === 0 || itemInfo.item_name.length === 0 || itemInfo.location.length === 0 || !itemInfo.date
            ) {
                toast.error("Some of the fields are empty");
                return;
            }

            setLoading(true);

            console.log(itemInfo);
            const formData = new FormData();
            formData.set("report_type", itemInfo.reporting_type);
            formData.set("item_name", itemInfo.item_name);
            formData.set("item_description", itemInfo.item_description);
            formData.set("location", itemInfo.location);
            formData.set("date", itemInfo.date.toISOString());
            formData.set("category", itemInfo.category);
            formData.set("next_step", itemInfo.next_step);

            if (itemInfo.item_image) {
                formData.set("item_image", itemInfo.item_image);
            }

            const response = await fetch(`/api/report`, {
                method: "POST",
                body: formData
            });


            const result = await response.json();

            if (!response.ok) {
                toast.error("Error submitting the report: " + result.message);
                setLoading(false);
                return;
            }

            toast.success("Report submitted successfully!");

            setItemInfo({
                reporting_type: "lost",
                item_name: "",
                item_description: "",
                location: "",
                category: "other",
                date: null,
                item_image: null,
                next_step: ""
            });
        } catch (error: unknown) {

            if (error instanceof Error) {
                toast.error("Error submitting the report: " + error.message);
            }
        } finally {
            setLoading(false);
        }
    }
    return <section className="w-full md:w-[1100px] min-w-0 bg-background flex-1 min-h-0 overflow-y-auto">

        <form onSubmit={handleReportSubmit} className="w-full flex flex-col p-5 gap-8">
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
            {/*Item Image*/}
            <div className="w-full p-5 gap-2 rounded-md border-2 border-dashed border-accent 
            bg-secondary-accent text-surface flex items-center justify-center flex-col">
                {itemInfo.item_image ? "Image Uploaded(tap upload to replace, and remove to remove it)" : "Upload Image (optional)"}
                <label className="p-2 rounded-md bg-accent text-surface cursor-pointer" htmlFor="item-image">
                    Upload
                </label>

                {itemInfo.item_image && <button type="button" 
                onClick={() => setItemInfo(prev => ({
                    ...prev,
                    item_image: null
                }))}
                className="p-2 rounded-md cursor-pointer bg-surface text-error">
                    Remove
                </button>}

                <input type="file"
                    accept="image/jpeg, image/png, image/webp"
                    className="hidden" id="item-image"
                    onChange={(e) => setItemInfo(prev => ({
                        ...prev,
                        item_image: e.target.files ? e.target.files[0] : null
                    }))} />
            </div>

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
                    placeholder={itemInfo.reporting_type === "found" ? `What you found?` : "What you lost?"} />
            </div>


            {/* Category */}
            <div className="w-full flex flex-col gap-5">
                <h2 className="w-full font-bold text-text text-2xl">
                    Item Category
                </h2>

                <select
                    value={itemInfo.category}
                    onChange={(e) => setItemInfo(prev => ({
                        ...prev,
                        category: (e.target.value as Category)
                    }))}
                    className="w-full p-3 outline-none rounded-sm bg-surface border border-accent text-text"
                >
                    {categories.map(category => (
                        <option key={category.value} value={category.value}>
                            {category.label}
                        </option>
                    ))}
                </select>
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


            {/*Next Step*/}
            <div className="w-full flex flex-col gap-5">
                <h2 className="w-full font-bold text-text text-2xl">
                    {itemInfo.reporting_type === "lost" ?
                    "How to inform?" : "Where to recover?"}
                </h2>

                <textarea
                    value={itemInfo.next_step}
                    onChange={(e) => setItemInfo(prev => ({
                        ...prev,
                        next_step: e.target.value
                    }))}
                    className="w-full p-3 outline-none h-64 rounded-sm bg-surface border border-accent"
                    placeholder="Tell what to do for the recovery of the item" />
            </div>

            {/*Location*/}
            <div className="w-full flex flex-col gap-5">
                <h2 className="w-full font-bold text-text text-2xl">
                    {itemInfo.reporting_type === "lost" ? "Lost Location" : "Found Location"}
                </h2>

                <input type="text"
                    value={itemInfo.location}
                    onChange={(e) => setItemInfo(prev => ({
                        ...prev,
                        location: e.target.value
                    }))}
                    className="w-full p-3 outline-none rounded-sm bg-surface border border-accent"
                    placeholder={itemInfo.reporting_type === "lost" ? "Where was item lost?" : "Where was item found?"} />
            </div>

            {/*Date and time picker*/}
            <div className="w-full flex flex-col gap-5">
                <h2 className="w-full font-bold text-text text-2xl">
                    Enter date and time
                </h2>

                <MyDatePicker value={itemInfo.date} onChange={(date: Date | null) => setItemInfo(prev => ({
                    ...prev,
                    date: date
                }))} />
            </div>


            {/*Submit Button*/}
            <button type="submit" disabled={loading} className={`p-3 cursor-pointer disabled:cursor-not-allowed disabled:bg-secondary-accent
             hover:bg-secondary-accent 
            rounded-md bg-accent text-surface text-center`}>
                {loading ? "Submitting..." : "Submit"}
            </button>
        </form>
    </section>
}

export default ReportItem;