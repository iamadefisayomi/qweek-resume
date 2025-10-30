import { Controller, FormProviderProps, useFieldArray } from "react-hook-form";
import InputDiv from "../InputDiv";
import { Button } from "@/components/ui/button";
import { DiamondMinus, Plus, Trash2 } from "lucide-react";
import dayjs from "dayjs";
import { cn } from "@/lib/utils";

export default function Certifications ({ form, preview=false }: { form: FormProviderProps, preview?: boolean }) {

  const {fields, append, remove} = useFieldArray({
    control: form.control,
    name: 'certifications',
  })
  const handleAddHobby = () => {
    append({
        certificationName: '',
        issuingOrganization: '',
        issueDate: new Date(),
        expirationDate: new Date(),
        credentialID: '',
        credentialURL: ''
    })
  };

  return (
    <div className="w-full flex flex-col items-start gap-3 group/certifications">

      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-10 ">
        {fields && fields.length > 0 && fields.map((_, index: number) => (
            <Certificate key={_.id} index={index} form={form} preview={preview} handleDelete={() => remove(index)} />
        ))}

        {!preview && 
        <Button
          size="icon"
          onClick={handleAddHobby}
          className="bg-transparent rounded-full group-hover/certifications:bg-primary duration-300"
        >
          <Plus className="w-4" />
        </Button>}
      </div>
    </div>
  );
}


const Certificate = ({ form, index, handleDelete, preview=false }: { form: FormProviderProps, index: number, handleDelete: () => void, preview?: boolean }) => {
  return (
    <div className="w-full flex flex-col items-start">
       <Controller
          name={`certifications.${index}.certificationName`}
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <InputDiv
              value={value}
              onChange={onChange}
              placeholder="certificate name"
              className="text-xs font-semibold capitalize"
              type="text"
              
              handleDelete={handleDelete}
            />
            )}
          />

        <div className="w-full flex items-center gap-1 flex-wrap">
            <Controller
            name={`certifications.${index}.issuingOrganization`}
            control={form.control}
            render={({ field: { onChange, value } }) => (
                <InputDiv
                    value={value}
                    onChange={onChange}
                    placeholder="Issuing Organization"
                    className="text-[11px] font-medium"
                    type="text"
                    
                />
                )}
            />
            <p className="text-xs"> - </p>
            <Controller
                name={`certifications.${index}.credentialID`}
                control={form.control}
                render={({ field: { onChange, value } }) => (
                <InputDiv
                    value={value}
                    onChange={onChange}
                    placeholder="Certificate ID"
                    className="text-[11px]"
                    type="text"
                    
                  />
                )}
                />
        </div>

      <div className={cn("flex items-center gap-1 ", preview ? 'pl-0' : 'pl-2')}>
        <Controller
          name={`certifications.${index}.issueDate`}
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
            name={`certifications.${index}.expirationDate`}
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
          name={`certifications.${index}.credentialURL`}
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <InputDiv
              value={value}
              onChange={onChange}
              placeholder="Certificate URL"
              className="text-[11px]  font-medium lowercase"
              type="text"
              
            />
            )}
          />
    </div>
  )
}