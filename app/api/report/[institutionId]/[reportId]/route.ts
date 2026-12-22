import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth/require-auth";
import { sql } from "@/lib/db";
import { deleteImage } from "@/lib/delete-image";



// DELETE: /api/report/:institutionId/:reportId
export async function DELETE(request: NextRequest, { params }: { params: Promise<{
    institutionId?: string,
    reportId?: string
}> }) {
    try {

        const user = await requireAuth();

        if(!user) {

            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            );
        }

        const { institutionId, reportId } = await params;

        if(!institutionId) {

            return NextResponse.json(
                { success: false, message: "Institution Id is required" },
                { status: 400 }
            );
        }

        if(institutionId !== user.institution_id) {

            return NextResponse.json(
                { message: "Forbidden", success: false },
                { status: 403 }
            );
        }

        if(!reportId) {

            return NextResponse.json(
                { success: false, message: "Report Id is required" },
                { status: 400 }
            );
        }


        const [report] = await sql`
        SELECT (id, item_image) FROM public.reported_items
        WHERE id=${reportId} AND institution_id = ${institutionId} AND user_id = ${user.id}`


        if(report.item_image) {

            const deleted = await deleteImage(report.item_image);

            if(!deleted) {

                return NextResponse.json(
                    { message: "Internal Server Error", success: false },
                    { status: 500 }
                );
            } 
        }


        if(!report) {

            return NextResponse.json(
                { message: "Report not found!", success: false },
                { status: 404 }
            );
        }


        await sql`DELETE FROM public.reported_items
        WHERE id = ${reportId} AND institution_id = ${institutionId}`;


        return NextResponse.json(
            { success: true, message: "Report marked resolved" },
            { status: 200 }
        );
    } catch (error: unknown) {


        console.error(error);

        return NextResponse.json(
            { message: "Internal Server Error", success: false },
            { status: 500 }
        );
    }
}