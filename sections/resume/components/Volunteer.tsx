import { Controller, FormProviderProps, useFieldArray } from "react-hook-form";
import InputDiv from "../InputDiv";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import dayjs from "dayjs";
import { cn } from "@/lib/utils";

export default function Volunteers ({ form, preview=false }: { form: FormProviderProps, preview?: boolean }) {

  const {fields, append, remove} = useFieldArray({
    control: form.control,
    name: 'volunteerExperience',
  })
  const handleAddHobby = () => {
    append({
        organization: '',
        role: '',
        startDate: new Date(),
        endDate: new Date(),
        responsibilities: '',
    })
  };

  return (
    <div className="w-full flex flex-col items-start gap-3 group/volunteers">

      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-10 ">
        {fields && fields.length > 0 && fields.map((_, index: number) => (
            <Volunteer key={_.id} index={index} form={form} preview={preview} handleDelete={() => remove(index)} />
        ))}

        {!preview && 
        <Button
          size="icon"
          onClick={handleAddHobby}
          className="bg-transparent rounded-full group-hover/volunteers:bg-primary duration-300"
        >
          <Plus className="w-4" />
        </Button>}
      </div>
    </div>
  );
}


const Volunteer = ({ form, index, preview=false, handleDelete }: { form: FormProviderProps, index: number, preview?: boolean, handleDelete?: () => void }) => {
  return (
    <div className="w-full flex flex-col items-start">
       <Controller
          name={`volunteerExperience.${index}.organization`}
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <InputDiv
              value={value}
              onChange={onChange}
              placeholder="organization name"
              className="text-xs font-semibold capitalize"
              type="text"
              
              handleDelete={handleDelete}
            />
            )}
          />

        <Controller
            name={`volunteerExperience.${index}.role`}
            control={form.control}
            render={({ field: { onChange, value } }) => (
            <InputDiv
                value={value}
                onChange={onChange}
                placeholder="Role"
                className="text-xs"
                type="text"
                
                />
            )}
            />

      <div className={cn("flex items-center gap-1 ", preview ? 'pl-0' : 'pl-2')}>
        <Controller
          name={`volunteerExperience.${index}.startDate`}
          control={form.control}
          render={({ field: { onChange, value } }) => (
              <input
                value={value ? dayjs(value).format("YYYY-MM-DD") : ''}
                onChange={onChange}
                className="text-[11px] font-medium"
                type="date"
                readOnly={preview}
              />
            )}
          />
          {"|"}
           <Controller
            name={`volunteerExperience.${index}.endDate`}
            control={form.control}
            render={({ field: { onChange, value } }) => (
              <input
                value={value ? dayjs(value).format("YYYY-MM-DD") : ''}
                onChange={onChange}
                className="text-[11px] font-medium"
                type="date"
                readOnly={preview}
              />
              )}
            />
      </div>
        <Controller
          name={`volunteerExperience.${index}.responsibilities`}
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <InputDiv
              value={value}
              onChange={onChange}
              placeholder="Responsibilities"
              className="text-[11px]  font-medium"
              type="text"
              
            />
            )}
          />
    </div>
  )
}