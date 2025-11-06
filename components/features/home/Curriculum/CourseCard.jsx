'use client'

import React, { useState } from 'react';
import Image from 'next/image';
import { Clock, Users, Star, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

const CourseCard = ({ course, className }) => {
  // console.log(course)
  const [isHovered, setIsHovered] = useState(false);
  const router = useRouter();

  // const levelColors = {
  //   Beginner: 'bg-blue-100 text-blue-600',
  //   Intermediate: 'bg-yellow-100 text-yellow-600',
  //   Advanced: 'bg-red-100 text-red-600',
  //   Primary: 'bg-green-100 text-green-600',
  // };

  const handleButtonClick = () => {
    if (course?.routePath) {
      router.push(course?.routePath);
    }
  };

  return (
    <div
      className={cn(
        'rounded-xl overflow-hidden transition-all duration-300 border border-gray-100 h-full flex flex-col justify-between',
        isHovered ? 'shadow-lg scale-[1.02]' : 'shadow-sm',
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div>
        <div className="relative overflow-hidden">
          <Image
            src={course?.image}
            alt={course?.title}
            width={400}
            height={192}
            className={cn(
              'rounded-t-xl overflow-hidden transition-all duration-300 bg-white border border-gray-100 h-48 w-full object-cover',
              isHovered ? 'shadow-lg scale-[1.02]' : 'shadow-sm',
              className
            )}
          />

          <div className={cn(
            "absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent opacity-0 transition-opacity duration-300",
            isHovered ? "opacity-100" : ""
          )}></div>
        </div>
        <div className='pt-4 px-4'>
          <div className="flex justify-between items-start mb-3">
            <span className="px-2.5 py-0.5 text-xs font-medium rounded-md bg-brightpath-50 text-brightpath-700">
              {course?.category}
            </span>
            {/* <span className={`px-2.5 py-0.5 text-xs font-medium rounded-md ${levelColors[course?.level]}`}>
            {course?.level}
          </span> */}
          </div>

          <h3 className={cn(
            "font-semibold text-lg text-gray-900 mb-2 line-clamp-1 transition-colors",
            isHovered ? "text-brightpath-500" : ""
          )}>
            {course?.title}
          </h3>

          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course?.description}</p>
        </div>
      </div>

      <div className="px-4 mb-4">
        <div className='w-full mb-4'>
          <div className='w-full bg-gray-200 rounded-full overflow-hidden h-2'>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            <span>{course?.duration}</span>
          </div>
          <div className="flex items-center">
            <Users className="h-4 w-4 mr-1" />
            <span>{course?.students.toLocaleString()}</span>
          </div>
          <div className="flex items-center">
            <Star className="h-4 w-4 mr-1 text-yellow-400 fill-yellow-400" />
            <span>{course?.rating.toFixed(1)}</span>
          </div>
        </div>

        <Button
          className={cn(
            "w-full brightpath-button-outline hover:bg-primary transition-all",
            isHovered ? "brightpath-button-hover" : ""
          )}
          onClick={handleButtonClick}
        >
          <BookOpen className="h-4 w-4 mr-2" />
          {course?.buttonText}
        </Button>
      </div>
    </div>
  );
};

export default CourseCard;