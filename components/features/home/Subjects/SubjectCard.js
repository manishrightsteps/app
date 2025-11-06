"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { AnimateOnScroll } from "@/components/shared/AnimateOnScroll/AnimateOnScroll";
import Link from "next/link";

const SubjectCard = ({ subject }) => {
  return (
    <>
      {subject?.isActive && (
        <AnimateOnScroll delay={subject.delay} animationType="slideUp">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col h-full">
            <div className={`h-2 w-full ${subject.color}`}></div>
            <div className="p-6 flex flex-col flex-grow">
              <div
                className={`h-12 w-12 rounded-lg ${subject.iconBackground} flex items-center justify-center mb-4`}
              >
                {subject.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {subject.title}
              </h3>
              <p className="text-gray-600 mb-4 flex-grow">
                {subject.shortDescription}
              </p>
              {subject.slug ? (
                <Link
                  href={`/subjects/${subject.slug}`}
                  className="mt-4 mb-2 self-start text-sm"
                >
                  <button className="text-black-600 p-0 flex items-center gap-1 hover:bg-transparent hover:text-black-700 cursor-pointer">
                    Explore subject <ArrowRight className="h-4 w-4 ml-1" />
                  </button>
                </Link>
              ) : (
                <button className=" text-sm text-black-600 p-0 flex items-center gap-1 my-4 self-start hover:bg-transparent hover:text-black-700 cursor-pointer">
                  Explore subject <ArrowRight className="h-4 w-4 ml-1" />
                </button>
              )}
            </div>
          </div>
        </AnimateOnScroll>
      )}
    </>
  );
};

export default SubjectCard;
