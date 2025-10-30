"use client"

import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import usePageSettings from "@/contexts/usePageSettings"
import { Trash2 } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

export default function DeleteComponent ({label, index}: {label: string, index: number}) {

  const { setResumeList, resumeList } = usePageSettings(); 
  const handleDelete = () => {
    const newResumeList = resumeList.filter((val: string) => val.toLowerCase() !== label.toLowerCase())
    setResumeList(newResumeList)
  }

  return (
    <AlertDialog>
        <AlertDialogTrigger asChild className='p-0'>
          <button className='p-0'>
              <Trash2 className=' w-4  cursor-pointer' />
          </button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className='text-xs font-medium'>Are you sure you want to remove <span className="font-semibold text-primary text-sm">{label} information</span> from your resume?</AlertDialogTitle>
            <AlertDialogDescription className='text-[11px] text-gray-600'>
              This action can be undone <br/> by adding it back from the menu-bar above.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>
  )
}
