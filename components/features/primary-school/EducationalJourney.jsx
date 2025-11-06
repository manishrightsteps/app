'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'

const EducationalJourney = ({educationalJourneySection}) => {
    const router = useRouter()

    const handleProgrammeClick = (route) => {
        // window.scrollTo({
        //     top: 0,
        //     behavior: 'smooth'
        // })
        
        setTimeout(() => {
            router.push(route)
        }, 800) 
    }

    return (
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-16">
            <h3 className="text-2xl font-bold text-center mb-8">{educationalJourneySection.title}</h3>
            <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
                {educationalJourneySection.description}
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-left">
                {educationalJourneySection.programmes.map((programme) => {
                    const IconComponent = programme.icon;
                    return (
                        <div
                            key={programme.id}
                            onClick={() => handleProgrammeClick(programme.route)}
                            className={`${programme.colors.gradient} rounded-xl p-6 cursor-pointer hover:shadow-lg transition-all duration-300 border ${programme.colors.border} hover:scale-[1.02] active:scale-[0.98]`}
                        >
                            <div className="flex items-center mb-4">
                                <div className={`w-12 h-12 ${programme.colors.iconBg} rounded-lg flex items-center justify-center mr-4`}>
                                    <IconComponent className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900">{programme.title}</h4>
                                    <p className="text-sm text-gray-600">{programme.subtitle}</p>
                                </div>
                            </div>
                            <p className="text-gray-700 text-sm">
                                {programme.description}
                            </p>
                            <div className={`mt-4 ${programme.colors.text} font-medium text-sm flex items-center`}>
                                Explore Programme <ArrowLeft className="h-4 w-4 ml-2 rotate-180" />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    )
}

export default EducationalJourney