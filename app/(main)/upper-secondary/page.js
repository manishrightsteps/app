'use client'

import React from 'react'
import PageLayout from '@/components/shared/CurriculumPageLayout/PageLayout'
import UkExamBoard from '@/components/features/lower-secondary/UkExamBoard'
import CurriculumOverview from '@/components/features/lower-secondary/CurriculumOverView'
import { UpperSecondaryData } from '@/constants/Curriculum/UpperSecondarySchool/UpperSecondaryConfig'
import EducationalJourney from '@/components/features/primary-school/EducationalJourney'
import LearningFeatures from '@/components/features/primary-school/LearningFeatures'
import SATPrepExcellence from '@/components/features/primary-school/SATPrepExcellence'
import GrammarPreparation from '@/components/features/primary-school/GrammarPreparation'
import GsceSuccessPath from '@/components/features/upper-secondary/GsceSuccessPath'


const UpperSecondary = () => {
    return (
        <PageLayout
            title="Upper Secondary School"
            subtitle="Excel in your GCSE examinations with our comprehensive curriculum."
            keyStage="Key Stage 4, Years 10-11 | Ages 14-16"
            duration="2 years"
            studentCount="1,800 students"
            rating="4.7"
            fullDescription="Right Steps follows the National Curriculum as set out by the UK Department for Education, ensuring every learner receives a high-quality, regulated academic experience. Our Key Stage 4 programme is designed to maximize academic achievement and prepare students for their next educational journey, whether A-Levels, apprenticeships, or vocational training."
            heroImage="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?q=80&w=1200&auto=format&fit=crop"
            heroImageAlt="Advanced GCSE preparation with digital learning technology"
        >
            <UkExamBoard />
            <CurriculumOverview curriculumData={UpperSecondaryData.curriculumData}/>
            <LearningFeatures features={UpperSecondaryData.learningFeatures}/>
            <SATPrepExcellence satsSection={UpperSecondaryData.satsSection}/>
            <GrammarPreparation grammarSchoolSection={UpperSecondaryData.grammarSchoolSection}/>
            <GsceSuccessPath gsceData={UpperSecondaryData.gcsePathwayData}/>
            <EducationalJourney educationalJourneySection={UpperSecondaryData.educationalJourneySection}/>
        </PageLayout>
    )
}

export default UpperSecondary