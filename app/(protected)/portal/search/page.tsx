import TopSearch from "@/components/portal/TopSearch";
import SearchPageFeatures from "@/features/portal/SearchPageFeature";


export default function SearchPage() {

    return <div className="flex-1 w-full min-w-0 p-5 flex flex-col gap-5 items-center">
        <TopSearch />
        <SearchPageFeatures />
    </div>
}