"use client";

import { appInfo } from "@/data/appInfo";
import AppName from "../common/AppName";



const AppInfo = () => {


    return <div className="md:w-[500px] w-full h-full flex flex-col p-10"
    >

        <AppName />

        <div className="w-full p-5 mt-10 flex flex-col gap-10">

            <h2 className="w-full text-text font-bold text-3xl text">About</h2>
            <p className="w-full text-secondary-text">
                {appInfo}
            </p>
        </div>
    </ div>
}

export default AppInfo;