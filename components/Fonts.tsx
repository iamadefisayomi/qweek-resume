"use client"

import {
  Poppins, Roboto, Montserrat, Lato, Open_Sans, Merriweather, Raleway, Nunito,
  Source_Sans_3, PT_Sans, Ubuntu, Cabin, Alegreya, Oswald, Josefin_Sans,
  Playfair_Display, Noto_Sans, Quicksand, Righteous, Slabo_27px,
  Inter, DM_Sans, Fira_Sans, Overpass, Work_Sans, Anton,
  Onest,
} from "next/font/google"

import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar"
import { AArrowUp } from "lucide-react"
import { cn } from "@/lib/utils"
import usePageSettings from "@/contexts/usePageSettings"

// ⚡ Register fonts
const onest = Onest({ subsets: ["latin"], weight: ["100", "400", "600", "700", "900"] })
const poppins = Poppins({ subsets: ["latin"], weight: ["100", "400", "600", "700", "900"] })
const roboto = Roboto({ subsets: ["latin"], weight: ["100", "400", "500", "700", "900"] })
const montserrat = Montserrat({ subsets: ["latin"], weight: ["100", "400", "600", "800", "900"] })
const lato = Lato({ subsets: ["latin"], weight: ["100", "300", "400", "700", "900"] })
const openSans = Open_Sans({ subsets: ["latin"], weight: ["300", "400", "600", "700", "800"] })
const merriweather = Merriweather({ subsets: ["latin"], weight: ["300", "400", "700", "900"] })
const raleway = Raleway({ subsets: ["latin"], weight: ["100", "400", "600", "900"] })
const nunito = Nunito({ subsets: ["latin"], weight: ["200", "400", "600", "800", "900"] })
const sourceSans = Source_Sans_3({ subsets: ["latin"], weight: ["200", "400", "600", "900"] })
const ptSans = PT_Sans({ subsets: ["latin"], weight: ["400", "700"] })
const ubuntu = Ubuntu({ subsets: ["latin"], weight: ["300", "400", "500", "700"] })
const cabin = Cabin({ subsets: ["latin"], weight: ["400", "500", "600", "700"] })
const alegreya = Alegreya({ subsets: ["latin"], weight: ["400", "700", "900"] })
const oswald = Oswald({ subsets: ["latin"], weight: ["200", "400", "600", "700"] })
const josefin = Josefin_Sans({ subsets: ["latin"], weight: ["200", "400", "700"] })
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "600", "900"] })
const notoSans = Noto_Sans({ subsets: ["latin"], weight: ["400", "700"] })
const quicksand = Quicksand({ subsets: ["latin"], weight: ["300", "400", "600", "700"] })
const righteous = Righteous({ subsets: ["latin"], weight: ["400"] })
const slabo = Slabo_27px({ subsets: ["latin"], weight: ["400"] })

// Extra fonts
const inter = Inter({ subsets: ["latin"], weight: ["100", "400", "600", "900"] })
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"] })
const firaSans = Fira_Sans({ subsets: ["latin"], weight: ["300", "400", "500", "700", "900"] })
const overpass = Overpass({ subsets: ["latin"], weight: ["300", "400", "600", "700"] })
const workSans = Work_Sans({ subsets: ["latin"], weight: ["300", "400", "600", "800", "900"] })
const anton = Anton({ subsets: ["latin"], weight: ["400"] })

// 🎨 Fonts array
export const fonts = [
  { label: "Onest", className: onest.className },
  { label: "Poppins", className: poppins.className },
  { label: "Roboto", className: roboto.className },
  { label: "Montserrat", className: montserrat.className },
  { label: "Lato", className: lato.className },
  { label: "Open Sans", className: openSans.className },
  { label: "Merriweather", className: merriweather.className },
  { label: "Raleway", className: raleway.className },
  { label: "Nunito", className: nunito.className },
  { label: "Source Sans Pro", className: sourceSans.className },
  { label: "PT Sans", className: ptSans.className },
  { label: "Ubuntu", className: ubuntu.className },
  { label: "Cabin", className: cabin.className },
  { label: "Alegreya", className: alegreya.className },
  { label: "Oswald", className: oswald.className },
  { label: "Josefin Sans", className: josefin.className },
  { label: "Playfair Display", className: playfair.className },
  { label: "Noto Sans", className: notoSans.className },
  { label: "Quicksand", className: quicksand.className },
  { label: "Righteous", className: righteous.className },
  { label: "Slabo 27px", className: slabo.className },
  { label: "Inter", className: inter.className },
  { label: "DM Sans", className: dmSans.className },
  { label: "Fira Sans", className: firaSans.className },
  { label: "Overpass", className: overpass.className },
  { label: "Work Sans", className: workSans.className },
  { label: "Anton", className: anton.className },
]

export function SelectFont() {
  const { selectedFont, setSelectedFont } = usePageSettings()

  return (
    <Menubar className="h-fit p-0 border-none shadow-none">
      <MenubarMenu>
        <MenubarTrigger className="text-xs capitalize flex w-full gap-2 items-center text-nowrap h-7 border px-2">
          {selectedFont || "Font"}
          <MenubarShortcut>
            <AArrowUp className="w-3" />
          </MenubarShortcut>
        </MenubarTrigger>

        <MenubarContent className="max-h-64 overflow-y-auto">
          {fonts.map((f, index) => (
            <MenubarItem
              key={index}
              disabled={selectedFont === f.label}
              onClick={() => setSelectedFont(f.label)}
              className={cn(
                "text-xs capitalize cursor-pointer px-2 py-1",
                "hover:bg-muted transition-colors",
                selectedFont === f.label && "bg-slate-100 text-primary",
                f.className
              )}
            >
              {f.label}
            </MenubarItem>
          ))}
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
