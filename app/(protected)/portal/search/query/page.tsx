import { Category } from "@/features/portal/ReportItem";
import TopSearch from "@/components/portal/TopSearch";
import SearchPageFeatures from "@/features/portal/SearchPageFeature";
import { sql } from "@/lib/db";
import { requireAuth } from "@/lib/auth/require-auth";
import { getSignedImageUrl } from "@/lib/getSignedImageUrl";

export default async function SearchQuery(
    { searchParams }:
        { searchParams: Promise<{ page?: string, query?: string, category?: Category }> }
) {


    const user = await requireAuth();


    if (!user) {
        throw new Error("Unauthorized");
    }


    const queries = await searchParams;


    const { page, query, category } = queries;

    const limit = 10;
    const currentPage = Math.max(1, Number(page) || 1);
    const offset = (currentPage - 1) * limit;


    const items = await sql`
    SELECT *
    FROM public.reported_items
    WHERE institution_id = ${user.institution_id}
    AND ( item_name ILIKE ${`%${query}%`} OR item_description ILIKE ${`%${query}%`})
    ORDER BY created_at DESC
    LIMIT ${limit}
    OFFSET ${offset}
    `;
    const reportedItems = await Promise.all(
        items.map(async (item) => ({
            ...item,
            item_image: item.item_image
                ? await getSignedImageUrl(item.item_image)
                : null,
        }))
    );

    console.log(reportedItems);

    return <div className="flex-1 w-full min-w-0 p-5 flex flex-col gap-5 items-center">
        <TopSearch />
        <SearchPageFeatures items={reportedItems ?? []} />
    </div>
}