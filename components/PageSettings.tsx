import {fonts} from "@/components/Fonts"
import {
    Menubar,
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarShortcut,
    MenubarSub,
    MenubarSubContent,
    MenubarSubTrigger,
    MenubarTrigger,
  } from "@/components/ui/menubar"
import { cn } from "@/lib/utils"
import usePageSettings from "@/contexts/usePageSettings"
import { AArrowUp, ChevronDown } from "lucide-react"
import { _pageSizes } from "@/_dummyData/sample"


export default function PageSettings () {
    const { selectedFont, setSelectedFont, pageSize, setPageSize } = usePageSettings()
    return (
        <Menubar className=' h-fit p-0 border-none shadow-none '>
        <MenubarMenu>
          <MenubarTrigger className='text-xs capitalize cursor-pointer flex w-full gap-2 items-center group  h-7 border '>
            Page Settings
            <MenubarShortcut><ChevronDown className='w-3 group-focus:rotate-180 duration-300' /></MenubarShortcut>
          </MenubarTrigger>

          <MenubarContent className='w-[200px]'>
            <MenubarSub>
                <MenubarSubTrigger className="text-xs capitalize" >
                {`${selectedFont} font`}
                </MenubarSubTrigger>
                <MenubarSubContent>
                {
                    fonts.map((_, index) => (
                        <MenubarItem 
                        disabled={selectedFont === _.label}
                        onClick={() => setSelectedFont(_.label)} key={index} 
                        className={cn('text-xs capitalize text-muted-foreground', selectedFont === _.label && 'bg-slate-100')}
                        >
                            {_.label}
                        </MenubarItem>
                    ))
                }
                </MenubarSubContent>
            </MenubarSub>

            <MenubarSub>
                <MenubarSubTrigger className="text-xs capitalize" >
                    {`${pageSize.label} size`}
                </MenubarSubTrigger>
                <MenubarSubContent>
                {
                    _pageSizes.map((size, index) => (
                        <MenubarItem 
                        disabled={pageSize.label === size.label}
                        onClick={() => setPageSize(size)} key={index} 
                        className={cn('text-xs capitalize text-muted-foreground', selectedFont === size.label && 'bg-slate-100')}
                        >
                            {size.label}
                        </MenubarItem>
                    ))
                }
                </MenubarSubContent>
            </MenubarSub>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    )
}

