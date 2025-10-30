import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Metadata } from 'next';
import { ChevronLeft } from 'lucide-react';
import Image from 'next/image';
import Logo from '@/components/Logo';
import { Dot } from "lucide-react"
import Routes from '@/Routes';

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page cannot be found",
};

export default function NotFound () {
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
                  src="/not-found.svg"
                  className="w-48 sm:w-80 h-auto"
                  draggable={false}
                  alt="Page not found"
                  loading="lazy"
                  width={400}
                  height={400}
                />

                <div className="mt-6 flex flex-col items-center gap-6">
                  <p className="text-xs max-w-md text-center text-muted-foreground">
                    The page you are looking for does not exist or has been moved.
                  </p>
                  <Link href="/">
                    <Button className=" px-4 flex items-center gap-2"> <ChevronLeft className="w-3" /> Go Back </Button>
                  </Link>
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