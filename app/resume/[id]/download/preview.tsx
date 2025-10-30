// import { useEffect, useState, useMemo } from "react";
// import { useRouter } from "next/router";
// import usePageSettings, { PageStore } from "@/contexts/usePageSettings";
// import { Button } from "@/components/ui/button";
// import { cn } from "@/lib/utils";
// import Draggable from "@/sections/resume/components/Draggable";
// import { ResumeType } from "@/sections/resume/formSchema";
// import { ChevronsDown, X } from "lucide-react";
// import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
// import axiosInstance from "@/utils/axiosInstance";
// import { DownloadComponent } from "@/components/DownloadComponent";
// import useAuth from "@/contexts/useAuth";

// interface PreviewProps {
//   resume: ResumeType & { id: string, userId: string };
//   userCookie: {
//     data: PageStore;
//     success: boolean;
//     message: string;
//   };
// }

// export default function PreviewResume ({ resume, userCookie }: PreviewProps) {
//   const router = useRouter();
//   const { query: { id: username, qweekPageSettings: pageCookie } } = router;
//   const {user} = useAuth();
//   const { publishedSettings, rehydratePageSetting } = usePageSettings();
//   const [showButton, setShowButton] = useState(false);

//   // Use useMemo to avoid recomputation unless dependencies change
//   const userSettings = useMemo(() => {
//     if (userCookie.data?.publishedSettings) {
//       return userCookie.data.publishedSettings;
//     }
//     return publishedSettings;
//   }, [userCookie.data, publishedSettings]);

//   // Rehydrate page settings if necessary
//   useEffect(() => {
//     if (userCookie.data) {
//       rehydratePageSetting(userCookie.data);
//     } else if (typeof pageCookie === 'string') {
//       const parsedCookie = parseCookie(pageCookie);
//       rehydratePageSetting(parsedCookie);
//     }
//   }, [pageCookie, rehydratePageSetting, userCookie.data, user]);

//   if (!resume?.data || !resume.success) {
//     return <EmptyResume message={resume.message} />;
//   }

//   return (
//     <Page title={`${username} resume`}>
//       <div
//         className="w-full min-h-screen relative dark:bg-zinc-900 flex items-center justify-center group/previewing"
//         onClick={() => user && router.back()}
//         onMouseEnter={() => setShowButton(true)}
//         onMouseLeave={() => setShowButton(false)}
//       >
//         <Draggable
//           preview
//           resume={resume.data}
//           userResumeList={userSettings?.resumeList}
//           userFont={userSettings?.selectedFont}
//           className="group-hover/previewing:border"
//           onClick={(e: any) => user && e.stopPropagation()}
//         />
//         {showButton && (
//           <div
//             onClick={(e) => user && e.stopPropagation()}
//             className="fixed top-10 left-10"
//           >
//             {user?.id === resume.data?.userId ? (
//               <Button variant="outline" className="bg-transparent" onClick={() => router.back()} size="icon">
//                 <X />
//               </Button>
//             ) : (
//               <ArrowDownMenu/>
//             )}
//           </div>
//         )}
//       </div>
//     </Page>
//   );
// }

// const parseCookie = (encodedString: string) => {
//   try {
//     return JSON.parse(decodeURIComponent(encodedString).replace(/^"|"$|\\/g, ''));
//   } catch (error) {
//     console.error('Failed to parse cookie:', error);
//     return {};
//   }
// };

// const ArrowDownMenu = () => {
//   const [open, setOpen] = useState(false);
//   const { data: session } = useSession();
//   const user = session?.user;
//   const router = useRouter();
//   const url = router.asPath

//   return (
//     <Popover open={open} onOpenChange={setOpen}>
//       <PopoverTrigger asChild>
//         <Button
//           size="icon"
//           variant="outline"
//           className={cn(
//             "animate-bounce hover:animate-pulse cursor-pointer",
//             open && 'animate-none'
//           )}
//         >
//           <ChevronsDown className={cn("w-4 duration-300", open && 'rotate-180')} />
//         </Button>
//       </PopoverTrigger>
//       <PopoverContent className="shadow-none border-none flex gap-3 flex-col items-center w-fit">
//         <DownloadComponent />
//         {!user && (
//           <Button size="sm" className="w-full" onClick={() => router.push('/signin')}>
//             Sign-In
//           </Button>
//         )}
//       </PopoverContent>
//     </Popover>
//   );
// };

// // Fetch server-side props
// export async function getServerSideProps(ctx: any) {
//   const { id } = ctx.params;
//   const [resumeData, userCookieData] = await Promise.all([
//     axiosInstance.get(`/resume/public?id=${id}`, { headers: { cookie: ctx.req.headers.cookie } }),
//     axiosInstance.get(`/resume/settings?id=${id}`)
//   ]);

//   return {
//     props: {
//       resume: resumeData.data,
//       userCookie: userCookieData.data,
//     },
//   };
// }
