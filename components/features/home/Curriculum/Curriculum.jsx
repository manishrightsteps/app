'use client'

import React from 'react';
import CourseCard from './CourseCard';
import Separator from './Separator';
import { curriculumData } from '@/constants/CurriculumConfig';

const CurriculumSection = () => {
  return (
    <section className="pt-28 pb-4">
      <div className="mx-auto px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">UK School Curriculum</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive education across all key stages of the UK curriculum, designed to support students at every level.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {curriculumData.map((course, index) => (
            <div key={course.id} className="animate-slide-in" style={{ transitionDelay: `${index * 100}ms` }}>
              <CourseCard course={course} />
            </div>
          ))}
        </div>
        
        <div className="mt-12">
          <Separator className="bg-gray-200 mb-6" />
        </div>
      </div>
    </section>
  );
};

export default CurriculumSection;