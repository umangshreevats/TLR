import AsideBar from "@/components/portal/AsideBar";

export default async function PortalLayout({ children }: { children: React.ReactNode }) {


    return <section className="w-full bg-background h-screen 
    overflow-hidden text-text flex">
        <AsideBar />
        {children}
    </section>
}