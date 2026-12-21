import MyReports from "@/features/portal/MyReports";
import PortalFeature from "@/features/portal/PortalFeature";

export default function MyReportPage() {


    return <div className="flex-1 flex flex-col-reverse md:flex-row">
        <MyReports />
        <PortalFeature />
    </div>
}