"use client"

import { useMemo } from 'react';
import SortableList, { SortableItem, SortableKnob } from 'react-easy-sort';
import { GripVertical } from 'lucide-react';
import { fonts } from '@/components/Fonts';
import { cn } from '@/lib/utils';
import { ResumeComponentsList } from '.';
import { FormProviderProps } from 'react-hook-form';
import { ResumeType } from '../formSchema';
import { usePathname } from 'next/navigation';
import DeleteComponent from './DeleteComponent';
import usePageSettings from '@/contexts/usePageSettings';

// helper replacement for array-move
function arrayMoveImmutable<T>(arr: T[], fromIndex: number, toIndex: number): T[] {
  const newArr = [...arr];
  const [movedItem] = newArr.splice(fromIndex, 1);
  newArr.splice(toIndex, 0, movedItem);
  return newArr;
}

export default function Draggable({ 
  form, 
  resume, 
  userFont, 
  userResumeList, 
  className, 
  onClick 
}: { 
  form?: FormProviderProps,
  resume?: ResumeType, 
  userResumeList?: string[], 
  userFont?: string, 
  className?: string, 
  onClick?: any 
}) {
  const pathname = usePathname();
  const { setResumeList, resumeList, selectedFont, preview } = usePageSettings();

  const onSortEnd = (oldIndex: number, newIndex: number) => {
    const updatedItems = arrayMoveImmutable(userResumeList || resumeList, oldIndex, newIndex);
    setResumeList(updatedItems);
  };

  const selectedFontClass = useMemo(() => {
    const font = fonts.find((f) => f.label === (userFont || selectedFont));
    return font?.className ?? "";
  }, [userFont, selectedFont]);

  const resumeComponents = useMemo(
    () => ResumeComponentsList({ form, preview }),
    [resumeList, pathname]
  );

  return (
    <div
      id="resume_container"
      onClick={onClick}
      className={cn('w-full p-5 bg-background dark:bg-zinc-900', className)}
    >
      <SortableList
        onSortEnd={onSortEnd}
        className={cn(selectedFontClass, "list w-full")}
        draggedItemClassName={cn(selectedFontClass, 'dragged bg-background/80')}
        lockAxis="y"
        allowDrag={!preview}
      >
        <div className="w-full flex flex-col gap-4 ">
          {(userResumeList || resumeList).map((item, index) => {
            const component = resumeComponents.find((comp) => comp.label === item);
            return (
              <SortableItem key={index}>
                <div className="flex flex-col group/drag-knob">
                  {!preview && (
                    <div className="w-full flex items-center justify-between py-1 group-hover/drag-knob:text-muted-foreground text-transparent">
                      <SortableKnob>
                        <GripVertical className="w-5 cursor-move duration-200" />
                      </SortableKnob>
                      <span>
                        <DeleteComponent label={item} index={index} />
                      </span>
                    </div>
                  )}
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
              </SortableItem>
            );
          })}
        </div>
      </SortableList>
    </div>
  );
}
