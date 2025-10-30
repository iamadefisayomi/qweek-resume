import { FormProviderProps } from "react-hook-form";
import Contact from "./Contact";
import Education from "./Education";
import Experience from "./Experience";
import Hobbies from "./Hobbies";
import Reference from "./Reference";
import Skills from "./Skills";
import Summary from "./Summary";
import Languages from "./Languages";
import Socials from "./Socials";
import Publications from "./Publication";
import Awards from "./Award";
import Certifications from "./Certifications";
import Volunteers from "./Volunteer";

type ResumeProps = {
  form?: FormProviderProps;
  preview?: boolean;
};

export function ResumeComponentsList ({form, preview}: ResumeProps) {
  return ([
    {
    label: "contact",
    showLabel: false,
    component: <Contact form={form!} />,
    },
    {
      label: "summary",
      showLabel: false,
      component: <Summary form={form!} preview={preview} />,
    },
    {
      label: "education",
      showLabel: true,
      component: <Education form={form!} preview={preview} />,
    },
    {
      label: "skills",
      showLabel: true,
      component: <Skills form={form!} preview={preview} />,
    },
    {
      label: "experience",
      showLabel: true,
      component: <Experience form={form!} preview={preview} />,
    },
    {
      label: "reference",
      showLabel: true,
      component: <Reference form={form!} preview={preview} />,
    },
    {
      label: "hobbies",
      showLabel: true,
      component: <Hobbies form={form!} preview={preview} />,
    },
    {
      label: "language",
      showLabel: true,
      component: <Languages form={form!} preview={preview} />,
    },
    {
      label: "socials",
      showLabel: true,
      component: <Socials form={form!} preview={preview} />,
    },
    {
      label: "awards",
      showLabel: true,
      component: <Awards form={form!} preview={preview} />,
    },
    {
      label: "volunteers",
      showLabel: true,
      component: <Volunteers form={form!} preview={preview} />,
    },
    {
      label: "certifications",
      showLabel: true,
      component: <Certifications form={form!} preview={preview} />,
    },
    {
      label: "publications",
      showLabel: true,
      component: <Publications form={form!} preview={preview} />,
    },
  ])
}

