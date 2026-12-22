import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { requireAuth } from "@/lib/auth/require-auth";
import { uploadImage } from "@/lib/upload-image";
import { getSignedImageUrl } from "@/lib/getSignedImageUrl";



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


// GET: /api/report
export async function GET(request: NextRequest) {

    try {

        const user = await requireAuth();


        if (!user) {

            return NextResponse.json(
                { message: "Unauthorized", success: false },
                { status: 401 }
            );

        }

        const searchParams = request.nextUrl.searchParams;

        const limit = Number(searchParams.get("limit")) || 10;
        const skip = Number(searchParams.get("skip")) || 0;
        const order = (searchParams.get("order") || "asc") as ("asc" | "desc");


        const orderBy = order === "asc" ? sql`ASC` : sql`DESC`;
        const [items, count] = await Promise.all([
            sql`
                SELECT ri.*,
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
                WHERE ri.user_id = ${user.id}
                ORDER BY created_at ${orderBy}
                LIMIT ${limit}
                OFFSET ${skip}
            `,

            sql`
                SELECT COUNT(*) AS count
                FROM public.reported_items
                WHERE user_id = ${user.id}
            `
        ]);

        console.log(items);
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

// POST: /api/report
export async function POST(request: NextRequest) {

    try {

        const user = await requireAuth();

        if (!user) {

            return NextResponse.json(
                { message: "Unauthorized", success: false },
                { status: 401 }
            );

        }


        const body = await request.formData();

        const report_type = body.get("report_type") as ("lost" | "found");
        const item_name = body.get("item_name") as string;
        const item_description = body.get("item_description") as string;
        const location = body.get("location") as string;
        const date = body.get("date") as string;
        const image = body.get("item_image");
        const category = body.get("category") as Category;
        const next_step = body.get("next_step") as string;

        let item_image: string | null = null;

        if (!report_type || (report_type !== "lost" && report_type !== "found")) {
            return NextResponse.json(
                { message: "Report type is not mentioned" },
                { status: 400 }
            )
        }

        if (!item_name || item_name.length === 0) {

            return NextResponse.json(
                { message: "Item name is required" },
                { status: 400 }
            );
        }

        if (!location || location.length === 0) {

            return NextResponse.json(
                { message: "Location is required" },
                { status: 400 }
            );
        }

        if (!date || date.length === 0) {

            return NextResponse.json(
                { message: "Date is required" },
                { status: 400 }
            );
        }

        if (image instanceof File && image.size > 0) {
            item_image = await uploadImage(image);
        }


        const [item] = await sql`
        INSERT INTO 
        public.reported_items 
        (report_type, item_name, item_description, location, date, item_image, user_id, institution_id, category, next_steps)
        VALUES (${report_type}, ${item_name}, ${item_description}, ${location}, ${date}, ${item_image}, ${user.id}, ${user.institution_id}, ${category}, ${next_step})
        RETURNING *`;


        return NextResponse.json(
            { message: "Item Report created successfully!", success: true, item: item },
            { status: 201 }
        );

    } catch (error: unknown) {

        console.error(error);

        return NextResponse.json(
            { message: "Internal Server Error", success: false },
            { status: 500 }
        );
    }
}