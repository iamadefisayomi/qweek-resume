"use client";

import { memo, useEffect } from "react";
import { BriefcaseBusiness, CaseSensitive, FileUser, LoaderCircle, LogOut, Settings, Settings2, User, UserCog } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import Routes from "@/Routes";
import Link from "next/link";
import { useRouter } from "next/navigation";
import useResponsive from "@/hooks/useResponsive";
import useAuthStore from "@/contexts/useAuth";
import useAlert from "@/hooks/useAlert";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils";



function NoUser () {
  return (
    <div className="flex items-center gap-3">

      <Link href={Routes.signin}>
        <Button size='sm' variant='link' className="border-r rounded-r-none">Login</Button>
      </Link>

      <Link href={Routes.signup} >
        <Button size='sm'>Get Started</Button>
      </Link>

    </div>
  )
}

// Main UserMenu component
const UserMenu = memo(() => {
  const { setAlert } = useAlert();
  const router = useRouter();
  const isDesktop = useResponsive() === "desktop";
  const { user, isLoading, logout } = useAuthStore();

  const handleLogout = async () => {
    const res = await logout();
    if (res.success && res.redirectUrl) {
      router.replace(res.redirectUrl);
    }
  };


  if (isLoading) return <LoaderCircle className="w-4 h-4 animate-spin" />;
  if (!user) return <NoUser />;

  const avatarFallback = user.displayName?.slice(0, 2) || user.email?.slice(0, 2) || "G";

  return isDesktop ? (
    
    <Popover>
      <PopoverTrigger asChild>
        <Avatar className="w-10 h-10 border-2 border-muted p-[2px] cursor-pointer">
          <AvatarImage
            src={user.photoURL || ""}
            className="w-full h-full object-cover rounded-full"
            alt="User Avatar"
          />
          <AvatarFallback className="uppercase text-sm">{avatarFallback}</AvatarFallback>
        </Avatar>
      </PopoverTrigger>

      <PopoverContent className="w-[200px] flex flex-col p-0 overflow-hidden rounded-xl" sideOffset={15}>
        {
          _dropDownMenu.map((menu, index) => (
              <div 
                key={index} 
                onClick={() => router.push(menu.href)}
                className={cn("w-full text-xs font-medium text-muted-foreground capitalize border-l-2 border-l-transparent hover:border-l-primary flex items-center gap-2 cursor-pointer px-2 py-2 hover:bg-muted", index !== _dropDownMenu.length-1 && "border-b")}
              >
            {menu.icon} {menu.title}
          </div>
          ))
        }

        <div 
              onClick={handleLogout}
              className={cn("w-full text-xs font-medium text-muted-foreground capitalize border-l-2 border-l-transparent hover:border-l-primary flex items-center gap-2 cursor-pointer px-2 py-2 hover:bg-muted")}
            >
          <LogOut className="w-5 text-primary" /> Logout
        </div>
      </PopoverContent>
    </Popover>
    
  ) : (
    
    <div className="grid grid-cols-2 gap-4 w-full">
      <Button
        onClick={() => router.push('/')}
        variant="outline"
        className="text-[11px] flex items-center gap-2"
      >
        <Settings className="w-4" />
        Manage Account
      </Button>
      <Button onClick={handleLogout} variant="outline" className="text-[11px] flex items-center gap-2">
        <LogOut className="w-4" />
        Sign-Out
      </Button>
    </div>
    
  );
});

UserMenu.displayName = "UserMenu";

export default UserMenu;

const _dropDownMenu = [
  {title: 'profile', icon: <User className="w-5 text-primary" />, href: Routes.dashboard.profile},
  {title: 'resume', icon: <FileUser className="w-5 text-primary" />, href: Routes.resume.home},
  {title: 'cover letter', icon: <CaseSensitive className="w-5 text-primary" />, href: Routes.dashboard.profile},
  {title: 'jobs', icon: <BriefcaseBusiness className="w-5 text-primary" />, href: Routes.dashboard.profile},
  {title: 'settings', icon: <Settings2 className="w-5 text-primary" />, href: Routes.dashboard.profile},
]