'use client';
import Image from "next/image";
import { MapPin, Calendar, MessageSquareText, Tags } from "lucide-react";

const Items = ({ item }: { item: any }) => {


    return <div className="w-full shadow-[0_0_0_1px_rgba(100,100,100,0.18)] bg-surface rounded-md p-5 flex flex-col flex-wrap gap-3">

        <div className="relative w-full flex gap-5">
            <p className="w-full text-text py-2">
                <span className="font-bold text-secondary-accent">
                    {"Reported By: "}
                </span>
                Someone
            </p>


            <span className={`absolute text-surface font-bold right-0 p-2 border 
                ${item.report_type === "lost" ? "bg-error border-error" : "bg-success border-success"} rounded-sm`}>
                {item.report_type === "lost" ? "Lost" : "Found"}
            </span>
        </div>
        {item.item_image && <Image
            src={item.item_image}
            alt="Watch"
            width={400}
            height={300}
            className="w-full h-auto object-contain rounded-md"
        />}

        <h3 className="font-bold text-text text-2xl">
            {item.item_name}
        </h3>

        <p className="text-secondary-text">
            {item.item_description}
        </p>

        <p className="w-full text-text">
            <span className="font-bold text-secondary-accent">
                <MapPin className="inline" size={20} /> {" Location: "}
            </span>
            {item.location}
        </p>

        <p className="w-full text-text">
            <span className="font-bold text-secondary-accent">
                <Calendar className="inline" size={20} /> {" Reported: "}
            </span>
            {new Date(item.date).toLocaleString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hour12: true
            })}
        </p>


        <p className="w-full text-text">
            <span className="font-bold text-secondary-accent">
                <Tags className="inline" size={20} /> {"Category: "}
            </span>
            {item.category}
        </p>

        <button type="button" className="cursor-pointer w-full flex flex-row-reverse hover:text-accent text-secondary-text">
            <MessageSquareText size={20} />
        </button>
    </div>
}


export default Items;