import Routes from "@/Routes";

type SubMenuItem = {
  href: string
  label: string
}

type NavItem = {
  title: string
  href: string
  menu?: Record<string, SubMenuItem>
}

export const defaultNavConfig: NavItem[] = [
  {
    title: "Home",
    href: "#home",
  },
  {
    title: "Services",
    href: "#services",
    menu: {
      resume: { href: "/resume", label: "Resume Builder" },
      cover: { href: "/cover-letter", label: "Cover Letter Generator" },
      jobs: { href: "/jobs", label: "Job Search" },
    },
  },
  
  {
    title: "Our Services",
    href: "#services",
  },
  {
    title: "How it works",
    href: "#howItWorks",
  },
  {
    title: "FAQ",
    href: "#faq",
  },
  {
    title: "Testimonials",
    href: "#testimonials",
  },
]