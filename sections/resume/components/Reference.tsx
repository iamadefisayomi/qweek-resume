import { Controller, FormProviderProps, useFieldArray, useForm } from "react-hook-form";
import InputDiv from "../InputDiv";
import { Button } from "@/components/ui/button";
import { DiamondMinus, Mail, Phone, Plus, Trash2 } from "lucide-react";

export default function Reference({ form, preview=false }: { form: FormProviderProps, preview?: boolean }) {
  const { fields, remove, append } = useFieldArray({
    name: 'references',
    control: form.control,
  });

  const handleAddRef = () => {
    append({
      name: "",
      relationship: '',
      email: '',
      phone: '',
      company: '',
      position: '',
    })
  };

  return (
    <div className="w-full flex flex-col items-center gap-4 group/references">
    

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full">
        {fields && fields.length > 0 && fields.map((field, index: number) => (
            <SingleReference 
              form={form} 
              index={index} 
              handleDelete={() => remove(index)}
              preview={preview}
            />
        ))}
        
        {!preview &&
        <Button onClick={handleAddRef} size="icon" className="bg-transparent rounded-full group-hover/references:bg-primary duration-300">
          <Plus className="w-4" />
        </Button>}
      </div>
    </div>
  );
}

const SingleReference = ({ form, index, handleDelete, preview }: { form: FormProviderProps, index: number, handleDelete: () => void, preview?: boolean }) => {
  return (
    <div className="w-fit flex flex-col items-start relative group">
      <Controller
        name={`references.${index}.name`}
        control={form.control}
        render={({ field: { onChange, value } }) => (
          <InputDiv
            value={value}
            onChange={onChange}
            className="font-bold text-sm capitalize"
            type="text"
            placeholder="Referer full name"
            handleDelete={handleDelete}
            
          />
        )}
      />

      <div className="flex items-center gap-1">
        <Controller
          name={`references.${index}.company`}
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <InputDiv
              value={value}
              onChange={onChange}
              className="capitalize font-semibold"
              type="text"
              placeholder="Referer Company"
              
            />
          )}
        />
        <p className="text-xs">/</p>
        <Controller
          name={`references.${index}.position`}
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <InputDiv
              value={value}
              onChange={onChange}
              className="capitalize"
              type="text"
              placeholder="Referer Position"
              
            />
          )}
        />
      </div>

      <Controller
        name={`references.${index}.phone`}
        control={form.control}
        render={({ field: { onChange, value } }) => (
            <InputDiv
              value={value}
              icon={<Phone className="w-4" />}
              onChange={onChange}
              className="text-[11px] max-w-sm"
              type="tel"
              placeholder="+234-432-4543-432"
              
            />
        )}
      />

      <Controller
        name={`references.${index}.email`}
        control={form.control}
        render={({ field: { onChange, value } }) => (
            <InputDiv
              icon={<Mail className="w-4" />}
              value={value}
              onChange={onChange}
              placeholder="reference@email.com"
              className="text-[11px] max-w-sm"
              type="email"
              
            />
        )}
      />
    </div>
  );
};

