'use client';
import Image from "next/image";
import { MapPin, Calendar, MessageSquareText, Tags, CheckCheck } from "lucide-react";
import { useAuth } from "@/app/(protected)/AuthProvider";
import { useState } from "react";
import { toast } from "sonner";



const Items = ({ item }: { item: any }) => {


    const { user } = useAuth();
    const [resolved, setResolved] = useState(false);

    const resolveItem = async () => {

        try {

            setResolved(true);

            const response = await fetch(`/api/report/${item.institution_id}/${item.id}`, {
                method: "DELETE"
            });

            const result = await response.json();
            if(!response.ok) {
                console.error(result);
                return;
            }

            toast.success("Report resolved successfully!");
        } catch (error: unknown) {

            if(error instanceof Error) {
                console.error(error);
            }
        }
    }

    return <div className={`${resolved && "hidden"} w-full shadow-[0_0_0_1px_rgba(100,100,100,0.18)] 
        bg-surface rounded-md p-5 flex flex-col flex-wrap gap-3`}>

        <div className="relative w-full flex gap-5">
            <p className="w-full text-text py-2">
                <span className="font-bold text-secondary-accent">
                    {"Reported By: "}
                </span>
                {item.user.name}  |  {item.user.email}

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


        <p className="text-secondary-text">
            {item.next_steps}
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


        <div className="w-full flex flex-row-reverse gap-5">
            <button type="button" className="cursor-pointer hover:text-accent text-secondary-text">
                <MessageSquareText size={20} />
            </button>


            {user.id === item.user.id && <button type="button" 
            onClick={resolveItem}
            className="cursor-pointer hover:text-accent text-secondary-text">
                <CheckCheck size={20} />
            </button>}
        </div>
    </div>
}


export default Items;