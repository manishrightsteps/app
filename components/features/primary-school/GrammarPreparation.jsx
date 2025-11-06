'use client'

import React from 'react'
import Image from 'next/image'
import { Target } from 'lucide-react'

const GrammarPreparation = ({grammarSchoolSection}) => {
    return (
        <div className="mb-16">
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-8">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">{grammarSchoolSection.title}</h2>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="relative aspect-[4/3]">
                        <Image
                            src={grammarSchoolSection.image.src}
                            alt={grammarSchoolSection.image.alt}
                            width={600}
                            height={450}
                            className="rounded-xl object-cover w-full h-full shadow-lg"
                        />
                    </div>
                    <div className='text-left'>
                        <h3 className="text-2xl font-semibold mb-4 text-gray-900">{grammarSchoolSection.heading}</h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                            {grammarSchoolSection.description}
                        </p>
                        <div className="space-y-3">
                            {grammarSchoolSection.features.map((feature, index) => (
                                <div key={index} className="flex items-center">
                                    <Target className="h-5 w-5 text-purple-600 mr-3" />
                                    <span className="text-gray-700">{feature}</span>
                                </div>
                            ))}
                        </div>
                        <div className="mt-6 p-4 bg-white rounded-lg border border-purple-200">
                            <p className="text-sm text-purple-800 font-medium">
                                {grammarSchoolSection.highlight.text}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default GrammarPreparation