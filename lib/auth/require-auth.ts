import { auth } from "@/lib/auth/server";
import { sql } from "../db";


export async function requireAuth() {
    const { data: session, error } = await auth.getSession();

    if (error || !session?.user) {
        return null;
    }

    const [userInfo] = await sql`
    SELECT * FROM public.users
    WHERE email = ${session.user.email}`

    return userInfo;
}