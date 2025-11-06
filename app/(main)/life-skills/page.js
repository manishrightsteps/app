'use client'

import React from 'react'
import PageLayout from '@/components/shared/CurriculumPageLayout/PageLayout'
import CurriculumOverview from '@/components/features/primary-school/CurriculumOverview'
import { LifeSkillsData } from '@/constants/Curriculum/LifeSkills/LifeSkillsConfig'
import LearningFeatures from '@/components/features/primary-school/LearningFeatures'
import AgeAppropriateLearning from '@/components/features/primary-school/AgeAppropriateLearning'
import SATPrepExcellence from '@/components/features/primary-school/SATPrepExcellence'
import GrammarPreparation from '@/components/features/primary-school/GrammarPreparation'
import GsceSuccessPath from '@/components/features/upper-secondary/GsceSuccessPath'
import EducationalJourney from '@/components/features/primary-school/EducationalJourney'

const LifeSkills = () => {
  return (
    <PageLayout
      title="Life Skills Program"
      subtitle="Prepare for real-world success with our comprehensive life skills curriculum."
      keyStage="Essential Skills for Success | Ages 8-16"
      duration="Flexible Duration"
      studentCount="5,500+ students"
      rating="4.9"
      fullDescription="Right Steps follows a comprehensive approach to life skills education, ensuring every learner receives practical knowledge and skills they need to thrive in adult life. From financial literacy to emotional intelligence, we equip students with the essential tools for independent living and personal success."
      heroImage="https://images.unsplash.com/photo-1721322800607-8c38375eef04?q=80&w=1200&auto=format&fit=crop"
      heroImageAlt="Modern learning environment with students developing life skills"
    >
      {/* <UkExamBoard /> */}
      <CurriculumOverview subjects={LifeSkillsData.curriculumOverview} color={'rose'}/>
      <LearningFeatures features={LifeSkillsData.learningFeatures}/>
      <AgeAppropriateLearning features={LifeSkillsData.appropriateLearning}/>
      <SATPrepExcellence satsSection={LifeSkillsData.statsSection}/>
      <GrammarPreparation grammarSchoolSection={LifeSkillsData.grammarSchoolSection}/>
      <GsceSuccessPath gsceData={LifeSkillsData.gcsePathwayData}/>
      <EducationalJourney educationalJourneySection={LifeSkillsData.educationalJourneySection}/>
    </PageLayout>
  )
}

export default LifeSkills