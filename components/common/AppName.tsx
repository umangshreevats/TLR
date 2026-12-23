"use client";

import { appName } from "@/data/appInfo";



const AppName = () => {


    return <h1 className="text-2xl md:text-5xl inline-block p-3 font-extrabold">
        {appName}
    </h1>
}

export default AppName;