import { Controller, FormProviderProps, useForm, useFieldArray } from "react-hook-form";
import InputDiv from "../InputDiv";
import dayjs from "dayjs";
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { DiamondMinus, Plus, Trash2 } from "lucide-react";
import * as yup from 'yup';
import { yupResolver } from "@hookform/resolvers/yup";
import { singleEducationSchema } from "../formSchema";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Education ({ form, preview=false }: { form: FormProviderProps, preview?: boolean }) {
    
  const {fields, append, remove} = useFieldArray({
    name: 'education',
    control: form.control
  })
  const handleAddSchool = (data: any) => {
    append(data)
  }
    return (
        <div className="w-full flex flex-col items-center gap-4 group/educations">
          

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
              {fields && fields.length > 0 && fields.map((_, index: number) => (
                  <SingleEducation 
                    key={index} 
                    form={form} 
                    index={index}
                    handleDelete={() => remove(index)}
                    preview={preview}
                  />
              ))}
              {!preview && <AddEducation handleAddSchool={handleAddSchool} />}
          </div>
           
        </div>
    );
}


// Education item props
type EducationProps = {
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: Date;
  endDate: Date;
  grade: string;
  activities: string;
  description: string;
};
const SingleEducation = ({form, index, handleDelete, preview}: {form: FormProviderProps, index: number, handleDelete: () => void, preview?: boolean}) => {
  return (
    <div className="w-fit flex flex-col items-start gap-1">
       <Controller
          name={`education.${index}.institution`} 
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <InputDiv
              value={value}
              onChange={onChange}
              className="font-bold capitalize"
              type="text"
              placeholder="institution"
              handleDelete={handleDelete}
              
            />
          )}
        />
      <div className="flex items-center">
          <Controller
            name={`education.${index}.degree`} // Adjusted to match form structure
            control={form.control}
            render={({ field: { onChange, value } }) => (
              <InputDiv
                value={value}
                onChange={onChange}
                className="capitalize font-semibold"
                type="text"
                placeholder="degree"
                
              />
            )}
          />
          <p className="text-xs">/</p>
          <Controller
            name={`education.${index}.fieldOfStudy`} // Adjusted to match form structure
            control={form.control}
            render={({ field: { onChange, value } }) => (
              <InputDiv
                value={value}
                onChange={onChange}
                className="capitalize"
                type="text"
                placeholder="Field of study"
                
              />
            )}
          />
      </div>
      <Controller
          name={`education.${index}.description`} // Adjusted to match form structure
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <InputDiv
              value={value}
              onChange={onChange}
              className="text-[11px]  md:max-w-sm"
              type="text"
              placeholder="description"
              
            />
          )}
        />
      <div className={cn("flex items-center gap-1 ", preview ? 'pl-0' : 'pl-2')}>
          <Controller
            name={`education.${index}.startDate`} // Adjusted to match form structure
            control={form.control}
            render={({ field: { onChange, value } }) => (
              <input
                value={value ? dayjs(value).format("YYYY-MM-DD") : ''}
                onChange={onChange}
                className="capitalize border-muted font-bold bg-transparent outline-none text-xs"
                type="date"
                readOnly={preview}
              />
            )}
          />
          <p className="text-xs">-</p>
          <Controller
            name={`education.${index}.endDate`} // Adjusted to match form structure
            control={form.control}
            render={({ field: { onChange, value } }) => (
              <input
                value={value ? dayjs(value).format("YYYY-MM-DD") : ''}
                onChange={onChange}
                className="capitalize border-muted bg-transparent font-bold outline-none text-xs"
                type="date"
                readOnly={preview}
              />
            )}
          />
        </div>
    </div>
  )
}




type EducationFormInputs = yup.InferType<typeof singleEducationSchema>;

function AddEducation ({ handleAddSchool }: { handleAddSchool: any }) {

  const [open, setOpen] = useState(false)
  const { handleSubmit, control, reset } = useForm<EducationFormInputs>({
    resolver: yupResolver(singleEducationSchema),
    defaultValues: {},
  });

  const onSubmit = (data: EducationFormInputs) => {
    handleAddSchool(data as EducationProps)
    reset()
    setOpen(false)
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="icon" className="bg-transparent rounded-full group-hover/educations:bg-primary duration-300">
          <Plus className="w-4" />
        </Button>
      </DialogTrigger>

      <DialogContent className="w-full p-4 max-w-lg flex flex-col gap-2">
        <div className="text-md capitalize py-2 pb-4 font-semibold">Education</div>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="institution">Institution</Label>
            <Controller
              name="institution"
              control={control}
              render={({ field }) => <Input {...field} placeholder="Institution" />}
            />
          </div>

          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="degree">Degree</Label>
            <Controller
              name="degree"
              control={control}
              render={({ field }) => <Input {...field} placeholder="Degree" />}
            />
          </div>

          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="fieldOfStudy">Field of Study</Label>
            <Controller
              name="fieldOfStudy"
              control={control}
              render={({ field }) => <Input {...field} placeholder="Field of Study" />}
            />
          </div>

          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="startDate">Start Date</Label>
            <Controller
              name="startDate"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  value={field.value ? dayjs(field.value).format("YYYY-MM-DD") : ''}
                  type="date"
                  placeholder="Start Date"
                />
              )}
            />
          </div>

          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="endDate">End Date</Label>
            <Controller
              name="endDate"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  type="date"
                  value={field.value ? dayjs(field.value).format("YYYY-MM-DD") : ''}
                  placeholder="End Date"
                />
              )}
            />
          </div>

          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="grade">Grade</Label>
            <Controller
              name="grade"
              control={control}
              render={({ field }) => <Input {...field} placeholder="Grade" />}
            />
          </div>

          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="description">Description</Label>
            <Controller
              name="description"
              control={control}
              render={({ field }) => <Textarea rows={2} {...field} placeholder="Description" />}
            />
          </div>

          <Button type="submit" className="w-32 self-end">Add</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
