import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogTrigger
  } from "@/components/ui/alert-dialog";
  import { Button } from "@/components/ui/button";
  import { useState } from "react";
  import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
  import axiosInstance from "@/utils/axiosInstance";
  import useAlert from "@/hooks/useAlert";
  import usePageSettings from "@/contexts/usePageSettings";
  import { useParams, usePathname, useRouter } from "next/navigation";
import {fonts} from "./Fonts";
import { Input } from "./ui/input";
import useAuth from "@/contexts/useAuth";
import { _pageSizes } from "@/_dummyData/sample";
import { Download } from "lucide-react";


export function DownloadComponent () {
    // 
    const {user} = useAuth()
    const router = useRouter();
    const query = useParams()
    const pathname = usePathname()
    const data = {} as any
    
    const { selectedFont } = usePageSettings();
    const { setAlert } = useAlert();
    

    const [open, setOpen] = useState(false);
    const [downloading, setDownloading] = useState(false);
    const [size, setPageSize] = useState("A4"); // Default to "A4"
    const [printFont, setPrintFont] = useState<string>(selectedFont || 'poppins');
    const [textColor, setTextColor] = useState<string>('#000000'); // Default text color
    const [bgColor, setBgColor] = useState<string>('#ffffff'); // Default background color
    const [fileName, setFileName] = useState( data?.username || query.id || 'download')
    // 
    const downloadUrl = user ? pathname + `/${user.uid}` : pathname
  
    const handleDownload = async () => {
      setDownloading(true);
      try {
        const response = await axiosInstance.post(
          '/download',
          { font: printFont, textColor, bgColor, url: downloadUrl }, // Include colors in the request
          { responseType: 'blob' }
        );
  
        // Create a URL for the blob and trigger a download
        const url = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
        const link = document.createElement('a');
  
        link.href = url;
        link.setAttribute('download', `${fileName}.pdf`);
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
          <Button size="sm" variant="link"><Download className="w-4 text-muted-foreground" /> Download</Button>
        </AlertDialogTrigger>
        <AlertDialogContent className="rounded-xl">
          <div className="w-full flex flex-col gap-6">
            <h1 className="text-xs font-semibold uppercase ">Customized download</h1>
            <div className="w-full grid grid-cols-2 gap-3">
                <Select defaultValue="dark" onValueChange={setPrintFont} value={printFont}>
                  <SelectTrigger className="text-xs capitalize w-full">
                    <SelectValue className="text-xs capitalize" placeholder="Select a font" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                        {
                            fonts.map((fnt, index) => (
                                <SelectItem key={index} className="text-xs capitalize" value={fnt.label}>{fnt.label}</SelectItem>
                            ))
                        }
                      
                    </SelectGroup>
                  </SelectContent>
                </Select>

                <Select onValueChange={setPageSize} value={size}>
                  <SelectTrigger className="text-xs capitalize w-full">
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
            </div>
              <div className="w-full grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="textColor" className="text-xs font-semibold capitalize">Text Color</label>
                  <input
                    type="color"
                    id="textColor"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                    className="h-9 w-full rounded-md border cursor-pointer appearance-none"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="bgColor" className="text-xs font-semibold capitalize">Background Color</label>
                  <input
                    type="color"
                    id="bgColor"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="h-9 w-full rounded-md border cursor-pointer appearance-none "
                  />
                </div>
              </div>

              <div className="col-span-2 flex flex-col gap-1 ">
                <label htmlFor="file-name" className="text-xs capitalize font-medium">File name</label>
                <Input value={fileName} placeholder="file name.pdf" id='file-name' onChange={(e) => setFileName(e.target.value)}/>
              </div>
            
          </div>
  
          <div className="grid grid-cols-2 gap-3">
            <AlertDialogCancel disabled={downloading} className="h-9">Close</AlertDialogCancel>
            <Button isLoading={downloading} disabled={downloading} onClick={handleDownload}>
              {downloading ? 'Downloading...' : 'Download'}
            </Button>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    );
  }
  