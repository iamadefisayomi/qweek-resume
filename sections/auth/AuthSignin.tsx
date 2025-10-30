"use client"

import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import { signinSchema } from "./formSchemas"
import yup from 'yup'
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Eye, EyeOff } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { redirect, useRouter } from "next/navigation"
import useAlert from "@/hooks/useAlert"
import Routes from "@/Routes"
import useAuthStore from "@/contexts/useAuth"


type SignupRenterFormData = yup.InferType<typeof signinSchema>;

export default function SigninForm () {

  const {setAlert} = useAlert()
  const router = useRouter()
  const {signinWithEmail} = useAuthStore()
    const [viewPass, setViewPass] = useState(false)
    const form = useForm<SignupRenterFormData>({
      resolver: yupResolver(signinSchema),
      defaultValues: {
        email: '',
        password: '',
      },
    });
  

    const onSubmit = async (data: SignupRenterFormData) => {
          try {
            const {email, password} = data
            const {success, message, redirectUrl} = await signinWithEmail(email, password)
            if (!success && message) throw new Error(message)
            setAlert(message, 'success')
            return router.replace(redirectUrl! || '/')
          }
          catch(error: any) {
            return setAlert(error.message, 'error')
          }
        };

    return (
        <div className=" w-full">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-3">
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem className="w-full">
                              {/* <FormLabel className="ml-2">Email</FormLabel> */}
                              <FormControl>
                                    <Input type='email' placeholder="Email address" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                            <FormItem className="w-full">
                            {/* <FormLabel className="ml-2">Password</FormLabel> */}
                            <FormControl>
                              <div className="w-full flex items-center gap-2">
                                <div className="w-full relative items-center flex">
                                  <Input type= {viewPass ? 'text' : 'password'} placeholder="Password" {...field} />
                                  <div className="absolute right-2 cursor-pointer" onClick={() => setViewPass(prev => !prev)}>{ viewPass ? <Eye className="w-4" /> : <EyeOff className="w-4" /> }</div>
                                </div>

                                <Button isLoading={form.formState.isSubmitting} className="w-fit">
                                    continue
                                </Button>
                              </div>
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />

                    
                </form>
            </Form>
        </div>
    )
}