import TopSearch from "@/components/portal/TopSearch";

export default function SearchPage() {

    return <div className="flex-1 w-full p-5 flex flex-col gap-5 items-center">
        <TopSearch />
        <SearchPage />
    </div>
}