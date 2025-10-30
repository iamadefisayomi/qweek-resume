"use client"

import Logo from "@/components/Logo";
import {useState, useEffect} from "react";
import { useParams, usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

type ResumHeaderType = {
  type?: 'resume' | 'cover-letter'
}

export default function MobileHeader ({type}: ResumHeaderType) {

  
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter()
  const pathname = usePathname()
  const params = useParams()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);


  return (
    <header 
        className={cn("sticky left-0 top-0 w-full flex px-2 items-center justify-between z-50 transition-colors", 
            isScrolled ? 'bg-white/70 dark:bg-background/70 backdrop-blur-md' : 'bg-background' 
        )}
    >
      <div>
        
      </div>
    </header>
  )
}