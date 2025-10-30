import {
  FileText,
  FileEdit,
  Search,
  Briefcase,
} from "lucide-react"

export const _ourServices = [
  {
    title: "ATS-Friendly Resume Builder",
    description:
      "Create professional resumes that pass applicant tracking systems with our smart templates and optimization tools.",
    icon: <FileText className="w-8 h-8 text-white"/>,
  },
  {
    title: "Cover Letter Generator",
    description:
      "Craft compelling cover letters tailored to each job application with AI-powered suggestions and industry templates.",
    icon: <FileEdit className="w-8 h-8 text-white"/>,
  },
  {
    title: "Smart Job Search",
    description:
      "Discover relevant job opportunities with advanced filtering, salary insights, and personalized recommendations.",
    icon: <Search className="w-8 h-8 text-white"/>,
  },
  {
    title: "Employer Job Posting",
    description:
      "Connect with top talent by posting job openings and managing applications through our comprehensive platform.",
    icon: <Briefcase className="w-8 h-8 text-white"/>,
  },
]
