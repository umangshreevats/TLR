import { Category } from "@/features/portal/ReportItem";
import TopSearch from "@/components/portal/TopSearch";
import SearchPageFeatures from "@/features/portal/SearchPageFeature";
import { sql } from "@/lib/db";
import { requireAuth } from "@/lib/auth/require-auth";
import { getSignedImageUrl } from "@/lib/getSignedImageUrl";

export default async function SearchQuery(
    { searchParams }:
        { searchParams: Promise<{ page?: string, query?: string, category?: Category, filter?: "all" | "lost" | "found", order: "asc" | "desc" }> }
) {


    const user = await requireAuth();


    if (!user) {
        throw new Error("Unauthorized");
    }


    const queries = await searchParams;


    const { page, query, category, filter, order } = queries;

    const limit = 1;
    const currentPage = Math.max(1, Number(page) || 1);
    const offset = (currentPage - 1) * limit;

    const orderBy = order === "desc" ? sql`DESC` : sql`ASC`;

    const [items, count] = await Promise.all([
        sql`
        SELECT
            ri.*,
            CASE
                WHEN u.id IS NOT NULL THEN
                    json_build_object(
                        'id', u.id,
                        'name', u.name,
                        'email', u.email
                    )
                ELSE NULL
            END AS user
        FROM public.reported_items ri
        LEFT JOIN public.users u
            ON ri.user_id::text = u.id
        WHERE ri.institution_id = ${user.institution_id}
        AND (
            ${filter ?? "all"} = 'all'
            OR ri.report_type::text = ${filter ?? "all"}
        )
        AND (
            ${category ?? "other"} = 'other'
            OR ri.category = ${category ?? "other"}::item_category
        )
        AND (
            ri.item_name ILIKE ${`%${query ?? ""}%`}
            OR ri.item_description ILIKE ${`%${query ?? ""}%`}
        )
        ORDER BY ri.created_at ${orderBy}
        LIMIT ${limit}
        OFFSET ${offset}
    `,

        sql`
        SELECT COUNT(*) AS total
        FROM public.reported_items ri
        WHERE ri.institution_id = ${user.institution_id}
        AND (
            ${filter ?? "all"} = 'all'
            OR ri.report_type::text = ${filter ?? "all"}
        )
        AND (
            ${category ?? "other"} = 'other'
            OR ri.category = ${category ?? "other"}::item_category
        )
        AND (
            ri.item_name ILIKE ${`%${query ?? ""}%`}
            OR ri.item_description ILIKE ${`%${query ?? ""}%`}
        )
    `
    ]);

    const totalItems = Number(count[0].total);
    const totalPages = Math.ceil(totalItems / limit);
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
        <SearchPageFeatures query={query ?? ""} selectedCategory={category ?? "other"} page={page ?? "1"} items={reportedItems ?? []} filter={filter ?? "all"} order={order ?? "asc"}
            totalPages={totalPages} />
    </div>
}