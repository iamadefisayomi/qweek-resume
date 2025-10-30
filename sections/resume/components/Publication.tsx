import { Controller, FormProviderProps, useFieldArray } from "react-hook-form";
import InputDiv from "../InputDiv";
import { Button } from "@/components/ui/button";
import { DiamondMinus, Plus, Trash2 } from "lucide-react";
import dayjs from "dayjs";

export default function Publications ({ form, preview=false }: { form: FormProviderProps, preview?: boolean }) {

  const {fields, append, remove} = useFieldArray({
    control: form.control,
    name: 'publications',
  })
  const handleAddHobby = () => {
    append({
      title: '',
      publisher: '',
      publicationDate: new Date(),
      link: '',
    })
  };

  return (
    <div className="w-full flex flex-col items-start gap-3 group/publications">

      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-10 ">
        {fields && fields.length > 0 && fields.map((_, index: number) => (
            <Publication key={_.id} index={index} form={form} preview={preview} handleDelete={() => remove(index)} />
        ))}

        {!preview &&
        <Button
          size="icon"
          onClick={handleAddHobby}
          className="bg-transparent rounded-full group-hover/publications:bg-primary duration-300"
        >
          <Plus className="w-4" />
        </Button>}
      </div>
    </div>
  );
}


const Publication = ({ form, index, handleDelete, preview=false }: { form: FormProviderProps, index: number, handleDelete?: () => void, preview?: boolean }) => {
  return (
    <div className="w-full flex flex-col items-start">
       <Controller
          name={`publications.${index}.title`}
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <InputDiv
              value={value}
              onChange={onChange}
              placeholder="Title"
              className="text-xs font-semibold capitalize"
              type="text"
              handleDelete={handleDelete}
              
            />
            )}
          />

      <div className="w-full flex items-center gap-1 flex-wrap">
        <Controller
          name={`publications.${index}.publisher`}
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <InputDiv
              value={value}
              onChange={onChange}
              placeholder="publisher"
              className="text-[11px] font-medium capitalize"
              type="text"
              
            />
            )}
          />
          {"|"}
           <Controller
            name={`publications.${index}.publicationDate`}
            control={form.control}
            render={({ field: { onChange, value } }) => (
              <input
                value={value ? dayjs(value).format("YYYY-MM-DD") : ''}
                onChange={onChange}
                placeholder="Publication Date"
                className="text-[11px] capitalize"
                type="date"
                readOnly={preview}
              />
              )}
            />
      </div>
        <Controller
          name={`publications.${index}.link`}
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <InputDiv
              value={value}
              onChange={onChange}
              placeholder="Publication link"
              className="text-[11px] font-medium lowercase"
              type="text"
              
            />
            )}
          />
    </div>
  )
}