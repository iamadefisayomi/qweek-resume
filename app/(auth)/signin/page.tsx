"use client"

import { Button } from "@/components/ui/button";
import { ChevronLeft, Linkedin } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import { SocialAuth } from "@/sections/auth/SocialAuth";
import { LabelSeparator } from "@/components/ui/separator";
import SigninForm from "@/sections/auth/AuthSignin";




export default function Signin () {
    const router = useRouter()
    return (
        <div className="w-full min-h-screen bg-background mx-auto grid grid-cols-1 md:grid-cols-2 "
        style={{
            backgroundImage: `url('/signin-bg.svg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
            <div className="bg-background flex items-center justify-between flex-col p-5">
                <div className="w-full flex items-center justify-between pb-5">
                    <Logo />
                    <Button size='icon' variant='outline' className="bg-transparent" onClick={() => router.back()}>
                        <ChevronLeft />
                    </Button>
                </div>

                <div className="w-full border max-w-md relative rounded-lg p-5 py-10 flex flex-col gap-6">
                    <div className="w-full flex flex-col items-start gap-2 ">
                        <h1 className="text-slate-900 font-bold text-sm capitalize mb-2">
                            Sign-in / create account
                        </h1>

                        <p className="text-[11px] text-gray-600 font-medium">
                            Lets get you started with your resume freedom.
                        </p>
                    </div>

                    <SigninForm />
                    <div className="text-[11px] ">
                        <p className="text-[11px] text-gray-600 font-medium">Forgot your password ? <Link href='/password-reset' className=" underline text-black">Reset</Link> </p>
                    </div>
                    <LabelSeparator label='or' className='text-[11px] bg-background font-medium' />
                    <SocialAuth />
                </div>

                <div className="w-fit text-[11px] text-gray-500 font-medium capitalize flex items-center gap-5">
                    <Link href='#' className="underline">
                    Privacy Policy
                    </Link>
                    <Link href='#' className="underline">
                    Terms of Service
                    </Link>
                    <Link href='#' className="underline">
                    Cookies Settings
                    </Link>
                </div>
            </div>
        </div>
    )
}