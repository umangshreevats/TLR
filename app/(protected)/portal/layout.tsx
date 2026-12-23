import AsideBar from "@/components/portal/AsideBar";
import PortalFeature from "@/features/portal/PortalFeature";

export default async function PortalLayout({
    children
}: {
    children: React.ReactNode
}) {
    return (
        <section className="w-full bg-background h-screen
        text-text flex overflow-hidden">

            {/* Desktop Sidebar */}
            <div className="hidden md:flex shrink-0">
                <AsideBar />
            </div>

            {/* Main Content */}
            <div className="flex-1 min-w-0 flex flex-col gap-5">

                {/* Mobile Navigation */}
                <div className="w-full md:hidden">
                    <PortalFeature />
                </div>

                {/* Page Content */}
                <main className="flex-1 min-h-0 min-w-0
                overflow-y-auto">
                    {children}
                </main>

            </div>
        </section>
    );
}