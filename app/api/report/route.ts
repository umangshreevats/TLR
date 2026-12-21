import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { requireAuth } from "@/lib/auth/require-auth";
import { uploadImage } from "@/lib/upload-image";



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
        const item_description = body.get("item_descrption") as string;
        const location = body.get("location") as string;
        const date = body.get("date") as string;
        const image = body.get("item_image");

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
        (report_type, item_name, item_description, location, date, item_image, user_id, institution_id)
        VALUES (${report_type}, ${item_name}, ${item_description}, ${location}, ${date}, ${item_image}, ${user.id}, ${user.institution_id})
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