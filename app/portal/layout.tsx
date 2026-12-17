export default async function PortalLayout({ children }: { children: React.ReactNode }) {


    return <section className="w-full bg-background text-text">
        {children}
    </section>
}