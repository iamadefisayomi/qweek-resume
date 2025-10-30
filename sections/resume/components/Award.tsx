import { Controller, FormProviderProps, useFieldArray } from "react-hook-form";
import InputDiv from "../InputDiv";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import dayjs from "dayjs";

export default function Awards ({ form, preview=false }: { form: FormProviderProps, preview?: boolean }) {

  const {fields, append, remove} = useFieldArray({
    control: form.control,
    name: 'awards',
  })
  const handleAddHobby = () => {
    append({
        awardName: '',
        awardingOrganization: '',
        dateReceived: new Date(),
        description: ''
    })
  };

  return (
    <div className="w-full flex flex-col items-start gap-3 group/awards">

      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-10 ">
        {fields && fields.length > 0 && fields.map((_, index: number) => (
            <Award key={_.id} index={index} form={form} preview={preview} handleDelete={() => remove(index)} />
        ))}

        {!preview &&
        <Button
          size="icon"
          onClick={handleAddHobby}
          className="bg-transparent rounded-full group-hover/awards:bg-primary duration-300"
        >
          <Plus className="w-4" />
        </Button>}
      </div>
    </div>
  );
}


const Award = ({ form, index, preview=false, handleDelete }: { form: FormProviderProps, index: number, preview?: boolean, handleDelete?: () => void }) => {
  return (
    <div className="w-full flex flex-col items-start">
       <Controller
          name={`awards.${index}.awardName`}
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <InputDiv
              value={value}
              onChange={onChange}
              placeholder="Award Title"
              className="text-xs font-semibold capitalize"
              type="text"
              
              handleDelete={handleDelete}
            />
            )}
          />

      <div className="w-full flex items-center gap-1 flex-wrap">
        <Controller
          name={`awards.${index}.awardingOrganization`}
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <InputDiv
              value={value}
              onChange={onChange}
              placeholder="Awarding Organization"
              className="text-[11px] font-medium capitalize"
              type="text"
              
            />
            )}
          />
          {"|"}
           <Controller
            name={`awards.${index}.dateReceived`}
            control={form.control}
            render={({ field: { onChange, value } }) => (
              <input
                value={value ? dayjs(value).format("YYYY-MM-DD") : ''}
                onChange={onChange}
                className="text-[11px] capitalize"
                type="date"
                readOnly={preview}
              />
              )}
            />
      </div>
        <Controller
          name={`awards.${index}.description`}
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <InputDiv
              value={value}
              onChange={onChange}
              placeholder="Description"
              className="text-[11px] font-medium"
              type="text"
              
            />
            )}
          />
    </div>
  )
}