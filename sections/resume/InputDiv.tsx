"use client";

import { cn } from "@/lib/utils";
import { Trash2 } from "lucide-react";
import React, {
  HTMLProps,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import usePageSettings from "@/contexts/usePageSettings";
import { ShowToolTip } from "@/components/showTooTip";

interface InputDivProps
  extends Omit<HTMLProps<HTMLSpanElement>, "onChange" | "value"> {
  value?: string;
  onChange?: (newValue: string) => void;
  className?: string;
  icon?: ReactNode;
  handleDelete?: () => void;
  placeholder?: string;
  component?: ReactNode;
}

const InputDiv: React.FC<InputDivProps> = ({
  value = "",
  onChange,
  icon,
  className,
  placeholder,
  handleDelete,
  component,
  ...props
}) => {
  const spanRef = useRef<HTMLSpanElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const {preview} = usePageSettings()

  // Keep DOM text in sync when external value changes
  useEffect(() => {
    if (spanRef.current && value !== spanRef.current.innerText) {
      spanRef.current.innerText = value;
    }
  }, [value]);

  const handleInput = useCallback(
    (event: React.FormEvent<HTMLSpanElement>) => {
      onChange?.(event.currentTarget.innerText);
    },
    [onChange]
  );

  const handleBlur = () => setIsFocused(false);

  // Click outside → blur
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (spanRef.current && !spanRef.current.contains(event.target as Node)) {
        handleBlur();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isEmpty = !value || value.trim() === "";

  return (
    <>
      {preview ? (
        <div className="flex items-center gap-2">
          {icon || null}
          <span
            className={cn(
              "cursor-default outline-none text-xs font-medium",
              className
            )}
          >
            {value}
          </span>
        </div>
      ) : (
          <ShowToolTip title={placeholder!}>
            <div
              className={cn("flex p-2 relative items-center gap-1 hover:bg-slate-50 group/inputDiv", isFocused && 'bg-slate-50')}
              style={{ borderRadius: "8px" }}
            >
              {icon || null}
                <>
                 <span
                    ref={spanRef}
                    contentEditable
                    spellCheck={false}
                    onInput={handleInput}
                    onFocus={() => setIsFocused(true)}
                    onBlur={handleBlur}
                    className={cn(
                      "dark:focus:bg-muted cursor-pointer focus:text-muted-foreground w-fit outline-none text-xs font-medium",
                      className
                    )}
                    {...props}
                  />
                  
                  {isEmpty && (
                    <p
                      className={cn("cursor-pointer w-full text-muted-foreground text-xs font-medium", className)}
                      onClick={() => spanRef.current?.focus()}
                    >
                      {placeholder}
                    </p>
                  )}
                </>

              {component}

              {handleDelete && (
                <AlertDialog>
                  <AlertDialogTrigger asChild className="p-0">
                    <button className="p-0">
                      <Trash2
                        className={cn(
                          "w-3 text-transparent group-hover/inputDiv:text-red-500",
                          isFocused && "text-red-500"
                        )}
                      />
                    </button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle className="text-sm font-semibold">
                        Are you absolutely sure?
                      </AlertDialogTitle>
                      <AlertDialogDescription className="text-[11px] text-gray-600">
                        This action cannot be undone. <br /> This will be
                        permanently deleted and removed from your data.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={handleDelete}>
                        Continue
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              )}
            </div>
          </ShowToolTip>
      )}
    </>
  );
};

export default InputDiv;
