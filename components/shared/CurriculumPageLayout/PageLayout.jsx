// components/layout/PageLayout.jsx - Enhanced Version
import React from 'react';
import Image from 'next/image';
import { Clock, Users, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

const PageLayout = ({ 
  title,
  subtitle,
  keyStage,
  duration,
  studentCount,
  rating,
  fullDescription,
  heroImage,
  heroImageAlt,
  children,
  className,
  backgroundClassName = 'bg-gradient-to-b from-primary-background to-white',
  showStats = true,
  showHeroImage = true
}) => {
  return (
    <div className={cn('py-20', backgroundClassName, className)}>
      <div className="mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            {title && (
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">
                {title}
              </h1>
            )}
            
            {subtitle && (
              <p className="text-lg text-gray-600 mb-6">
                {subtitle}
              </p>
            )}
            
            {keyStage && (
              <p className="text-xl md:text-2xl text-gray-600 mb-8">
                {keyStage}
              </p>
            )}
            
            {showStats && (duration || studentCount || rating) && (
              <div className="flex justify-center items-center gap-8 text-sm text-gray-500 mb-12">
                {duration && (
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 mr-2" />
                    <span>{duration}</span>
                  </div>
                )}
                {studentCount && (
                  <div className="flex items-center">
                    <Users className="h-5 w-5 mr-2" />
                    <span>{studentCount}</span>
                  </div>
                )}
                {rating && (
                  <div className="flex items-center">
                    <Star className="h-5 w-5 mr-2 text-yellow-400 fill-yellow-400" />
                    <span>{rating} rating</span>
                  </div>
                )}
              </div>
            )}
            
            {fullDescription && (
              <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
                {fullDescription}
              </p>
            )}
            
            {showHeroImage && heroImage && (
              <div className="relative w-full mb-16 max-w-4xl mx-auto">
                <Image
                  src={heroImage}
                  alt={heroImageAlt || "Page hero image"}
                  width={1200}
                  height={500}
                  className="w-full h-[270px] md:h-[500px] object-cover rounded-2xl shadow-lg"
                />
              </div>
            )}
            
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageLayout;