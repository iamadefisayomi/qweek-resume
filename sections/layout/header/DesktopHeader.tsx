"use client"

import Logo from "@/components/Logo";
import {useState, useEffect} from "react";
import { useParams, usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import UserMenu from "./UserMenu";
import useAuth from "@/contexts/useAuth";
import { defaultNavConfig } from "./navConfig";
import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import SavingResumeIndicator from "@/components/SavingResumeIndicator";
import useResumeStore from "@/contexts/useResumeStore";

type ResumHeaderType = {
  type?: 'resume' | 'cover-letter'
}

export default function DesktopHeader ({type}: ResumHeaderType) {

  
  const [isScrolled, setIsScrolled] = useState(false);
  const {user, isLoading} = useAuth()
  const {loading: savingResume} = useResumeStore()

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
        className={cn("sticky left-0 top-0 w-full flex px-2 h-16 items-center justify-center shadow-xs z-50 transition-colors",
            isScrolled ? 'bg-white/70 dark:bg-background/70 backdrop-blur-md' : 'bg-background'
        )}
    >
      <div className="w-full max-w-7xl grid grid-cols-3 gap-2">
        <div>
            <Logo />
        </div>
        <div className="flex items-center gap-2">
          {
            isLoading ? null : !user ? <DesktopNavigation /> : null
          }
        </div>
        <div className="flex items-center justify-end gap-2">
          <UserMenu />
        </div>
      </div>
    </header>
  )
}


export function DesktopNavigation() {
  const pathname = usePathname();
  return (
    <NavigationMenu viewport={false}>
      <NavigationMenuList>
        {defaultNavConfig.map((item) => {
          const isActive = pathname === item.href;

          return (
            <NavigationMenuItem key={item.title}>
              {item?.menu ? (
                <>
                  <NavigationMenuTrigger
                    className={`text-xs capitalize text-gray-600 font-medium rounded-md p-2 bg-transparent hover:bg-muted ${
                      isActive ? "border-b-2 border-primary rounded-b-none" : ""
                    }`}
                  >
                    {item.title}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid gap-2 w-full">
                      {Object.entries(item.menu).map(([key, menuItem]) => {
                        const isSubActive = pathname === menuItem?.href;
                        return (
                          <li key={key}>
                            <NavigationMenuLink asChild>
                              <Link
                                href={menuItem?.href}
                                className={`whitespace-nowrap truncate overflow-hidden text-ellipsis text-xs capitalize font-medium rounded-md p-2 bg-transparent hover:bg-muted ${
                                  isSubActive
                                    ? "border-b-2 border-primary text-primary rounded-b-none"
                                    : "text-gray-600"
                                }`}
                              >
                                {menuItem.label}
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        );
                      })}
                    </ul>
                  </NavigationMenuContent>
                </>
              ) : (
                // 🔹 Simple link
                <NavigationMenuLink
                  asChild
                  className={navigationMenuTriggerStyle()}
                >
                  <Link
                    href={item.href || "#"}
                    className={`block text-xs capitalize text-gray-600 font-medium rounded-md p-2 bg-transparent hover:bg-muted ${
                      isActive
                        ? "border-b-2 border-primary rounded-b-none"
                        : ""
                    }`}
                  >
                    {item.title}
                  </Link>
                </NavigationMenuLink>
              )}
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}