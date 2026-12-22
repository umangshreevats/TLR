import HomePage from "@/features/portal/HomePage";
import PortalFeature from "@/features/portal/PortalFeature";

export default async function PortalHomePage({
    searchParams
}: {
    searchParams: Promise<{
        filter?: "lost" | "found" | "all";
        order?: "asc" | "desc";
    }>
}) {
    const { filter, order } = await searchParams;

    return (
        <HomePage filter={filter} order={order} />
    );
}