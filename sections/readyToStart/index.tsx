import { Button } from "@/components/ui/button";
import { ArrowRight, Ban, CheckCheck, CreditCard } from "lucide-react";



export default function ReadyToStart () {
    return (
        <div className="w-full flex items-center justify-center flex-col py-20 h-[70vh] bg-teal-950">
            <div className="w-full max-w-5xl p-10 bg-white flex flex-col gap-8 items-center justify-between rounded-4xl">
                <div className="w-full flex items-center justify-center gap-3 flex-col">
                    <h1 className="scroll-m-20 text-center text-teal-950 text-4xl capitalize font-black tracking-tight text-balance">
                    ready to land your dream job ?
                    </h1>
                    <p className="text-muted-foreground font-medium max-w-[500px] text-center">Join over 50,000 professionals who have successfully built their careers with our resume builder.</p>
                </div>

                <div className="w-full flex items-center gap-4 justify-center">
                    <Button>
                        Start Building Now
                        <ArrowRight  />
                    </Button>
                    <Button className="bg-transparent border-2 " variant='outline'>
                        View Sample Resumes
                    </Button>
                </div>

                <div className="w-full flex items-center justify-center gap-4">
                    <p className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                        <CheckCheck className="w-4 text-muted-foreground" />
                        Free to start
                    </p>
                    <p className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                        <CreditCard className="w-4 text-muted-foreground" />
                        No credit card required
                    </p>
                    <p className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                        <Ban className="w-4 text-muted-foreground" />
                        Cancel anytime
                    </p>
                </div>
            </div>
        </div>
    )
}