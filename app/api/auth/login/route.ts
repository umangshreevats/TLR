import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/server";
import { sql } from "@/lib/db";

// POST: /api/auth/login
export async function POST (request: NextRequest) {

    try {

        const { email, password } = await request.json();

        if(!email || !password) {
            return NextResponse.json({
                success: false,
                message: "One or more fields are empty"
            }, {
                status: 400
            });
        }

        const { error } = await auth.signIn.email({
            email,
            password
        });

        if(error) {
            return NextResponse.json({
                success: false,
                message: "Error occured while login: " + error.message
            }, {
                status: 500
            })
        }

        const [userData] = await sql`
        SELECT * FROM public.users WHERE email=${email}`;


        if(!userData) {
            return NextResponse.json({
                message: "User data not found",
                success: false
            }, {
                status: 404
            });
        }


        return NextResponse.json({
            success: true,
            message: "User Logged in",
            user: userData
        }, {
            status: 200
        });
    } catch (error: unknown) {

        return NextResponse.json({
            success: false,
            message: "Internal Server Error"
        }, {
            status: 500
        });
    }
}