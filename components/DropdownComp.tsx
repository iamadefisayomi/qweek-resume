"use client"

import { ReactNode, useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "./ui/button";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";



export default function DropDownComp({title, component, className, disableClose=false}: {title: any, component: ReactNode, className?: string, disableClose?: boolean}) {
    const [open , setOpen] = useState(false)
    return (
      <Popover open={open} onOpenChange={setOpen} >
        <PopoverTrigger asChild className={cn("w-full", className)}>
          <Button variant="ghost" className={cn("w-full border bg-slate-50 rounded-md flex h-10 items-center justify-between text-muted-foreground capitalize", open && "border-ring ring-ring/50 ring-[3px]", className)}>
            {title}
            <ChevronDown className={cn("w-4 duration-150", open ? 'rotate-180' : 'rotate-0')}/>
          </Button>
        </PopoverTrigger>
        <PopoverContent onClick={() => disableClose ? null : setOpen(false)} className="w-full max-h-96 overflow-y-auto rounded-[4px]">{component}</PopoverContent>
      </Popover>
    )
  }