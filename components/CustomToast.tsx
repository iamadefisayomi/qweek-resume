"use client"

import { Toaster } from "sonner"

export type ToastType = "success" | "info" | "warning" | "error"

export default function CustomToast () {

    return (
        <Toaster
          position="top-right"
          richColors
          closeButton
          theme='light'
          toastOptions={{
            className: 'text-[11px] font-medium'
          }}
        />
    )
}