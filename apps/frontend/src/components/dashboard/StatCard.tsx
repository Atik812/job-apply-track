
import type { LucideIcon } from "lucide-react";


interface StatCardProps {

    title: string;

    value: number;

    icon: LucideIcon;

    color?: string;

    description?: string;

}


export default function StatCard({

    title,

    value,

    icon: Icon,

    color = "text-kite-blue",

    description

}: StatCardProps) {

    return (

        <div className="jt-stat bg-white
                        border border-kite-border
                        rounded-md p-5">

            <div className="flex items-center
                            justify-between gap-3">

                <p className="text-sm
                              text-kite-secondary">

                    {title}

                </p>

                <Icon
                    size={22}
                    className={color}
                />

            </div>


            <h2 key={value} className={`text-3xl
                            font-medium mt-4
                            ${color}`}>

                {value}

            </h2>


            {description && (

                <p className="text-xs
                              text-kite-muted mt-2">

                    {description}

                </p>

            )}

        </div>

    );

}
