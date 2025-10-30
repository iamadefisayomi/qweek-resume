"use client"

import { useEffect, useMemo } from 'react';
import { fonts } from '@/components/Fonts';
import { cn } from '@/lib/utils';
import { ResumeComponentsList } from '.';
import { FormProviderProps } from 'react-hook-form';
import { ResumeType } from '../formSchema';
import { usePathname } from 'next/navigation';
import usePageSettings from '@/contexts/usePageSettings';


export default function PreviewResume ({ 
  form, 
  className, 
  onClick 
}: { 
  form?: FormProviderProps,
  resume?: ResumeType, 
  className?: string, 
  onClick?: any 
}) {
  const pathname = usePathname();
  const { resumeList, selectedFont, preview, setPreview } = usePageSettings();

  const selectedFontClass = useMemo(() => {
    const font = fonts.find((f) => f.label === (selectedFont));
    return font?.className ?? "";
  }, [selectedFont]);

  const resumeComponents = useMemo(
    () => ResumeComponentsList({ form, preview }),
    [resumeList, pathname]
  );

  useEffect(() => {
    setPreview(true)
  }, [pathname])

  return (
    <div
      id="resume_container"
      onClick={onClick}
      className={cn('w-full p-5 bg-background dark:bg-zinc-900', className, selectedFontClass)}
    >
        <div className="w-full flex flex-col gap-4 ">
          {(resumeList).map((item, index) => {
            const component = resumeComponents.find((comp) => comp.label === item);
            return (
                <div key={index} className="flex flex-col group/drag-knob">
                  <div
                    className={cn(
                      "flex-1 w-full dark:border-muted-foreground border-b pb-4",
                      index === 0 ? 'border-b-[4px]' : 'border-b'
                    )}
                    style={{ borderColor: 'currentColor' }}
                  >
                    <div className="flex items-center w-full">
                      <h2 className={cn("text-lg font-semibold text-center capitalize cursor-default")}>
                        {component?.showLabel && component?.label}
                      </h2>
                    </div>
                    {component?.component}
                  </div>
                </div>
            );
          })}
        </div>
    </div>
  );
}
