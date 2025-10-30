'use client';

import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Ellipsis, Send } from "lucide-react";
import Link from "next/link";

const gradients = [
  "from-pink-500 via-purple-500 to-indigo-500",
  "from-green-400 via-blue-500 to-purple-600",
  "from-yellow-400 via-red-500 to-pink-500",
  "from-teal-400 via-cyan-500 to-blue-500",
  "from-rose-400 via-fuchsia-500 to-violet-600",
  "from-orange-400 via-red-500 to-pink-600",
  "from-lime-400 via-emerald-500 to-teal-600",
  "from-sky-400 via-blue-500 to-indigo-600",
  "from-amber-400 via-yellow-500 to-lime-600",
  "from-indigo-400 via-purple-500 to-pink-600",
  "from-red-400 via-rose-500 to-fuchsia-600",
  "from-cyan-400 via-blue-500 to-purple-600",
  "from-blue-300 via-indigo-400 to-purple-500",
  "from-purple-400 via-pink-500 to-red-500",
  "from-yellow-300 via-orange-400 to-red-500",
  "from-emerald-300 via-teal-400 to-cyan-500",
  "from-violet-400 via-fuchsia-500 to-pink-500",
  "from-gray-400 via-zinc-500 to-neutral-600",
  "from-stone-400 via-slate-500 to-gray-600",
  "from-indigo-300 via-sky-400 to-cyan-500",
];

export default function PDFPreview({ fileUrl, docName }: { fileUrl: string, docName: string }) {
  const gradient = useMemo(() => {
    const randomIndex = Math.floor(Math.random() * gradients.length);
    return gradients[randomIndex];
  }, []);

  const embedSrc = useMemo(() => {
    return `${fileUrl}#toolbar=0&navpanes=0&scrollbar=0&page=1`;
  }, [fileUrl]);

  return (
    <div className="w-full flex flex-col gap-3 bg-white shadow-[0px_10px_20px_0px_rgba(0,_0,_0,_0.15)] p-3">
      <Link href="#">
        <div className={`w-full aspect-[3/3.5] overflow-hidden rounded-lg shadow-lg bg-gradient-to-br ${gradient} p-1 flex items-center justify-center`}>
          <div className="w-full h-full bg-white rounded-sm overflow-hidden shadow-inner">
            <embed
              src={embedSrc}
              type="application/pdf"
              width="100%"
              height="100%"
              className="border-none overflow-hidden"
            />
          </div>
        </div>
      </Link>

      <div className="w-full flex flex-col gap-2">
        <div className="w-full flex items-center justify-between">
          <div className="flex flex-col gap-1 items-start">
            <h2 className="text-xs font-semibold capitalize">my work resume</h2>
            <p className="text-[10px] font-medium text-gray-500">Last updated 2nd of May</p>
          </div>
          <Ellipsis className="w-4 text-gray-500" />
        </div>
        <div className="w-full flex items-center justify-start gap-2">
          <Button className="w-fit flex items-center gap-2 text-[11px]">
            {docName} 
          </Button>
          <Button variant="outline" className="w-fit flex items-center gap-2 text-[11px]">
            Send <Send className="w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
