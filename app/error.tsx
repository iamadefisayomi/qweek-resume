"use client"

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Dot, RefreshCcw } from 'lucide-react';
import Image from 'next/image';
import Logo from '@/components/Logo';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import Routes from '@/Routes';

export default function Error500 () {

  const [reload, setReload] = useState(false)
  const handleReload = () => {
    setReload(true)
    window.location.reload()
  };

  return (
    <div className="w-full h-screen flex flex-col items-center justify-between">

            <div className="w-full flex items-end gap-2 max-w-7xl py-4 justify-between px-4">
                <Logo/>

                <div className="flex items-center gap-2">
                    <Link href={Routes.home} className="text-xs hover:text-muted-foreground  font-medium capitalize">
                        Home
                    </Link>
                    <Dot className="text-primary" />
                    <Link href={Routes.contact} className="text-xs hover:text-muted-foreground  font-medium capitalize">
                        contact
                    </Link>
                    <Dot className="text-primary" />
                     <Link href={Routes.aboutUs} className="text-xs hover:text-muted-foreground  font-medium capitalize">
                        About
                    </Link>
                    <Dot className="text-primary" />
                     <Link href={Routes.services} className="text-xs hover:text-muted-foreground  font-medium capitalize">
                        support
                    </Link>
                </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-6 text-center px-4">
                <Image
                  src="/server-down.svg"
                  className="w-48 sm:w-80 h-auto"
                  draggable={false}
                  alt="Server Error"
                  loading="lazy"
                  width={200}
                  height={200}
                />
                <div className="mt-6 flex flex-col items-center gap-6">
                  <h1 className="text-xs max-w-md text-center font-medium text-muted-foreground">
                    Service is currently Unavailable!
                  </h1>
                  <Button onClick={handleReload} className="px-4 w-full max-w-[250px] flex items-center gap-2">
                    <RefreshCcw className={cn("w-4", reload && 'animate-spin duration-1000')} />
                    {reload ? "Reoading" : "Reload"} Page
                  </Button>
                </div>
            </div>


            <footer className="w-full max-w-7xl flex items-center justify-between gap-2 py-4">
                <Link href='#' className="text-xs text-slate-900 font-medium capitalize">
                    privacy policy
                </Link>

                <div className="flex items-center gap-2">
                    <Link href={Routes.contact} className="text-xs  hover:text-muted-foreground font-medium capitalize">
                        facebook
                    </Link>
                    <Dot className="text-primary" />
                     <Link href={Routes.aboutUs} className="text-xs  hover:text-muted-foreground font-medium capitalize">
                        instagram
                    </Link>
                    <Dot className="text-primary" />
                     <Link href={Routes.services} className="text-xs  hover:text-muted-foreground font-medium capitalize">
                        linkedin
                    </Link>
                </div>
            </footer>
        </div>
  );
};
