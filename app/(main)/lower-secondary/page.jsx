'use client'

import React from 'react'
import PageLayout from '@/components/shared/CurriculumPageLayout/PageLayout'
import EducationalJourney from '@/components/features/primary-school/EducationalJourney'
import SATPrepExcellence from '@/components/features/primary-school/SATPrepExcellence'
import AgeAppropriateLearning from '@/components/features/primary-school/AgeAppropriateLearning'
import LearningFeatures from '@/components/features/primary-school/LearningFeatures'
import UkExamBoard from '@/components/features/lower-secondary/UkExamBoard'
import CurriculumOverview from '@/components/features/lower-secondary/CurriculumOverView'
import { LowerSecondaryData } from '@/constants/Curriculum/LowerSecondrySchool/LowerSecondaryConfig'

const LowerSecondry = () => {
  return (
    <PageLayout
      title="Lower Secondary School"
      subtitle="Bridge the gap between primary education and GCSE studies with our comprehensive curriculum."
      keyStage="Key Stage 3, Years 7-9 | Ages 11-14"
      duration="3 years"
      studentCount="3,200 students"
      rating="4.8"
      fullDescription="Right Steps follows the National Curriculum as set out by the UK Department for Education, ensuring every learner receives a high-quality, regulated academic experience. Our Key Stage 3 programme is designed to develop critical thinking, subject expertise, and independent learning skills essential for GCSE success. We also offer dedicated preparation for Key Stage 3 assessments and early GCSE foundation building."
      heroImage="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1200&auto=format&fit=crop"
      heroImageAlt="Programming and technology education for secondary students"
    >
      <UkExamBoard />
      <CurriculumOverview curriculumData={LowerSecondaryData.curriculumData}/>
      <LearningFeatures features={LowerSecondaryData.learningFeatures}/>
      <AgeAppropriateLearning features={LowerSecondaryData.appropriateLearning}/>
      <SATPrepExcellence satsSection={LowerSecondaryData.satsSection}/>
      <EducationalJourney educationalJourneySection={LowerSecondaryData.educationalJourneySection}/>
    </PageLayout>
  )
}

export default LowerSecondry