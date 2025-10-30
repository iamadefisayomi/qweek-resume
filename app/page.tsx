import FAQ from "@/sections/faq";
import HeroSection from "@/sections/HeroSection";
import HowItWorks from "@/sections/HowItWorks";
import BaseLayout from "@/sections/layout";
import ReadyToStart from "@/sections/readyToStart";
import Services from "@/sections/services";
import Testimonials from "@/sections/testimonials";

export default function Home() {
  return (
    <BaseLayout>
    <div className="w-full">
        <HeroSection />
        <Services />
        <HowItWorks />
        {/* <ReadyToStart /> */}
        <FAQ />
        <Testimonials />
      </div>
    </BaseLayout>
  );
}
