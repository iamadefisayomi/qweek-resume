"use client";

import { cn } from "@/lib/utils";
import { LabelSeparator } from "@/components/ui/separator";
import Link from "next/link";
import CreateNewResume from "./CreateNewResume";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Routes from "@/Routes";
import resumeSchema, { ResumeType } from "@/sections/resume/formSchema";
import Draggable from "@/sections/resume/components/Draggable";
import usePageSettings from "@/contexts/usePageSettings";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion"; // ✅ Import Framer Motion

export default function Resume({
  resumes,
}: {
  resumes: (ResumeType & { id: string })[];
}) {
  const { setPreview } = usePageSettings();
  const pathname = usePathname();

  useEffect(() => {
    setPreview(true);
  }, [pathname]);

  return (
    <div
      className={cn(
        "w-full min-h-screen max-w-7xl mx-auto flex flex-col pt-10"
      )}
    >
      <CreateNewResume />

      <LabelSeparator
        label="Qweek-Resume"
        className="text-[9px] uppercase font-medium bg-background text-gray-500 my-5"
      />

      <div className="w-full grid grid-cols-1 md:grid-cols-3 max-w-[90%] mx-auto gap-4">
        {resumes &&
          resumes.length > 0 &&
          resumes.map((resume, index) => {
            const form = useForm<yup.InferType<typeof resumeSchema>>({
              resolver: yupResolver(resumeSchema as any),
              defaultValues: resume as ResumeType,
              mode: "onChange",
            });

            return (
              <motion.div
                key={resume.id}
                initial={{ opacity: 0, y: 40 }} // slide in from bottom
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1, // stagger animation
                  ease: "easeOut",
                }}
              >
                <Link
                  href={`${Routes.resume.home}/${resume.id}`}
                  className="border cursor-pointer py-6 group/resumeList hover:bg-slate-50 duration-300 overflow-hidden rounded-2xl block"
                >
                  <div className="overflow-hidden relative cursor-pointer group-hover/resumeList:bg-slate-50 duration-300 rounded-xl aspect-[3/3.5]">
                    <Draggable
                      className="absolute cursor-pointer top-0 left-1/2 group-hover/resumeList:bg-slate-50 duration-300 overflow-hidden -translate-x-1/2 origin-top scale-75 p-0"
                      form={form as any}
                    />
                  </div>
                </Link>
              </motion.div>
            );
          })}
      </div>
    </div>
  );
}
