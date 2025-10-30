import { Controller, FormProviderProps, useFieldArray } from "react-hook-form";
import InputDiv from "../InputDiv";
import { Button } from "@/components/ui/button";
import { DiamondMinus, Plus, Trash2 } from "lucide-react";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { cn } from "@/lib/utils";
import { _languageProficiency } from "@/_dummyData/sample";

export default function Languages({ form, preview=false }: { form: FormProviderProps, preview?: boolean }) {
  
  const {append, remove, fields } = useFieldArray({
    control: form.control,
    name: 'languages'
  })

  const handleAddLang = () => {
    append({proficiency: 'Conversational', language: ''})
  }
  return (
    <div className="w-full flex flex-col items-center gap-4 group/languages">

      <div className="flex items-center justify-start md:gap-4 gap-3 flex-wrap w-full">
        {fields &&
          fields.length > 0 &&
          fields.map((_, index: number) => (
            <SingleLanguage 
              key={_.id} 
              form={form} 
              index={index}
              deleteLanguage={() => remove(index)}
              preview={preview}
            />
          ))}
        
        {!preview && 
        <Button onClick={handleAddLang} size='icon' className={'bg-transparent group-hover/languages:bg-primary duration-300 rounded-full'}>
            <Plus className="w-4" />
        </Button>}
      </div>
    </div>
  );
}

const SingleLanguage = ({
  form,
  index,
  deleteLanguage,
  preview=false
}: {
  form: FormProviderProps;
  index: number;
  deleteLanguage?: any;
  preview?: boolean;
}) => {

  return (
      <Controller
        name={`languages.${index}.language`} // Adjusted to match form structure
        control={form.control}
        render={({ field: { onChange, value } }) => (
          <InputDiv
            value={value}
            onChange={onChange}
            className="capitalize font-semibold text-xs"
            placeholder="new language"
            type="string"
            
            handleDelete={deleteLanguage}
            component={
              <div className="flex items-center">
                <p className="text-xs">/</p>
                  <Controller
                    name={`languages.${index}.proficiency`} // Adjusted to match form structure
                    control={form.control}
                    render={({ field: { onChange, value } }) => (
                      <Menubar className="h-fit p-0 border-none shadow-none bg-transparent">
                        <MenubarMenu>
                          <MenubarTrigger className="text-[11px] capitalize text-muted-foreground flex w-full px-1 items-center border-none h-7">
                            {value || "proficiency"}
                          </MenubarTrigger>

                          {!preview &&
                          <MenubarContent>
                            {_languageProficiency.map((_, idx) => (
                              <MenubarItem
                                disabled={value?.toLowerCase() === _.toLowerCase()}
                                onClick={() => onChange(_)}
                                key={idx}
                                className={cn(
                                  "text-xs capitalize text-muted-foreground",
                                  value?.toLowerCase() === _.toLowerCase() &&
                                    "bg-slate-100"
                                )}
                              >
                                {_}
                              </MenubarItem>
                            ))}
                          </MenubarContent>}
                        </MenubarMenu>
                      </Menubar>
                    )}
                  />
              </div>
            }
          />
        )}
      />
  );
};
