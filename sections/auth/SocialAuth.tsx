import { Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import useAlert from "@/hooks/useAlert"
import Image from "next/image"
import useAuthStore from "@/contexts/useAuth"




export const SocialAuth = () => {

    const {setAlert} = useAlert()
    const router = useRouter()
    const {googleLogin, twitterLogin} = useAuthStore()

    const handleAuth = async (type: 'google' | 'twitter') => {
        try {
            if (type === 'google' ) {
                const {success, message, redirectUrl} = await googleLogin()
                if (!success && message) throw new Error(message)
                // 
                setAlert(message, 'success')
                return router.replace(redirectUrl || '/')
            }
            if (type === 'twitter' ) {
                const {success, message, redirectUrl} = await twitterLogin()
                if (!success && message) throw new Error(message)
                // 
                setAlert(message, 'success')
                return router.replace(redirectUrl || '/')
            }
        }
        catch(err: any) {
            return setAlert(err.message, 'error')
        }
    }

    return (
        <div className="w-full grid grid-cols-2 gap-4">
            <Button onClick={() => handleAuth("twitter")} variant='outline' className="flex items-center justify-center gap-1 text-muted-foreground">
                <Twitter className="text-blue-600"/> 
                Twitter
            </Button>

            <Button variant='outline' onClick={() => handleAuth("google")} className="flex items-center justify-center gap-1 text-muted-foreground">
                <Image
                    src="https://cdn1.iconfinder.com/data/icons/google-s-logo/150/Google_Icons-09-512.png"
                    alt="Google-icon"
                    className="object-contain flex aspect-square w-7"
                    width={200}
                    height={200}
                />
                Google
            </Button>
        </div>
    )
}

