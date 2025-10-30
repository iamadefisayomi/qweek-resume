import { Metadata } from "next";
import Resume from "./Resume";
import RootLayout from "@/sections/layout";
import { getAllUserResume } from "@/actions/resume";


export const metadata: Metadata = {
    title: "Resumes",
    description: "Manage all your resume here",
  };
  
export default async function ResumePage() {
  const resumes = await (await getAllUserResume()).data
  return (
    <RootLayout>
      <Resume resumes={resumes as any} />
    </RootLayout>
  )
}