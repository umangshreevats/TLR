import { auth } from "@/lib/auth/server";
import { redirect } from "next/navigation";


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

    return <>{children}</>;
}