"use client";

import { Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils"; // optional utility for className merge

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className }) => {
  const [mounted, setMounted] = useState(false);
  const logoUrl = "/logo.png";

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Loader2
        className="animate-spin w-5 h-5 text-muted-foreground"
        aria-label="Loading logo..."
      />
    );
  }

  return (
    <Link
      href="/"
      className="flex items-center w-fit gap-2"
      aria-label="Go to homepage"
    >
      <Image
        src={logoUrl}
        alt="Qweek Logo"
        width={100}
        height={30}
        priority
        className={cn("h-auto w-[100px]", className)}
      />
    </Link>
  );
};

export default Logo;
