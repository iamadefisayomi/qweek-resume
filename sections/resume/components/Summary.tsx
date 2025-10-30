import { Controller, FormProviderProps } from "react-hook-form";
import InputDiv from "../InputDiv";

export default function Summary ({ form, preview=false }: { form: FormProviderProps, preview?: boolean }) {
    return (
        <div className="w-full flex flex-col items-center gap-2">
            <Controller
                name="contact.jobTitle"
                control={form.control}
                render={({ field: { onChange, value } }) => (
                  <InputDiv
                    value={value!}
                    onChange={onChange}
                    className="scroll-m-20 text-xl capitalize font-bold tracking-tight w-fit "
                    type="text"
                    placeholder="Job Title"
                    
                  />
                )}
              />

            <Controller
                name="contact.summary"
                control={form.control}
                render={({ field: { onChange, value } }) => (
                <InputDiv
                    value={value!}
                    onChange={onChange}
                    type="text"
                    placeholder="Job summary"
                    
                />
                )}
            />
        </div>
    );
}
