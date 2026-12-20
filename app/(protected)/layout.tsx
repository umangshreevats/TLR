import { auth } from "@/lib/auth/server";
import { redirect } from "next/navigation";
import { sql } from "@/lib/db";
import { AuthProvider } from "./AuthProvider";


export const instant = false;
export default async function ProtectedLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { data: session, error } = await auth.getSession();

    if (error || !session?.user) {
        redirect("/login");
    }

    const [userData] = await sql`
    SELECT * FROM public.users WHERE email = ${session?.user.email}`;

    return <AuthProvider userData={userData}>{children}</AuthProvider>;
}