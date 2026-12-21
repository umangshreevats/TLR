import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { requireAuth } from "@/lib/auth/require-auth";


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

        if(institutionId !== user.institution_id) {

            return NextResponse.json(
                { success: false, message: "Forbidden" },
                { status: 403 }
            )
        }

        const searchParams = request.nextUrl.searchParams;

        const limit = Number(searchParams.get("limit")) || 10;
        const skip = Number(searchParams.get("skip")) || 0;
        const order = (searchParams.get("order") || "asc") as ("asc" | "desc");


        const [items, count] = await Promise.all([
            sql`SELECT * FROM public.reported_items
        WHERE institution_id = ${institutionId}
        ORDER BY ${order === "asc" ? sql`ASC` : sql`DESC`}
        LIMIT ${limit} OFFSET ${skip}`,

            sql`SELECT COUNT(*) AS count
        FROM public.reported_items
        WHERE institution_id = ${institutionId}`
        ]);

        return NextResponse.json(
            {
                sucess: true, message: "Reported Items fetched successfully",
                items, nextSkip: limit + skip, limitReached: limit + skip >= Number(count)
            }, {
                status: 200
            }
        );
    } catch (error: unknown) {

        return NextResponse.json(
            { success: false, message: "Internal Server Error" },
            { status: 500 }
        );
    }
}