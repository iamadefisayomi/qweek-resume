import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";



export default function FooterNewsLetter () {

    return (
        <div className="flex items-center gap-2 w-full">
            <Input placeholder="my@mail.com" className="rounded-full"/>
            <Button className="text-xs rounded-full">Subscribe</Button>
        </div>
    )
}