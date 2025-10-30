"use client"

import { Button } from "@/components/ui/button";
import { ArrowRight, Ban, CheckCheck, CreditCard, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <div className="w-full flex items-center justify-center min-h-[90vh]" id="home">
      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-8 px-6">
        
        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6 items-start"
        >
          {/* Stars + Text */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-2"
          >
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} fill="teal" className="text-teal-600 w-4" />
              ))}
            </div>
            <p className="text-xs capitalize text-primary font-medium">
              Trusted by 50,000+ professionals
            </p>
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="scroll-m-20 text-start text-teal-950 text-5xl md:text-6xl capitalize font-black tracking-tight text-balance"
          >
            Build Your Perfect <br /> <span className="text-primary">Resume</span> in <br /> Minutes
          </motion.h2>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-muted-foreground font-medium max-w-[500px] text-start"
          >
            Create professional, ATS-friendly resumes that get you noticed. Choose
            from expert-designed templates and land your dream job faster.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="w-full flex items-center gap-4 justify-start"
          >
            <Button>
              Start Building Now
              <ArrowRight />
            </Button>
            <Button className="bg-transparent border-2" variant="outline">
              View Sample Resumes
            </Button>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="w-full flex flex-wrap items-center justify-start gap-4"
          >
            <p className="text-xs font-medium text-muted-foreground flex items-center gap-1">
              <CheckCheck className="w-4 text-muted-foreground" />
              Free to start
            </p>
            <p className="text-xs font-medium text-muted-foreground flex items-center gap-1">
              <CreditCard className="w-4 text-muted-foreground" />
              No credit card required
            </p>
            <p className="text-xs font-medium text-muted-foreground flex items-center gap-1">
              <Ban className="w-4 text-muted-foreground" />
              Cancel anytime
            </p>
          </motion.div>
        </motion.div>

        {/* Right Side Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          <img
            src="/hero.jpg"
            alt="Resume Preview"
            className="shadow-[-1px_2px_93px_-9px_rgba(0,0,0,0.6)] rounded-xl object-cover w-full h-full"
            draggable={false}
          />
        </motion.div>
      </div>
    </div>
  );
}
