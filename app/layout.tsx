import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import "./global.css";
import { cn } from "@/lib/utils";
import CustomToast from "@/components/CustomToast";



const onest = Onest({ subsets: ["latin"], weight: ['100', '200', "300", '400', '500', '600', '700', '800', '900'] });
 
export const viewport: Viewport = {
  maximumScale: 1,
  userScalable: false,
  minimumScale: 1,
}
 
export const metadata: Metadata = {
  title: {
    template: '%s | Qweek Resume® – Resumes, Cover Letters & Job Search',
    default: 'Qweek Resume® – Build Resumes, Cover Letters & Find Jobs',
  },
  manifest: "/manifest.json",
  description:
    'Qweek Resume® is your all-in-one career platform. Create ATS-friendly resumes and cover letters, explore job postings, and apply faster with tools built for job seekers and employers.',
  keywords:
    'resume builder, CV maker, cover letter generator, job search, job posting, career platform, Qweek Resume, ATS resume, professional resume, online resume creator, job board',
  authors: [{ name: 'Qweek Resume® Team', url: 'https://www.qweek-resume.com.ng' }],
  openGraph: {
    title: 'Qweek Resume® – Resumes, Cover Letters & Job Search',
    description:
      'Craft professional resumes and cover letters, browse job opportunities, and connect with employers. Qweek Resume® gives job seekers and recruiters the tools to succeed.',
    url: 'https://www.qweek-resume.com.ng',
    type: 'website',
    images: [
      {
        url: 'https://www.qweek-resume.com.ng/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Qweek Resume® – Resumes, Cover Letters & Job Search',
      },
    ],
  },
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  
  return (
    <html lang="en">
      <body
        className={cn(onest.className, "antialiased bg-white")}
      >
          <CustomToast />
          {children}
      </body>
    </html>
  );
}