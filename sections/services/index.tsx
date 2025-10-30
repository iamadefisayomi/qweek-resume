"use client"

import { ReactNode, useMemo, useState } from "react";
import { _ourServices } from "./_ourServices";
import { generateRandomRadius } from "@/utils/generateRandomBorder";



export default function Services () {
    return (
        <div className="w-full flex items-center justify-center px-4 py-10 min-h-[70vh]" id="services">
            <div className="w-full max-w-7xl flex md:flex-row flex-col items-start gap-4">
                <div className="w-full cursor-default max-w-md flex items-start flex-col justify-center gap-2">
                    <h1 className="scroll-m-20 text-start  text-5xl capitalize font-extrabold tracking-tight text-balance text-teal-950">
                        everything you need for <span className="text-primary">career success</span> 
                    </h1>
                    <p className="text-sm font-medium text-gray-400">
                        From resume creation to job applications, Qweek Resume® provides comprehensive tools for both job seekers and employers.
                    </p>
                </div>

                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
                    {
                        _ourServices.map((service, index) => (
                            <ServiceItem key={index} {...service} />
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

const ServiceItem = ({title, description, icon}: {title: string, description: string, icon: ReactNode}) => {
    const [hovered, setHovered] = useState(false)
    const BorderRadius = useMemo(() => generateRandomRadius(), [])
    return (
        <div 
            onMouseEnter={() => setHovered(true)} 
            onMouseLeave={() => setHovered(false)}
            className="cursor-pointer relative overflow-hidden bg-white rounded-xl border group duration-300 hover:shadow-md"
        >
            <div 
                className="bg-teal-950 w-24 h-12 absolute top-4 left-3 group-hover:left-0 group-hover:top-0 group-hover:w-[150%] group-hover:h-[150%] duration-500"
                style={{borderRadius: !hovered ? BorderRadius : ''}}
            />
            <div className="w-full flex flex-col gap-4 px-6 py-8">
                <span className="z-10">{icon}</span>
                <h2 className="text-sm font-semibold  group-hover:text-white group-hover:z-10">{title}</h2>
                <p className="text-xs font-semibold text-muted-foreground group-hover:text-white group-hover:z-10">{description}</p>
            </div>
        </div>
    )
}