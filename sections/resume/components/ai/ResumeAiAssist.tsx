import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useState } from "react";
import { Brain, Lightbulb } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import axiosInstance from "@/utils/axiosInstance";
import useAlert from "@/hooks/useAlert";
import { useParams, usePathname, useRouter } from "next/navigation";

export default function ResumeAiAssist() {

  const params = useParams()
  const [open, setOpen] = useState(false);
  const [instruction, setInstruction] = useState<string>("");
  const { setAlert } = useAlert();
  const router = useRouter();
  const [updating, setUpdating] = useState(false);

  const handleRequest = async () => {
    console.log(instruction, params.id)
    if (!instruction) {
      return setAlert("Instruction is required.", "info");
    }

    try {
      setUpdating(true);
      const { data: res } = await axiosInstance.post("/ai", { instruction, resumeId: params.id });
      if (!res.success) throw new Error(res.message);
      setOpen(false)
    } catch (err: any) {
      setAlert(err.message, "error");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
          <Button variant='outline' size='icon' className="rounded-full">
            <Lightbulb className="w-4 text-primary" />
          </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <div className="w-full flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <h2 className="text-sm lowercase font-bold flex items-center gap-1">
              <Brain className="w-7 text-primary" /> AI-Assistant
            </h2>
            <p className="text-xs text-muted-foreground">
              Let our AI help you enhance your resume.
            </p>
          </div>

          <div className="flex w-full flex-col gap-1">
            <label htmlFor="instruction" className="text-xs font-semibold">
              Describe what you need done with your resume.
            </label>
            <Textarea
              id="instruction"
              rows={5}
              placeholder="Provide clear instructions. For example, you can ask the AI to improve formatting, fix grammar, or customize your resume for a specific job description."
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
            />
          </div>
        </div>

        <AlertDialogFooter className="grid grid-cols-2 gap-4 mt-4">
          <AlertDialogCancel disabled={updating} className="h-7">
            Close
          </AlertDialogCancel>
          <Button
            disabled={updating || instruction.length < 5}
            className="h-7"
            onClick={handleRequest}
          >
            {updating ? (
              <div className="flex space-x-1 text-xs items-center">
                <p className="text-[11px]">Thinking</p>
                <div className="w-[4px] h-[4px] bg-white rounded-full dot1" />
                <div className="w-[4px] h-[4px] bg-white rounded-full dot2" />
                <div className="w-[4px] h-[4px] bg-white rounded-full dot3" />
              </div>
            ) : (
              "Send"
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
