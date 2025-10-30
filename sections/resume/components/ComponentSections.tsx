"use client"


import { cn } from "@/lib/utils"
import usePageSettings from "@/contexts/usePageSettings"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import DropDownComp from "@/components/DropdownComp"
import { _resumeMenuList } from "./_resumeMenuList"

export default function ComponentSections() {
  const { setResumeList, resumeList } = usePageSettings()

  const handleAddSection = (label: string) => {
    const itemsDefaultIndex = _resumeMenuList.findIndex(
      (val) => val.toLowerCase() === label.toLowerCase()
    )
    const newList = [...resumeList]
    newList.splice(itemsDefaultIndex, 0, label)
    setResumeList(newList)
  }

  const handleDelete = (label: string) => {
    const newResumeList = resumeList.filter(
      (val: string) => val.toLowerCase() !== label.toLowerCase()
    )
    setResumeList(newResumeList)
  }

  return (
    <DropDownComp
      title={'Resume Sections'}
      disableClose
      className="bg-transparent h-7 w-[150px] outline-none"
      component={
        <div className="flex w-full flex-col gap-3">
          {
            _resumeMenuList.map((section, index) => (
              <div className="flex items-center gap-2  justify-between w-full">
                <Label className={cn("text-xs capitalize", resumeList.includes(section) && "text-primary")} htmlFor={section}>
                  {section}
                </Label>
                <Switch
                  id={section}
                  checked={resumeList.includes(section)}
                  onCheckedChange={(checked) =>
                    checked ? handleAddSection(section) : handleDelete(section)
                  }
                />
              </div>
            ))
          }
        </div>
      }
    />
  )
}
