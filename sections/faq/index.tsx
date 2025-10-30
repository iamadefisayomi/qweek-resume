"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { _faq } from "./questions"
import ContactUsForm from "../contact"

export default function FAQ () {
  return (
    <div className="w-full flex items-center flex-col gap-6 p-4 py-20 border-t" id="faq">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-10 max-w-7xl">
            <div className="flex items-center flex-col gap-4">
                <h1 className="scroll-m-20 text-teal-950  text-start text-5xl capitalize font-black max-w-2xl tracking-tight text-balance">
                We've answerd some of the questions you may have 
                </h1>

                <div className="w-full flex items-center justify-center flex-grow">
                    <Accordion
                        type="multiple"
                        className="w-full flex flex-col max-w-5xl gap-3 text-muted-foreground"
                    >
                        {
                            _faq.map((faq, index) => (
                                <AccordionItem value={faq.question} key={index} className="">
                                    <AccordionTrigger className=" px-4 text-xs hover:no-underline cursor-pointer">
                                        {faq.question}
                                    </AccordionTrigger>
                                    <AccordionContent className="text-balance text-xs p-4 w-full">
                                        {faq.answer}
                                    </AccordionContent>
                                </AccordionItem>
                            ))
                        }
                    </Accordion>
                </div>
            </div>

            <div>
                <ContactUsForm />
            </div>

        </div>
    </div>
  )
}
