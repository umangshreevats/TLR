import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/server";
import { sql } from "@/lib/db";

// POST: /api/auth/register
export async function POST(request: NextRequest) {

    try {

        const { name, email, password, id } = await request.json();

        if (!name || !email || !password || !id) {
            return NextResponse.json({
                success: false,
                message: "One or more fields are empty"
            }, {
                status: 400
            });
        }

        const [institution] = await sql`
        SELECT id FROM public.institutions
        WHERE register_id=${id}`;

        if (!institution) {
            return NextResponse.json({
                success: false,
                message: "Institution not found"
            }, {
                status: 404
            });
        }

        const { error } = await auth.signUp.email({
            name,
            email,
            password
        });

        if (error) {
            console.error(error);
            return NextResponse.json({
                success: false,
                message: "Error occured while registering: " + error.message
            }, {
                status: 500
            })
        }


        const [userRegister] = await sql`
        INSERT INTO public.users (name, email, institution_id) VALUES(${name}, ${email}, ${institution.id}) RETURNING *`;


        return NextResponse.json({
            success: true,
            message: "User Registered",
            user: userRegister
        }, {
            status: 201
        });
    } catch (error: unknown) {

        console.error(error);


        return NextResponse.json({
            success: false,
            message: "Internal Server Error"
        }, {
            status: 500
        });
    }
}