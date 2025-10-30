"use client"

import { useEffect, useCallback, useMemo } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import resumeSchema, { ResumeType } from "@/sections/resume/formSchema";
import { cn } from "@/lib/utils";
import _ from "lodash";
import * as yup from "yup";
import useResumeStore from "@/contexts/useResumeStore";
import { notFound, usePathname } from "next/navigation";
import usePageSettings from "@/contexts/usePageSettings";
import { User } from "firebase/auth";
import PreviewResume from "@/sections/resume/components/PreviewResume";
import Draggable from "@/sections/resume/components/Draggable";

export default function SingleResume({
  resume,
  user,
}: {
  resume: ResumeType & { id: string; userId: string };
  user: User | null;
}) {

  if (!resume) {
    return notFound();
  }

  const { updateResume, clearLocalStorage } = useResumeStore();
  const { setPreview } = usePageSettings();
  const pathname = usePathname()

  // -------------------------------------------
  const form = useForm<yup.InferType<typeof resumeSchema>>({
    resolver: yupResolver(resumeSchema as any),
    defaultValues: resume as ResumeType,
  });

  const debouncedUpdateResume = useCallback(
    _.debounce((updatedValues: ResumeType) => {
      updateResume(updatedValues, resume.id);
    }, 300),
    [updateResume, resume.id]
  );

  useEffect(() => {
    const subscription = form.watch((updatedValues) => {
      debouncedUpdateResume(updatedValues as ResumeType);
    });
    return () => subscription.unsubscribe();
  }, [debouncedUpdateResume, form]);
  // -------------------------------------------

  useEffect(() => {
    if (!user) {
      clearLocalStorage();
    }
  }, [user, clearLocalStorage]);

  

  useEffect(() => {
    setPreview(!user);
  }, [user, setPreview]);

  const DraggableMemo = useMemo(
    () => (
      <FormProvider {...form}>
        {
          user ? <Draggable form={form as any} /> : <PreviewResume form={form as any} />
        }
      </FormProvider>
    ),
    [form, user, pathname]
  );

  return <div className={cn("w-full max-w-5xl mx-auto py-10 px-4")}>{DraggableMemo}</div>;
}
