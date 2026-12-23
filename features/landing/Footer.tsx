"use client";
import { appName } from "@/data/appInfo";
import Link from "next/link";



const footerOptions = [
    { id:"browse-platform", name: "Browse Platform", link: "#" },
    { id:"report-lost-items", name: "Report Lost Items", link: "#" },
    { id:"report-found-items", name: "Report Found Items", link: "#" },
    { id:"about-us", name: "About Us", link: "#" },
    { id:"guide-lines", name: "Guidelines", link: "#" },
    { id:"contact-us", name: "Contact Us", link: "#" },
]
const Footer = () => {


    return <footer className="w-full bg-transparent p-1 flex items-center gap-8 flex-wrap">
        {footerOptions.map((footerOpt) => (
            <Link href={footerOpt.link} key={footerOpt.id}
            className="font-semibold text-text text-sm hover:text-secondary-text active:text-secondary-text">
                {footerOpt.name}
            </Link>
        ))}

        <Link href={"#"} className="font-semibold text-text text-sm hover:text-secondary-text active:text-secondary-text">
                {appName}, Inc, © {new Date().getFullYear()} All rights reserved
            </Link>
    </footer>
}


export default Footer;