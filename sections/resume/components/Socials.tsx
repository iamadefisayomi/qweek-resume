import { Controller, FormProviderProps, useFieldArray } from "react-hook-form";
import InputDiv from "../InputDiv";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { cn } from "@/lib/utils";
import { _socialMediaPlatforms } from "@/_dummyData/sample";

export default function Socials({ form, preview=false }: { form: FormProviderProps, preview?: boolean }) {
  
  const {fields, append, remove} = useFieldArray({
    control: form.control,
    name: 'socials'
  })

  const handleAddLang = () => {
    append({platform: 'linkedin', link: ''})
  }

  return (
    <div className="w-full flex flex-col items-center gap-4 group/socials">

      <div className="md:grid md:grid-cols-2 md:gap-4 flex items-center justify-start gap-3 flex-wrap w-full">
        {fields &&
          fields.length > 0 &&
          fields.map((_, index: number) => (
            <SingleSocial 
              key={_.id} 
              form={form} 
              index={index}
              deleteSocial={() => remove(index)}
              preview={preview}
            />
          ))}
        
        {!preview && 
        <Button onClick={handleAddLang} size='icon' className={'bg-transparent rounded-full group-hover/socials:bg-primary duration-300'}>
            <Plus className="w-4" />
        </Button>}
      </div>
    </div>
  );
}

const SingleSocial = ({
  form,
  index,
  deleteSocial,
  preview=false
}: {
  form: FormProviderProps;
  index: number;
  deleteSocial?: any,
  preview?: boolean;
}) => {

  return (
    <div className="flex items-center gap-1 border">
      <Controller
        name={`socials.${index}.platform`} // Adjusted to match form structure
        control={form.control}
        render={({ field: { onChange, value } }) => (
          <Menubar className="h-fit p-0 border-none shadow-none bg-transparent">
            <MenubarMenu>
              <MenubarTrigger className="text-xs capitalize font-semibold flex w-full px-1 items-center border-none h-7">
                {value || "Platform"}
              </MenubarTrigger>

              {!preview &&
              <MenubarContent>
                {_socialMediaPlatforms.map((platform, idx) => (
                  <MenubarItem
                    disabled={value?.toLowerCase() === platform.label.toLowerCase()}
                    onClick={() => onChange(platform.label)}
                    key={idx}
                    className={cn(
                      "text-[11px] capitalize font-medium",
                      value?.toLowerCase() === platform.label.toLowerCase() &&
                        "bg-slate-100"
                    )}
                  >
                    {platform.label}
                  </MenubarItem>
                ))}
              </MenubarContent>}
            </MenubarMenu>
          </Menubar>
        )}
      />
      {"|"}
      <Controller
        name={`socials.${index}.link`} // Adjusted to match form structure
        control={form.control}
        render={({ field: { onChange, value } }) => (
          <InputDiv
            value={value}
            onChange={onChange}
            className="lowercase font-medium text-[11px]"
            placeholder="https://link-to-social.com"
            type="string"
            handleDelete={deleteSocial}
            
          />
        )}
      />
    </div>
  );
};