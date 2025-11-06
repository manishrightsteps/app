'use client';

import HeroSection from "@/components/features/home/HeroSection";
import CurriculumSection from "@/components/features/home/Curriculum/Curriculum";
import Subjects from "@/components/features/home/Subjects/Subjects";
import About from "@/components/features/home/About/About";
import Pricing from "@/components/features/home/pricing/Pricing";
import Feature from "@/components/features/home/Features/Feature";
import Bottom from "@/components/features/home/Subjects/Bottom";
import { getColorVariations } from "@/utils/ColorUtils";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <section id="hero" className="min-h-screen bg-white">
        <HeroSection />
      </section>

      <section id="courses" className="min-h-screen bg-white flex items-center justify-center">
        <CurriculumSection />
      </section>

      <section id="subjects" className="bg-white flex items-center justify-center">
        <Subjects />
      </section>

       <section id="features" className="bg-white flex items-center justify-center">
        <Feature />
      </section>

      <section id="pricing" className="bg-gray-50 flex items-center justify-center">
        <Pricing />
      </section>

      <section id="about" className="bg-gray-50 flex items-center justify-center">
        <About />
      </section>
      <Bottom 
      title={"Ready to Start Your Learning Journey?"} 
      description={"Join thousands of students worldwide who are advancing their education with BrightPath's innovative learning platform."}
      colors={getColorVariations('bg-green-600')}
      learnMore={true}
      />
    </main>
  );
}
