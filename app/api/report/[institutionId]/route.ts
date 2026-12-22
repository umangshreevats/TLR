import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { requireAuth } from "@/lib/auth/require-auth";
import { getSignedImageUrl } from "@/lib/getSignedImageUrl";

// GET: /api/report/:institutionId
export async function GET(request: NextRequest,
    { params }: { params: Promise<{ institutionId?: string }> }) {
    try {

        const user = await requireAuth();

        if (!user) {

            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            );
        }

        const { institutionId } = await params;
        if (!institutionId) {

            return NextResponse.json(
                { success: false, message: "Instution Id is required" },
                { status: 400 }
            );
        }

        if (institutionId !== user.institution_id) {

            return NextResponse.json(
                { success: false, message: "Forbidden" },
                { status: 403 }
            )
        }

        const searchParams = request.nextUrl.searchParams;

        const limit = Number(searchParams.get("limit")) || 10;
        const skip = Number(searchParams.get("skip")) || 0;
        const order = (searchParams.get("order") || "asc") as ("asc" | "desc");
        const filter = (searchParams.get("filter") || "all") as ("lost" | "found" | "all");
        const searchQuery = searchParams.get("search-query") || "";

        console.log("Filter received:", filter);

        const orderBy = order === "asc" ? sql`ASC` : sql`DESC`;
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
        WHERE ri.institution_id = ${institutionId}::uuid
        AND (
            ${filter} = 'all'
            OR ri.report_type::text = ${filter}
        )
        AND (
            ri.item_name ILIKE ${`%${searchQuery}%`}
            OR ri.category::text ILIKE ${`%${searchQuery}%`}
        )
        ORDER BY ri.created_at ${orderBy}
        LIMIT ${limit}
        OFFSET ${skip}
    `,

            sql`
        SELECT COUNT(*) AS count
        FROM public.reported_items
        WHERE institution_id = ${institutionId}::uuid
        AND (
            ${filter} = 'all'
            OR report_type::text = ${filter}
        )
        AND (
            item_name ILIKE ${`%${searchQuery}%`}
            OR category::text ILIKE ${`%${searchQuery}%`}
        )
    `
        ]);

        const reportedItems = await Promise.all(
            items.map(async (item) => ({
                ...item,
                item_image: item.item_image
                    ? await getSignedImageUrl(item.item_image)
                    : null,
            }))
        );


        console.log(reportedItems);

        return NextResponse.json(
            {
                sucess: true, message: "Reported Items fetched successfully",
                items: reportedItems, nextSkip: limit + skip, limitReached: items.length + skip >= Number(count[0].count)
            }, {
            status: 200
        }
        );
    } catch (error: unknown) {

        console.error(error);
        return NextResponse.json(
            { success: false, message: "Internal Server Error" },
            { status: 500 }
        );
    }
}