'use client';
import Image from "next/image";
import { MapPin, Calendar, MessageCircle } from "lucide-react";

const Items = () => {


    return <div className="w-full bg-surface rounded-md p-5 flex flex-col flex-wrap gap-3">

        <div className="w-full flex gap-5">
            <p className="w-full text-text">
                <span className="font-bold text-secondary-accent">
                    {"Reported By: "}
                </span>
                Someone
            </p>
        </div>
        <Image src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
            alt="Watch"
            width={400}
            height={500}
            className="w-full h-48 object-cover rounded-md"
        />

        <h3 className="font-bold text-text text-2xl">
            Keys
        </h3>

        <p className="text-secondary-text">
            {`🔑 **Found a Set of Keys in the Cafeteria!**

            Hey everyone!

            I found a set of keys lying in the cafeteria today. If anyone has misplaced their keys recently, please check whether they belong to you.

            The keys are safe with me, and I'd be happy to return them to their rightful owner. If you think they might be yours, please contact me and share a few details to help verify ownership before collecting them.

            **Location found:** College Cafeteria
            **Status:** Found – Awaiting Owner

            Please spread the word so this reaches the person who lost them. It might seem like a small thing, but losing your keys can be quite inconvenient!

            Let's help each other out and make sure these keys find their way back home. 😊

            **If they're yours, don't hesitate to reach out!**`}
        </p>

        <p className="w-full text-text">
            <span className="font-bold text-secondary-accent">
                <MapPin className="inline" size={20} /> {" Location: "}
            </span>
            Cafeteria
        </p>

        <p className="w-full text-text">
            <span className="font-bold text-secondary-accent">
                <Calendar className="inline" size={20} /> {" Reported: "}
            </span>
            3 hours ago
        </p>

        <MessageCircle />
    </div>
}


export default Items;