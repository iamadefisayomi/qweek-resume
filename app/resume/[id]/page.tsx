import { ResumeType } from "@/sections/resume/formSchema";
import SignleResume from "./singleResume";
import { getResumeById } from "@/actions/resume";
import ResumeLayout from "@/sections/layout/header/ResumLayout";
import { currUser } from "@/actions/auth";

type Props = {
    params: Promise<{ id: string }>;
  };

async function fetchResume(id: string): Promise<ResumeType | null> {
  try {
    const response = await getResumeById(id);
    return response?.data as ResumeType;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const resume = await fetchResume(id);

  return {
    title:`Editing / ${ resume && resume.contact && resume.contact.jobTitle && resume.contact.jobTitle.replaceAll(" ", '-')}`,
  };
}


export default async function SignResumePage ({ params }: Props) {
    const { id } = await params;
    const resume = await fetchResume(id) as ResumeType & {id: string, userId: string}
    const user = await (await currUser()).data as any
    return (
      <ResumeLayout>
        <SignleResume resume={resume} user={user} />
      </ResumeLayout>
    )
}
