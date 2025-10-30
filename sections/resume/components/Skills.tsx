import { Controller, FormProviderProps, useFieldArray, useForm } from "react-hook-form";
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
import { _proficiency } from "@/_dummyData/sample";

export default function Skills({ form, preview=false }: { form: FormProviderProps, preview?: boolean }) {

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "skills",
  });

  const handleAddSkill = () => {
    append({name: '', proficiency: 'Intermediate'})
  }

  return (
    <div className="w-full flex flex-col items-center gap-4 group/skills">

      <div className="flex items-center justify-start md:gap-6 gap-3 flex-wrap w-full">
        {fields &&
          fields.length > 0 &&
          fields.map((_, index: number) => (
            <SingleSkill
              handleDelete={() => remove(index)}
              key={_.id}
              form={form}
              index={index}
              preview={preview}
            />
          ))}
        {!preview &&
        <Button onClick={handleAddSkill} size="icon" className="bg-transparent rounded-full group-hover/skills:bg-primary duration-300">
          <Plus className="w-4" />
        </Button>}
      </div>
    </div>
  );
}

const SingleSkill = ({
  form,
  handleDelete,
  index,
  preview=false
}: {
  form: FormProviderProps;
  handleDelete: () => void;
  index: number;
  preview?: boolean
}) => {
  return (
      <Controller
        name={`skills.${index}.name`} // Adjusted to match form structure
        control={form.control}
        render={({ field: { onChange, value } }) => (
          <InputDiv
            value={value}
            onChange={onChange}
            className="capitalize font-bold text-xs"
            
            type="string"
            placeholder="new skill"
            handleDelete={handleDelete}
            component={
              <div className="flex items-center">
                <p className="text-xs">/</p>
                  <Controller
                    name={`skills.${index}.proficiency`} // Adjusted to match form structure
                    control={form.control}
                    render={({ field: { onChange, value } }) => (
                      <Menubar className="h-fit p-0 border-none shadow-none bg-transparent">
                        <MenubarMenu>
                          <MenubarTrigger className="text-[11px] capitalize flex w-full px-1 items-center border-none h-7">
                            {value || "proficiency"}
                          </MenubarTrigger>

                          {!preview &&
                          <MenubarContent>
                            {_proficiency.map((proficiency, index) => (
                              <MenubarItem
                                disabled={value?.toLowerCase() === proficiency.toLowerCase()}
                                onClick={() => onChange(proficiency)}
                                key={index}
                                className={cn(
                                  "text-xs capitalize text-muted-foreground",
                                  value?.toLowerCase() === proficiency.toLowerCase() && "bg-slate-100"
                                )}
                              >
                                {proficiency}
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