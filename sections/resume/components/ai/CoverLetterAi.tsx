import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useState } from "react";
import { Brain } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import axiosInstance from "@/utils/axiosInstance";
import useAlert from "@/hooks/useAlert";
import { useRouter } from "next/navigation";

export default function CoverLetterAiAssist() {
  const [open, setOpen] = useState(false);
  const [instruction, setInstruction] = useState<string>("");
  const { setAlert } = useAlert();
  const router = useRouter();
  const [updating, setUpdating] = useState(false);

  const handleRequest = async () => {
    if (!instruction) {
      return setAlert("Instruction is required.", "info");
    }

    try {
      setUpdating(true);
      const { data: res } = await axiosInstance.post("/ai/cover-letter", { instruction }); // Updated endpoint
      if (!res.success) throw new Error(res.message);
      await router.refresh(); // Refresh the page without reloading
    } catch (err: any) {
      setAlert(err.message, "error");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button
          size="sm"
          className="h-7 flex text-blue-500 items-center gap-2"
          aria-label="AI Assist"
          variant="link"
        >
          ai-assist <Brain className="w-4" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <div className="w-full flex flex-col gap-5">
          <div>
            <h2 className="text-sm lowercase font-bold text-blue-500 flex items-center gap-1">
              <Brain className="w-3" /> AI Assist
            </h2>
            <p className="text-xs text-muted-foreground">
              Let our AI help you enhance your cover letter.
            </p>
          </div>

          <div className="flex w-full flex-col gap-1">
            <label htmlFor="instruction" className="text-xs font-semibold">
              Describe what you need done with your cover letter.
            </label>
            <Textarea
              id="instruction"
              rows={5}
              placeholder="Provide clear instructions. For example, you can ask the AI to improve formatting, fix grammar, or customize your cover letter for a specific job description."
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
                <Brain className="w-3 text-blue-500 animate-ping mr-1" />
                <div className="w-[4px] h-[4px] bg-blue-500 rounded-full dot1" />
                <div className="w-[4px] h-[4px] bg-blue-500 rounded-full dot2" />
                <div className="w-[4px] h-[4px] bg-blue-500 rounded-full dot3" />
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
