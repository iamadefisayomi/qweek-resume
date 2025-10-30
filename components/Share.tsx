"use client"

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Share2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import useAuth from "@/contexts/useAuth"
import { _socialMediaPlatforms } from "@/_dummyData/sample"

const baseUrl = process.env.NODE_ENV === 'development' ? 'http://localhost:3000/resume/' : 'https://www.qweek-resume.com.ng/resume/';

export default function Share () {

    const {user} = useAuth()
    const {data} = {} as any
    const username = data?.username
    const [shareUrl, setShareUrl] = useState("")
    // 
    useEffect(() => {
        setShareUrl(baseUrl+user?.displayName)
    }, [data, user])

    const handleShareClick = (platformUrl: string) => {
        if (platformUrl) {
          window.open(`${platformUrl}${encodeURIComponent(shareUrl)}`, "_blank", "noopener,noreferrer");
        } 
      };
      
    
    return (
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" size='icon' className={cn("rounded-full")}>
            <Share2 className="w-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full max-h-96 overflow-y-auto rounded-[4px] flex flex-col gap-2 p-2">
            {
                _socialMediaPlatforms.map((item, index) => (
                    item.platformUrl && 
                    <Button 
                        className={cn("h-7 text-muted-foregrounditems-center capitalize font-medium cursor-pointer")}
                        key={index}
                        onClick={() => handleShareClick(item.platformUrl)}
                        variant='link'
                    >
                        {item.label}
                    </Button>
                ))
            }
        </PopoverContent>
      </Popover>
    )
  }
  
