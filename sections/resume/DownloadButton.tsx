import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import axiosInstance from "@/utils/axiosInstance";
import useAlert from "@/hooks/useAlert";
import usePageSettings from "@/contexts/usePageSettings";
import { useRouter } from "next/router";

export function Download({downloadUrl}: {downloadUrl?: any}) {
  // 
  const data = {} as any;
  const router = useRouter();
  const { selectedFont } = usePageSettings();
  const { setAlert } = useAlert();

  const [open, setOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [size, setPageSize] = useState("A4"); // Default to "A4"
  const [mode, setMode] = useState<string>('dark');
  const [textColor, setTextColor] = useState<string>('#000000'); // Default text color
  const [bgColor, setBgColor] = useState<string>('#ffffff'); // Default background color

  // Use the username from the SWR data or fallback to the router query
  const username = data?.username || router.query.id || 'default_user';
  const fileName = `${username}.pdf`;

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const response = await axiosInstance.post(
        '/download',
        { font: selectedFont, username, textColor, bgColor, url: downloadUrl }, // Include colors in the request
        { responseType: 'blob' }
      );

      // Create a URL for the blob and trigger a download
      const url = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
      const link = document.createElement('a');

      link.href = url;
      link.setAttribute('download', fileName);
      document.body.appendChild(link);
      link.click();

      // Clean up the link and URL object
      link.parentNode?.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'An error occurred during download';
      setAlert(errorMessage, 'error');
    } finally {
      setDownloading(false);
      setOpen(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button size="sm" variant="outline">Download</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <div className="w-full py-10">
          <div className="w-full grid grid-cols-2 gap-2">
            {/* <div className="flex flex-col gap-1">
              <label htmlFor="mode" className="text-xs font-semibold capitalize">Mode</label>
              <Select defaultValue="dark" onValueChange={setMode} value={mode}>
                <SelectTrigger className="text-xs capitalize h-8">
                  <SelectValue className="text-xs capitalize" placeholder="Select a mode" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem className="text-xs capitalize" value="dark">Dark</SelectItem>
                    <SelectItem className="text-xs capitalize" value="light">Light</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div> */}
            {/* <div className="flex flex-col gap-1">
              <label htmlFor="size" className="text-xs font-semibold capitalize">Paper Size</label>
              <Select onValueChange={setPageSize} value={size}>
                <SelectTrigger className="text-xs capitalize h-8">
                  <SelectValue className="text-xs capitalize" placeholder="Paper size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {_pageSizes.map((pageSize, index) => (
                      <SelectItem key={index} className="text-xs capitalize" value={pageSize.label}>
                        {pageSize.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div> */}
            <div className="flex flex-col gap-1">
              <label htmlFor="textColor" className="text-xs font-semibold capitalize">Text Color</label>
              <input
                type="color"
                id="textColor"
                value={textColor}
                onChange={(e) => setTextColor(e.target.value)}
                className="h-8 w-full rounded-md"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="bgColor" className="text-xs font-semibold capitalize">Background Color</label>
              <input
                type="color"
                id="bgColor"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="h-8 w-full"
              />
            </div>
          </div>
        </div>

        <AlertDialogFooter className="grid grid-cols-2 px-4 gap-4 mt-4">
          <AlertDialogCancel disabled={downloading} className="h-7">Close</AlertDialogCancel>
          <Button size='sm' isLoading={downloading} disabled={downloading} onClick={handleDownload}>
            {downloading ? 'Downloading...' : 'Download'}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
