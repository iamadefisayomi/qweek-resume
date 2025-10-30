import { Controller, FormProviderProps, useFieldArray } from "react-hook-form";
import InputDiv from "../InputDiv";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function Hobbies({ form, preview=false }: { form: FormProviderProps, preview?: boolean }) {

  const {fields, append, remove} = useFieldArray({
    control: form.control,
    name: 'hobbies',
  })
  const handleAddHobby = () => {
    append({hobby: ''})
  };

  return (
    <div className="w-full flex flex-col items-start gap-3 group/hobbies">

      <div className="w-full flex items-center justify-start gap-2 md:gap-3 flex-wrap">
        {fields && fields.length > 0 && fields.map((_, index: number) => (
          <Controller
            key={_.id}
            name={`hobbies.${index}.hobby`}
            control={form.control}
            render={({ field: { onChange, value } }) => (
                <InputDiv
                  value={value}
                  onChange={onChange}
                  className="text-xs capitalize font-medium"
                  placeholder="new hobby"
                  type="text"
                  handleDelete={() => remove(index)}
                  
                />
            )}
          />
        ))}
        {!preview &&
        <Button
          size="icon"
          onClick={handleAddHobby}
          className="bg-transparent rounded-full group-hover/hobbies:bg-primary duration-300"
        >
          <Plus className="w-4" />
        </Button>}
      </div>
    </div>
  );
}
