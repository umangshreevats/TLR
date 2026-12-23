"use client";

const LostAndFound = ({ items }: { items: any[] }) => {

    const total = items.length;
    const found = items.filter(item => item.report_type === "found").length;
    const lost = items.filter(item => item.report_type === "lost").length;

    const stats = [
        {
            label: "Total Items",
            value: total,
            description: "All reported items",
            color: "text-accent",
            icon: "📦"
        },
        {
            label: "Lost Items",
            value: lost,
            description: "Items reported lost",
            color: "text-error",
            icon: "🔍"
        },
        {
            label: "Found Items",
            value: found,
            description: "Items reported found",
            color: "text-success",
            icon: "✓"
        }
    ];

    return (
        <div className="w-full grid grid-cols-3 md:grid-cols-1 lg:grid-cols-3 gap-3">

            {stats.map((stat) => (
                <div
                    key={stat.label}
                    className="min-w-0 flex flex-col justify-between gap-3
                    rounded-lg border border-border bg-surface p-3 md:p-4
                    shadow-sm transition-colors hover:bg-sidebar"
                >
                    <div className="flex items-center justify-between gap-1">
                        <span className="text-secondary-text text-xs md:text-sm font-medium">
                            {stat.label}
                        </span>

                        <span className="text-sm md:text-lg">
                            {stat.icon}
                        </span>
                    </div>

                    <div className="flex flex-col gap-1">
                        <p className={`text-xl md:text-3xl font-bold ${stat.color}`}>
                            {stat.value}
                        </p>

                        <p className="hidden md:block text-xs text-secondary-text">
                            {stat.description}
                        </p>
                    </div>
                </div>
            ))}

        </div>
    );
};

export default LostAndFound;