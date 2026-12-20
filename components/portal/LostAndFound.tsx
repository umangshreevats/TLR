"use client";




const LostAndFound = () => {


    return <div className="w-full bg-surface p-5 gap-5 rounded-md grid grid-cols-3">
        <div className="w-full aspect-square bg-accent text-center rounded-md text-surface"> 
        {"28\ntotal found"}
        </div>

        <div className="w-full aspect-square bg-accent text-center rounded-md text-surface">
            {"16\nlost items"}
        </div>

        <div className="w-full aspect-square bg-accent text-center rounded-md text-surface">
            {"12\nfound items"}
        </div>
    </div>
}


export default LostAndFound;