"use client"

import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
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
import { contactFormSchema, ContactSchemaType } from "./formSchema"
import { Textarea } from "@/components/ui/textarea"
import useAlert from "@/hooks/useAlert"
import { Checkbox } from "@/components/ui/checkbox"
import Link from "next/link"
import { useEffect, useState } from "react"
import { Country, getCountriesCodeFlag } from "@/actions/getCountriesCodeFlag"
import DropDownComp from "@/components/DropdownComp"



export default function ContactUsForm () {

   const form = useForm<yup.InferType<typeof contactFormSchema>>({
        resolver: yupResolver(contactFormSchema as any),
        defaultValues: {} as ContactSchemaType,
    });

    const [countries, setCountries] = useState<Country[]>([])
    const [activeCountry, setActiveCountry] = useState<Country | null>(countries ? countries[0] : null)
      useEffect(() => {
        const getCountry = async () => {
          const {data, message, success} = await getCountriesCodeFlag()
          if (!success) throw new Error(message)
          setActiveCountry(data ? data[0] as Country : null)
          return setCountries(data as Country[])
        }
        getCountry()
      }, [])

    const {setAlert} = useAlert()
    function onSubmit(data: yup.InferType<typeof contactFormSchema>) {
        
      }

    return (
        <Form {...form}>
            <form  onSubmit={form.handleSubmit(onSubmit)} className="w-full flex flex-col gap-6 border border-muted rounded-lg p-8">
                <h1 className="scroll-m-20 text-teal-950 mb-6 text-start text-5xl capitalize font-black max-w-2xl tracking-tight text-balance">
                Send us a message
                </h1>

                <div className="w-full grid grid-cols-2 gap-3">
                    <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                            <FormItem className="w-full">
                            <FormLabel>First Name*</FormLabel>
                            <FormControl>
                            <Input placeholder="John" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                            <FormItem className="w-full">
                            <FormLabel>Last Name*</FormLabel>
                            <FormControl>
                            <Input placeholder="Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem className="w-full">
                        <FormLabel>Email*</FormLabel>
                        <FormControl>
                        <Input placeholder="John@gmail.com" type='email' {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="jobTitle"
                    render={({ field }) => (
                        <FormItem className="w-full">
                        <FormLabel>Job Title*</FormLabel>
                        <FormControl>
                        <Input placeholder="Project Manager" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="w-full grid grid-cols-2 gap-3">
                <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                        <FormItem className="w-full">
                        <FormLabel>Company*</FormLabel>
                        <FormControl>
                        <Input placeholder="Company Name" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                        <FormItem className="w-full">
                        <FormLabel>Phone Number*</FormLabel>
                        <FormControl>
                        <div className="flex items-center relative border rounded-md">
                            <DropDownComp
                                className="border-none absolute left-2 bg-transparent has-[>svg]:px-0 text-muted-foreground text-[11px] gap-0 hover:bg-transparent justify-start w-fit h-fit p-0 ring-ring/0 ring-0"
                                title={
                                <div className="flex items-center gap-1">
                                    {activeCountry?.image && (
                                    <img
                                        src={activeCountry.image}
                                        alt={activeCountry.alt || activeCountry.name}
                                        className="w-5 object-contain"
                                    />
                                    )}
                                    <p>{activeCountry?.code}</p>
                                </div>
                                }
                                component={
                                <div className="w-full max-w-[200px] p-0 rounded-[4px] flex flex-col gap-1 overflow-x-hidden">
                                    {countries?.length > 0 &&
                                        countries.map((country, index) => (
                                        <Button
                                            key={index}
                                            variant="ghost"
                                            className="flex items-center justify-start gap-1 rounded-[4px] bg-slate-50 hover:bg-slate-200"
                                            onClick={() => setActiveCountry(country)}
                                        >
                                            <p className="shrink-0 ">{`(${country.code})`}</p>
                                            <p className="truncate ">{country.name}</p>
                                        </Button>
                                        ))}
                                    </div>
                                }
                            />
                            <Input
                                type="tel"
                                placeholder="812345678"
                                {...field}
                                className="flex-1 focus:border-none border-none pl-20"
                            />
                            </div>

                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                </div>

                <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                        <FormItem className="w-full">
                        <FormLabel>Your message*</FormLabel>
                        <FormControl>
                        <Textarea rows={10} placeholder="message" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="conscent"
                    render={({ field }) => (
                        <FormItem className="w-full flex items-center space-x-2">
                        <FormControl>
                            <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            id='conscent'
                            />
                        </FormControl>
                        <label className="text-xs text-muted-foreground" htmlFor='conscent'>
                            I agree to the <Link href='#' className="underline font-medium">Privacy Policy</Link>
                        </label>
                        <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="getNews"
                    render={({ field }) => (
                        <FormItem className="w-full flex items-center space-x-2">
                        <FormControl>
                            <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                id='getNews'
                            />
                        </FormControl>
                        <label className="text-xs text-muted-foreground" htmlFor='getNews'>
                            I would like to receive news and insights from Qweek Resume.
                        </label>
                        <FormMessage />
                        </FormItem>
                    )}
                />

                <Button type='submit' isLoading={form.formState.isSubmitting} className="w-fit px-4 mt-4">
                    {form.formState.isSubmitting ? 'sending' : 'Get Started'}
                </Button> 
            </form>
        </Form>
    )
}