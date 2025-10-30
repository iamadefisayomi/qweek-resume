import * as yup from "yup";

export const contactFormSchema = yup.object({
  firstName: yup.string().required("First Name is required"),
  lastName: yup.string().required("Last Name is required"),
  jobTitle: yup.string().required("Job title is required"),
  company: yup.string().optional().default(null),
  message: yup.string().required("Your message is required"),
  email: yup.string().email("Invalid email format").required("Email is required"),
  phone: yup.string().optional(),
  conscent: yup.boolean().oneOf([true], "We need your consent").default(false),
  getNews: yup.boolean().required().default(false),
});

export type ContactSchemaType = yup.InferType<typeof contactFormSchema>;