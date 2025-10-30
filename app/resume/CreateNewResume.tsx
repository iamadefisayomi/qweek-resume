"use client"

import { CloudUpload, Files, UploadCloud } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { LabelSeparator } from "@/components/ui/separator";
import useAlert from "@/hooks/useAlert";
import axiosInstance from "@/utils/axiosInstance";
import { redirect, useRouter } from "next/navigation";
import Routes from "@/Routes";
import { generateRandomRadius } from "@/utils/generateRandomBorder";
import { createNewResumeFromTemplate } from "@/actions/resume";

export default function CreateNewResume() {

  const [file, setFile] = useState<File | null>(null);
  const [openModal, setOpenModal] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { setAlert } = useAlert();
  const router = useRouter()
  
  const [hovered, setHovered] = useState(false)
  const baseRadius = useMemo(() => generateRandomRadius(), [])
  const hoverRadius = useMemo(() => generateRandomRadius(), [])

  // Handle file upload
  const handleFileUpload = async () => {
    if (!file) return;

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('file', file);
      const {data} = await axiosInstance.post('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (!data.success) throw new Error(data.message)
      // 
      router.refresh()
    } catch (err: any) {
      setAlert('Upload failed: ' + err.message, 'error');
    } finally {
      setUploading(false);
      setFile(null);
    }
  };

  return (
    <Dialog open={openModal} onOpenChange={setOpenModal}>
      <DialogTrigger asChild>
        <Button 
          className="py-3 h-full rounded-r-full  w-fit flex items-center gap-2 " 
          style={{
            borderRadius: hovered ? hoverRadius : baseRadius,
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
            <Files className="w-5 text-white" />
            <div className="flex flex-col items-start">
                <h2 className="text-xs font-semibold capitalize ">Resume</h2>
                <p className="text-[11px] font-medium capitalize ">Create new resume.</p>
            </div>
        </Button>
      </DialogTrigger>

      <DialogContent className="rounded-2xl h-fit">
        {!file ? (
          <StartUpload setFile={setFile} />
        ) : (
          <ContinueUpload file={file} setFile={setFile} uploading={uploading} handleFileUpload={handleFileUpload} />
        )}
      </DialogContent>
    </Dialog>
  );
}

const StartUpload = ({ setFile }: { setFile: (file: File) => void }) => {

  const [pasteUrl, setPasteUrl] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const { setAlert } = useAlert();
  const [uploading, setUploading] = useState(false)
  const router = useRouter()

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && (droppedFile.type === 'application/pdf' || droppedFile.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document')) {
      setFile(droppedFile);
    } else {
      setAlert('Please drop a PDF or DOCX file', 'error');
    }
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleGetFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      const file = e.target.files?.[0];
      if (!file) throw new Error('No file selected');
      if (!(file.type === 'application/pdf' || file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document')) throw new Error('Only PDF and DOCX files are allowed');
      if (file.size > 5000000) throw new Error('File too large. 5MB max');
      setFile(file);
    } catch (err: any) {
      setAlert(err.message, 'error');
    }
  };

  const handleUploadFromUrl = async () => {
    if (!pasteUrl) return setAlert('URL is required.', 'info');
    setUploading(true)
    try {
      const {data} = await axiosInstance.post('/upload/url', { url: pasteUrl });
      if (!data.success) throw new Error(data.message)
      // 
      router.refresh()
      setAlert('File uploaded successfully from URL', 'success');
    } 
    catch (err: any) {
      setAlert('Upload failed: ' + err.message, 'error');
    } 
    finally {
      setUploading(false)
      setPasteUrl('');
    }
  };

  const [creatingTemplate, setCreateingTemplate] = useState(false)
  const handleCreateResumeFromTemplate = async () => {
    setCreateingTemplate(true)
    try {
        const {data, message, success} = await createNewResumeFromTemplate()
        if (!success) throw new Error(message)
        return router.push(`${Routes.resume.home}/${data?.id}`)
    }
    catch(err: any) {
        return setAlert(err.message, 'error')
    }
    finally{
        setCreateingTemplate(false)
    }
  }

  return (
    <div className="sm:max-w-lg">
        <h2 className="text-xs font-semibold capitalize text-start">Lets get you started.</h2>

        <div className="w-full flex flex-col mt-10">
            <Button isLoading={creatingTemplate} className="w-full capitalize" size='lg' onClick={handleCreateResumeFromTemplate}>
                Create resume from template data/scratch
            </Button>
            <LabelSeparator label="or" className="text-[11px] my-5 " />

            <label htmlFor="file_input">
              <input
                    type="file"
                    id="file_input"
                    style={{ display: 'none' }}
                    accept=".pdf, .docx"
                    onChange={handleGetFile}
                  />
              <div
                  className={`w-full h-full border-2 border-dashed rounded-lg flex flex-col gap-4 items-center py-4 ${dragActive ? 'border-blue-500' : ''}`}
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
              >
                  <CloudUpload className="h-16 w-16" />
                  <p className="text-xs font-medium capitalize">Click to upload or Drag & Drop your file here</p>
                  <p className="text-[11px] text-muted-foreground">Supported files: PDF, DOCX</p>
              </div>
            </label>
            <LabelSeparator label="or" className="text-[11px] my-5 " />

            <div className="w-full flex flex-col gap-1">
              <div className="border w-full rounded-md flex items-center gap-1 p-1">
                  <input
                  type="url"
                  className="border-none bg-background outline-none h-full w-full px-2 text-xs"
                  placeholder="Create from a URL link"
                  value={pasteUrl}
                  onChange={(e) => setPasteUrl(e.target.value)}
                  />
                  <Button disabled={uploading} size="sm" className="px-7 h-9" onClick={handleUploadFromUrl}>
                  {uploading ? 'Uploading...' : 'Upload'}
                  </Button>
              </div>
            </div>
        </div>

    </div>
  );
};

const ContinueUpload = ({ file, setFile, uploading, handleFileUpload }: { file: File, setFile: (file: File | null) => void, uploading: boolean, handleFileUpload: () => void }) => {
  return (
    <div className="flex flex-col gap-4 items-center pt-10">

      <div className="w-full flex flex-col gap-2 items-start">
        <p className="text-muted-foreground font-semibold text-xs truncate">NAME: <span className="lowercase font-medium ml-2">{file.name}</span></p>
        <p className="text-muted-foreground font-semibold text-xs truncate">SIZE: <span className="lowercase font-medium ml-2">{file.size/1000}kb</span></p>
        <p className="text-muted-foreground font-semibold text-xs truncate">TYPE: <span className="lowercase font-medium ml-2">{file.type}</span></p>
      </div>

      <div className="w-full grid grid-cols-2 gap-2">
          <Button variant="outline" onClick={() => setFile(null)}>
            Cancel
          </Button>
          <Button onClick={handleFileUpload} disabled={uploading} isLoading={uploading}>
            {uploading ? 'Uploading...' : 'Upload'}
          </Button>
      </div>
    </div>
  );
};