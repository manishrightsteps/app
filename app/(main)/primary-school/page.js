'use client'

import React from 'react'
import CurriculumOverview from '@/components/features/primary-school/CurriculumOverview'
import LearningFeatures from '@/components/features/primary-school/LearningFeatures'
import AgeAppropriateLearning from '@/components/features/primary-school/AgeAppropriateLearning'
import SATPrepExcellence from '@/components/features/primary-school/SATPrepExcellence'
import GrammarPreparation from '@/components/features/primary-school/GrammarPreparation'
import EducationalJourney from '@/components/features/primary-school/EducationalJourney'
import PageLayout from '@/components/shared/CurriculumPageLayout/PageLayout'
import { PrimarySchoolData } from '@/constants/Curriculum/PrimarySchool/PrimarySchoolConfig'

const PrimarySchool = () => {
  return (
    <PageLayout
      title="Primary School"
      subtitle="Build strong academic foundations with our comprehensive primary school curriculum."
      keyStage="Key Stage 2, Years 3-6 | Ages 7-11"
      duration="4 years"
      studentCount="4,250 students"
      rating="4.9"
      fullDescription="Right Steps follows the National Curriculum as set out by the UK Department for Education, ensuring every learner receives a high-quality, regulated academic experience. Our programme is designed to nurture young minds through interactive learning that makes education both fun and effective. We also offer dedicated preparation for statutory assessments including SATs (Key Stage 1 and 2) and the 11+ entrance exams, giving your child a confident start on their academic journey."
      heroImage="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?q=80&w=1200&auto=format&fit=crop"
      heroImageAlt="Laptop computer for digital learning"
    >
      <CurriculumOverview subjects={PrimarySchoolData.curriculumOverview} color={'green'}/>
      <LearningFeatures features={PrimarySchoolData.LearningFeatures}/>
      <AgeAppropriateLearning features={PrimarySchoolData.appropriateLearning}/>
      <SATPrepExcellence satsSection={PrimarySchoolData.statsSection}/>
      <GrammarPreparation grammarSchoolSection={PrimarySchoolData.grammarSchoolSection}/>
      <EducationalJourney educationalJourneySection={PrimarySchoolData.educationalJourneySection}/>
    </PageLayout>
  );
};

export default PrimarySchool