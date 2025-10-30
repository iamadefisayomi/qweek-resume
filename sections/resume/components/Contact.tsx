import { Controller, FormProviderProps } from "react-hook-form";
import InputDiv from "../InputDiv";
import { Linkedin, Mail, MapPin, Phone } from "lucide-react";

export default function Contact({ form}: { form: FormProviderProps}) {

    return (
        <div className="w-full flex flex-col items-center gap-1 ">
            <div className="w-full flex items-center justify-center gap-1 ">
              <Controller
                name="contact.name"
                control={form.control}
                render={({ field: {value, onChange}}) => (
                  <InputDiv
                    value={value!}
                    onChange={onChange}
                    className="scroll-m-20  text-5xl text-center font-semibold capitalize tracking-tight w-fit "
                    type="text"
                    placeholder="Full Name"
                  />
                )}
              />
              <p>/</p>

              <Controller
                name="contact.profession"
                control={form.control}
                render={({ field: {value, onChange} }) => (
                  <InputDiv
                    value={value!}
                    onChange={onChange}
                    className="text-xs text-center font-medium capitalize tracking-tight w-fit "
                    type="text"
                    placeholder="Profession"
                  />
                )}
              />
            </div>

            <div className="w-full flex items-center flex-col md:flex-row justify-center gap-2 md:gap-4">
                <Controller
                  name="contact.phone"
                  control={form.control}
                  render={({ field: {value, onChange} }) => (
                    <InputDiv
                      value={value!}
                      onChange={onChange}
                      type="tel"
                      placeholder="+234-123-345-432"
                      icon={<Phone className="w-4" />}
                      
                    />
                  )}
                />

                <Controller
                  name="contact.email"
                  control={form.control}
                  render={({ field: {value, onChange} }) => (
                    <InputDiv
                      value={value!}
                      onChange={onChange}
                      type="email"
                      placeholder="my@email.com"
                      icon={<Mail className="w-4" />}
                    />
                  )}
                />

                <Controller
                  name="contact.linkedIn"
                  control={form.control}
                  render={({ field: {value, onChange} }) => (
                    <InputDiv
                      value={value!}
                      onChange={onChange}
                      placeholder="@linkedin.com"
                      type="text"
                      icon={<Linkedin className="w-4" />}
                    />
                  )}
                />
              </div>

              <Controller
                name="contact.address"
                control={form.control}
                render={({ field: {value, onChange} }) => (
                  <InputDiv
                    value={value!}
                    onChange={onChange}
                    className=" w-fit "
                    type="text"
                    placeholder="address, city, state, country."
                    icon={<MapPin className="w-4" />}
                  />
                )}
              />
        </div>
    );
}
