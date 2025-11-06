"use client";

import React from "react";
import { useParams } from "next/navigation";
import { SubjectsData } from "@/constants/Subjects/Subjects.config";
import { Target, Users, Award, Clock, CheckCircle } from "lucide-react";
import CurriculumSubject from "@/components/features/home/Subjects/CurriculumSubject";
import Bottom from "@/components/features/home/Subjects/Bottom";
import { getColorVariations } from "@/utils/ColorUtils";

const Page = () => {
  const params = useParams();
  const routeSlug = params.slug;
  const statIcons = [Users, Award, Clock, CheckCircle];

  return (
    <>
      {SubjectsData.routes.map((item) => {
        if (item.slug === routeSlug) {
          const colors = getColorVariations(item.color);
          return (
            <section
              key={item.id}
              className={`pt-32 bg-gradient-to-br ${colors?.gradient} relative overflow-hidden min-h-[400px]`}
            >
              <div
                className={`absolute top-0 right-0 w-96 h-96 ${colors?.bgMedium} rounded-full blur-3xl`}
                aria-hidden="true"
              ></div>
              <div
                className={`absolute bottom-0 left-0 w-64 h-64 ${colors?.bgMedium} rounded-full blur-3xl`}
                aria-hidden="true"
              ></div>
              <div className="mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                  <div className="flex items-center justify-center gap-3 mb-6">
                    <div
                      className={`flex items-center justify-center w-12 h-12 ${colors?.bgLight} rounded-lg`}
                    >
                      {item.icon}
                    </div>
                    <div className="px-4 py-1.5 text-sm font-medium bg-gray-100 rounded-xl">
                      {item.title}
                    </div>
                  </div>
                  <h1
                    className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r ${colors?.textGradient} bg-clip-text text-transparent leading-tight`}
                  >
                    {item.title}
                  </h1>
                  <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
              <div className="py-12 bg-white mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {item.stats.map((stat, index) => {
                    const Icon = statIcons[index];
                    return (
                      <div key={index} className="text-center">
                        <div className="flex items-center justify-center gap-2 mb-2">
                          {Icon && (
                            <Icon
                              className={`h-5 w-5 ${colors?.textColor}`}
                            />
                          )}
                          <div className="text-2xl font-bold text-gray-900">
                            {stat.value}
                          </div>
                        </div>
                        <p className="text-gray-600 text-sm">{stat.label}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
              <CurriculumSubject SubjectData={item} colors={colors} />
              <Bottom
                title={item.title}
                description={item.curriculum.description}
                colors={colors}
              />
            </section>
          );
        }
        return null;
      })}
    </>
  );
};

export default Page;