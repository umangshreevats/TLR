import { auth } from "@/lib/auth/server";
import { redirect } from "next/navigation";

export default async function AuthGuard({
    children,
}: {
    children: React.ReactNode;
}) {
    const { data: session } = await auth.getSession();

    // if (session?.user) {
    //     redirect("/portal");
    // }

    return <>{children}</>;
}