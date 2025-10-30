import { Controller, FormProviderProps, useFieldArray, useForm } from "react-hook-form";
import InputDiv from "../InputDiv";
import dayjs from "dayjs";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Asterisk, DiamondMinus, Trash2, Plus } from "lucide-react";
import * as yup from 'yup';
import { yupResolver } from "@hookform/resolvers/yup";
import { singleExperienceSchema } from "../formSchema";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

export default function Experience({ form, preview=false }: { form: FormProviderProps, preview?: boolean }) {
  const { fields, remove, append, update } = useFieldArray({
    name: 'experience',
    control: form.control,
  });

  const handleAddExperience = (data: any) => {
    append(data);
  };
  const handleAddAchievement = (index: number, data: any) => {
    update(index, data)
  }

  return (
    <div className="w-full flex flex-col items-center gap-4 group/experiences">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full">
        {fields && fields.length > 0 && fields.map((field, index: number) => (
            <SingleExperience
              // handleAddAchievement={handleAddAchievement}
              form={form}
              index={index}
              handleDelete={() => remove(index)}
              preview={preview}
            />
        ))}
        {!preview && <AddExperience handleAddExperience={handleAddExperience} form={form} />}
      </div>
    </div>
  );
}


const SingleExperience = ({ form, index, handleDelete, preview=false }: { form: FormProviderProps, index: number, handleDelete?: any, preview?: boolean }) => {
  return (
    <div className="w-full flex flex-col gap-1 items-start relative group/experience">
      <div className="flex items-center">
        <Controller
          name={`experience.${index}.company`}
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <InputDiv
              value={value}
              onChange={onChange}
              className="uppercase font-bold text-xs"
              placeholder="Company"
              type="text"
              
            />
          )}
        />
        <p className="text-xs">/</p>
        <Controller
          name={`experience.${index}.role`}
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <InputDiv
              value={value}
              onChange={onChange}
              placeholder="role"
              className="capitalize font-medium text-xs text-gray-600"
              type="text"
              handleDelete={handleDelete}
              
            />
          )}
        />
      </div>

      <div className="flex items-center gap-1 pl-2">
        <Controller
          name={`experience.${index}.startDate`}
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <input
              value={value ? dayjs(value).format("YYYY-MM-DD") : ''}
              onChange={onChange}
              className="capitalize border-muted font-bold outline-none text-xs"
              type="date"
              readOnly={preview}
            />
          )}
        />
        <p className="text-xs">/</p>
        {form.getValues(`experience.${index}.isCurrent`) ? (
          <span className="text-[11px] font-medium lowercase">present</span>
        ) : (
          <Controller
            name={`experience.${index}.endDate`}
            control={form.control}
            render={({ field: { onChange, value } }) => (
              <input
                value={value ? dayjs(value).format("YYYY-MM-DD") : ''}
                onChange={onChange}
                className="capitalize border-muted font-bold outline-none text-xs"
                type="date"
                readOnly={preview}
              />
            )}
          />
        )}
      </div>

      <Controller
        name={`experience.${index}.responsibilities`}
        control={form.control}
        render={({ field: { onChange, value } }) => (
          <InputDiv
            value={value}
            onChange={onChange}
            placeholder="Responsibility"
            className="text-[11px] text-muted-foreground"
            type="text"
            
          />
        )}
      />

      {/* <Controller
        name={`experience.${index}.achievements`}
        control={form.control}
        render={({ field: { onChange, value } }) => (
          <ul className="w-full flex flex-col gap-2">
            {Array.isArray(value) && value.map((ach, achIndex) => (
              <div className="flex items-start gap-1" key={achIndex}>
                <Asterisk className="w-4" />
                <li className="w-full flex gap-3 list-disc items-center justify-between group">
                  <InputDiv
                    value={ach}
                    placeholder="achievements"
                    onChange={(e) => {
                      const updatedAchievements = [...value];
                      // updatedAchievements[achIndex] = e.target.value;
                      onChange(updatedAchievements);
                    }}
                    className="text-[11px] font-medium"
                    type="text"
                  />
                  <Trash2
                    onClick={() => {
                      const updatedAchievements = value.filter((_, index) => index !== achIndex);
                      onChange(updatedAchievements);
                    }}
                    className="cursor-pointer text-red-500 w-4 hidden group-hover:block"
                  />
                </li>
              </div>
            ))}

            <Plus
              onClick={handleAddAchievement}
              className="w-4 group-hover:flex hidden cursor-pointer"
            />
          </ul>
        )}
      /> */}
    </div>
  );
}

type ExperienceFormInputs = yup.InferType<typeof singleExperienceSchema>;

function AddExperience({ form, handleAddExperience }: { form: FormProviderProps, handleAddExperience: (data: ExperienceFormInputs) => void }) {
  const [open, setOpen] = useState(false);

  const { handleSubmit, control, reset, watch } = useForm<ExperienceFormInputs>({
    resolver: yupResolver(singleExperienceSchema),
    defaultValues: {},
  });

  const onSubmit = (data: ExperienceFormInputs) => {
    handleAddExperience(data);
    reset();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="icon" className="bg-transparent rounded-full group-hover/experiences:bg-primary duration-300">
          <Plus className="w-4" />
        </Button>
      </DialogTrigger>

      <DialogContent className="w-full p-4 max-w-lg flex flex-col gap-2">
        <div className="text-lg capitalize py-2 pb-4 font-bold">Add Experience</div>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="company">Company</Label>
            <Controller
              name="company"
              control={control}
              render={({ field }) => <Input {...field} placeholder="Company" />}
            />
          </div>

          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="role">Role</Label>
            <Controller
              name="role"
              control={control}
              render={({ field }) => <Input {...field} placeholder="Role" />}
            />
          </div>

          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="responsibilities">Responsibilities</Label>
            <Controller
              name="responsibilities"
              control={control}
              render={({ field }) => <Textarea rows={3} {...field} placeholder="Responsibilities" />}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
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
                    disabled={watch('isCurrent')}
                    value={field.value ? dayjs(field.value).format("YYYY-MM-DD") : ''}
                    placeholder="End Date"
                  />
                )}
              />
            </div>
          </div>

          {/* <div className="w-full flex items-center gap-2">
            <Controller
              name="isCurrent"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  id="isCurrent"
                  checked={field.value || false}
                  onChange={(e) => field.onChange(e.target.checked)}
                  type="checkbox"
                />
              )}
            />
            <Label htmlFor="isCurrent">Currently work here</Label>
          </div> */}

          {/* <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="achievements">
                Achievements <span className="text-[11px] text-muted-foreground">{"(separate with a new line.)"}</span>
              </Label>
              <Controller
                name="achievements"
                control={control}
                render={({ field }) => (
                  <Textarea
                    {...field}
                    value={Array.isArray(field.value) ? field.value.join('\n').replace(/\n\s*\n/g, '') : ''} // Join array items with new lines
                    onChange={(e) =>
                      field.onChange(
                        e.target.value
                          .split('\n')
                      )
                    }
                    rows={5}
                    placeholder="Achievements"
                  />
                )}
              />
            </div> */}

          <div className="flex justify-end gap-4">
            <Button variant="outline" type="button" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit">Add</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
