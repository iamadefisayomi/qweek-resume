"use client"

import { ReactNode, useMemo, useState } from "react";
import { _howItWorks } from "./_howItWorks";
import { generateRandomRadius } from "@/utils/generateRandomBorder";
import { cn } from "@/lib/utils";



export default function HowItWorks () {
    return (
        <div className="w-full flex items-center justify-center px-2 py-20" id="howItWorks">
            <div className="w-full max-w-7xl flex flex-col items-start gap-8">

                <div className="w-full cursor-default flex-col flex items-center justify-center gap-2">
                    <h1 className="scroll-m-20 text-start  text-5xl capitalize font-extrabold tracking-tight text-balance text-teal-950">
                        How It Works
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Building your perfect resume is simple. Follow these three easy steps and land your dream job.
                    </p>
                </div>

                <div className="w-full grid grid-cols-1 gap-6 md:gap-0 md:grid-cols-3">
                    {
                        _howItWorks.map((service, index) => (
                            <div key={index} className="flex items-center">
                                <ServiceItem  {...service} />
                                {index !== (_howItWorks.length-1) && <span className="w-16 h-[2px] bg-primary md:flex hidden"/>}
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export const ServiceItem = ({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: ReactNode;
}) => {
  const [hovered, setHovered] = useState(false);

  // Generate a blob radius only once per component
  const borderRadius = useMemo(() => generateRandomRadius(), []);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "cursor-pointer relative overflow-hidden text-white hover:text-teal-900 rounded-xl border group duration-500 hover:shadow-md"
      )}
    >
      {/* Background blob that converges to icon */}
      <div
        className={cn(
          "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
          "bg-teal-950 duration-500 ease-in-out",
          hovered ? "w-0 h-0 top-20" : "w-full h-full"
        )}
        style={{ borderRadius: hovered ? borderRadius : "inherit" }}
      />

      {/* Content */}
      <div className="w-full flex flex-col items-center gap-4 p-10 relative z-10">
        <span
          className="bg-primary group-hover:bg-teal-950 rounded-full p-4 aspect-square duration-200 flex items-center justify-center"
          style={{ borderRadius: hovered ? borderRadius : "50%" }}
        >
          {icon}
        </span>
        <h2 className="text-sm font-semibold text-center">{title}</h2>
        <p className="text-xs font-semibold text-center">{description}</p>
      </div>
    </div>
  );
}