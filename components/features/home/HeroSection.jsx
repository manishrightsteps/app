'use client';

import { BookOpen, GraduationCap, Users } from "lucide-react";
import Image from "next/image";
import { AnimateOnScroll } from "@/components/shared/AnimateOnScroll/AnimateOnScroll";

const HeroSection = () => {

  const HeroSectionData = [
    {
      label: '500+',
      title: 'Courses',
      icon: <BookOpen className="h-5 w-5 text-green-600" />
    },
    {
      label: '95%',
      title: 'Success Rate',
      icon: <GraduationCap className="h-5 w-5 text-green-600" />
    },
    {
      label: '50k+',
      title: 'Students',
      icon: <Users className="h-5 w-5 text-green-600" />
    },
  ]

  return (
    <section className="bg-white pt-28">
      <div className="mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-4">
          <AnimateOnScroll delay={100} animationType='slideRight'>
            <div className={`space-y-8 transition-all duration-700 opacity-100 translate-y-0`}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight lg:leading-tight">
                <span className="text-gray-900">Illuminate Your</span>
                <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-500 to-green-700">Learning Journey</span>
              </h1>
              <p className="text-gray-600 text-lg md:text-xl md:pr-12">
                Interactive, personalized education that adapts to your learning style and pace. Transform the way you learn with BrightPath.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4">
                {
                  HeroSectionData.map((item, index) => {
                    return (
                      <div key={index} className="flex items-center gap-2">
                        <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                          {item.icon}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{item.label}</div>
                          <div className="text-sm text-gray-500">{item.title}</div>
                        </div>
                      </div>
                    )
                  })
                }
              </div>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={100} animationType='slideLeft'>
            <div className={`relative transition-all duration-1000 delay-300 opacity-100 translate-x-0`}>
              <div className="relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl blur-sm opacity-20 animate-pulse-slow"></div>
                <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=1200&q=80"
                    alt="Students learning"
                    className="w-full h-auto object-cover"
                    width={1200}
                    height={800}
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                    <h3 className="text-white font-bold text-xl mb-2">Interactive Learning Platform</h3>
                    <p className="text-gray-200 text-sm">Engage with content through adaptive technologies</p>
                  </div>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;