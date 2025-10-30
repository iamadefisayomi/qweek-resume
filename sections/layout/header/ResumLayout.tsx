"use client"

import Logo from "@/components/Logo";
import { cn } from "@/lib/utils"
import { ReactNode, useEffect, useState } from "react"
import UserMenu from "./UserMenu";
import ComponentSections from "@/sections/resume/components/ComponentSections";
import useResumeStore from "@/contexts/useResumeStore";
import SavingResumeIndicator from "@/components/SavingResumeIndicator";
import PageSettings from "@/components/PageSettings";
import Share from "@/components/Share";
import { DownloadComponent } from "@/components/DownloadComponent";
import ResumeAiAssist from "@/sections/resume/components/ai/ResumeAiAssist";
import usePageSettings from "@/contexts/usePageSettings";
import { Button } from "@/components/ui/button";
import { ChevronsDown, Fullscreen, X } from "lucide-react";
import { ShowToolTip } from "@/components/showTooTip";
import useAuth from "@/contexts/useAuth";
import { useRouter } from "next/navigation";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";



export default function ResumeLayout ({children}: {children: ReactNode}) {

    const [isScrolled, setIsScrolled] = useState(false);
    const {loading: savingResume} = useResumeStore()
    const {togglePreview, preview} = usePageSettings()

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
        <main className="relative w-full group/previewing">
            <header
                className={cn("sticky left-0 top-0 w-full flex px-2 h-16 items-center justify-center shadow-xs z-50 transition-colors",
                    isScrolled ? 'bg-white/70 dark:bg-background/70 backdrop-blur-md' : 'bg-background',
                    preview && "hidden"
                )}
            >
                <div className="w-full max-w-7xl flex items-center justify-between gap-2">
                    <Logo />

                    <div className="flex items-center justify-center gap-2">
                        { 
                        savingResume ?  <SavingResumeIndicator /> : 
                        <Button size='icon' onClick={togglePreview} variant='outline'>
                            <Fullscreen />
                        </Button>
                        }
                        
                    </div>

                    <div className="flex items-center justify-end gap-4">
                        <ShowToolTip title="Resume components"><ComponentSections /></ShowToolTip>
                        <ShowToolTip title="page settings"><PageSettings /></ShowToolTip>
                        <ShowToolTip title="ai assistant"><ResumeAiAssist /></ShowToolTip>
                        <ShowToolTip title="share"><Share /></ShowToolTip>
                        <DownloadComponent />
                        <UserMenu />
                    </div>
                </div>
            </header>
            <div className="fixed  invisible top-10 left-10 group-hover/previewing:visible  ">
                <PreviewMenu />
            </div>
            {children}
        </main>
    )
}

const PreviewMenu: React.FC = () => {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const router = useRouter();
  const { preview, setPreview } = usePageSettings();
  const { resumeData } = useResumeStore();

  if (!preview) return null;

  // ✅ Case 1: Owner of resume → show close button
  if (user && user.uid === resumeData?.userId) {
    return (
      <Button
        size="icon"
        variant="outline"
        onClick={() => setPreview(false)}
        aria-label="Exit preview"
      >
        <X />
      </Button>
    );
  }

  // ✅ Case 2: Not owner / Guest → show popover
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          size="icon"
          variant="outline"
          aria-label="Preview menu"
          className={cn(
            "cursor-pointer hover:animate-pulse",
            open ? "animate-none" : "animate-bounce"
          )}
        >
          <ChevronsDown
            className={cn("w-4 transition-transform duration-300", open && "rotate-180")}
          />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="shadow-none border-none flex gap-3 flex-col items-center w-fit">
        <DownloadComponent />
        <Button
            size="sm"
            className="w-full"
            onClick={() => router.push("/signin")}
            >
            Sign In
        </Button>
      </PopoverContent>
    </Popover>
  );
};
