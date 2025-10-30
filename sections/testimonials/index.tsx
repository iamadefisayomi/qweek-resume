"use client"

import * as React from "react"
import AutoScroll from "embla-carousel-auto-scroll"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { _testimonials } from "./_testimonials"
import { Quote } from "lucide-react"
import { generateRandomRadius } from "@/utils/generateRandomBorder"


export default function Testimonials () {
    const scrollLeft = React.useRef(
        AutoScroll({ playOnInit: true, direction: "backward", speed: 1 })
    )
    const scrollRight = React.useRef(
        AutoScroll({ playOnInit: true, direction: "forward", speed: 1 })
    )
    return (
        <div id="testimonials" className="w-full mx-auto flex flex-col items-center gap-10 justify-center bg-teal-950 px-2 py-20">
            <div className="w-full flex items-center flex-col justify-center gap-2">
                <h1 className="scroll-m-20 text-center  text-5xl capitalize font-extrabold tracking-tight text-balance text-white">
                    Trusted by <br /> professionals worldwide
                </h1>
                <p className="text-sm font-medium text-gray-400">Join thousands of job seekers and employers who have achieved their career goals with Qweek Resume®</p>
            </div>

            <div className="relative w-full flex flex-col gap-2">
                {/* Left gradient */}
                <div className="pointer-events-none hidden md:flex absolute left-0 top-0 h-full w-[35%] z-10 bg-gradient-to-r from-teal-950 via-teal-100/2 to-transparent" />

                {/* Right gradient */}
                <div className="pointer-events-none hidden md:flex absolute right-0 top-0 h-full w-[35%] z-10 bg-gradient-to-l from-teal-950 via-teal-100/2 to-transparent" />

                <Carousel
                    plugins={[scrollLeft.current]}
                    className="w-full"
                    opts={{ loop: true }}
                    onMouseEnter={scrollLeft.current.stop}
                    onMouseLeave={() => scrollLeft.current.play()}
                >
                    <CarouselContent className="-ml-1">
                    {_testimonials
                        .slice(0, _testimonials.length / 2)
                        .map((testimony, index) => (
                        <CarouselItem
                            key={`row1-${index}`}
                            className="pl-3 md:basis-1/3 lg:basis-1/3"
                        >
                            <div className="p-1">
                            <Testimony {...testimony} />
                            </div>
                        </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>

                <Carousel
                    plugins={[scrollRight.current]}
                    className="w-full"
                    opts={{ loop: true }}
                    onMouseEnter={scrollRight.current.stop}
                    onMouseLeave={() => scrollRight.current.play()}
                >
                    <CarouselContent className="-ml-1">
                    {_testimonials
                        .slice(_testimonials.length / 2, _testimonials.length)
                        .map((testimony, index) => (
                        <CarouselItem
                            key={`row2-${index}`}
                            className="pl-3 md:basis-1/3 lg:basis-1/3"
                        >
                            <div className="p-1">
                            <Testimony {...testimony} />
                            </div>
                        </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>
                </div>

            
            <TestimonialData />
        </div>
    )
}

const TestimonialData = () => {
    return (
        <div className="w-full max-w-[300px] flex gap-3">
            <span className="border-r pr-3 flex flex-col items-start  border-r-muted-foreground">
                <h2 className="text-muted text-[16px] font-bold">10,000+</h2>
                <p className="text-primary text-xs font-medium capitalize">resume created</p>
            </span>
            <span className="border-r pr-3 flex flex-col items-start  border-r-muted-foreground">
                <h2 className="text-muted text-[16px] font-bold">5,000+</h2>
                <p className="text-primary text-xs font-medium capitalize">job posted</p>
            </span>
            <span className=" flex flex-col items-start">
                <h2 className="text-muted text-[16px] font-bold">90%</h2>
                <p className="text-primary text-xs font-medium capitalize">success rate</p>
            </span>
        </div>
    )
}

export const Testimony = ({
  name,
  testimony,
  image,
  jobTitle,
}: {
  name: string
  image: string
  testimony: string
  jobTitle: string
}) => {
  const [hovered, setHovered] = React.useState(false)

  const baseRadius = React.useMemo(() => generateRandomRadius(), [])
  const hoverRadius = React.useMemo(() => generateRandomRadius(), [])

  return (
    <div
      className="w-full p-6 bg-muted flex flex-col gap-5 duration-500 cursor-default transition-all"
      style={{
        borderRadius: hovered ? hoverRadius : baseRadius,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Quote className="w-4 text-primary" />
      <p className="text-xs font-medium text-muted-foreground">{testimony}</p>
      <div className="w-full flex items-center gap-2">
        <img
          src={image}
          alt={name}
          className="w-10 h-10 rounded-full object-top object-cover border-2 border-muted"
        />
        <div className="flex items-start flex-col">
          <h2 className="text-xs uppercase font-semibold">{name}</h2>
          <p className="text-xs capitalize text-muted-foreground font-medium">
            {jobTitle}
          </p>
        </div>
      </div>
    </div>
  )
}

