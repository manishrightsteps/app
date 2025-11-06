'use client'

import React from 'react'
import { AboutData } from '@/constants/About/About.config'


const OurJourney = () => {
    return (
        <div className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">{AboutData.ourStory.title}</h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        {AboutData.ourStory.description}
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    {AboutData.ourStory.milestones.map((milestone, _index) => (
                        <div key={milestone.year} className="flex items-start mb-12 last:mb-0">
                            <div className="flex-shrink-0 mr-6">
                                <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                                    {milestone.icon}
                                </div>
                            </div>
                            <div className="flex-grow">
                                <div className="flex items-center mb-2">
                                    <span className="text-green-600 font-bold text-lg mr-4">{milestone.year}</span>
                                    <h3 className="text-xl font-semibold text-gray-900">{milestone.title}</h3>
                                </div>
                                <p className="text-gray-600">{milestone.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default OurJourney