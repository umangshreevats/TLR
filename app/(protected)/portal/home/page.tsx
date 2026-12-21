import HomePage from "@/features/portal/HomePage";
import PortalFeature from "@/features/portal/PortalFeature";

export default function PortalHomePage() {


    return <div className="flex-1 flex flex-col-reverse md:flex-row">
        <HomePage />
        <PortalFeature />
    </div>
}