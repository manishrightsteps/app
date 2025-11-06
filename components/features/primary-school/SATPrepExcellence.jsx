'use client'

import React from 'react'
import Image from 'next/image'
import { CheckCircle } from 'lucide-react'

const SATPrepExcellence = ({satsSection}) => {
    return (
        <div className="mb-16">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 mb-12">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">
                    {satsSection.title}
                </h2>

                <div className="text-left grid md:grid-cols-2 gap-8 items-center">
                    <div>
                        <h3 className="text-2xl font-semibold mb-4 text-gray-900">
                            {satsSection.subtitle}
                        </h3>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                            {satsSection.description}
                        </p>
                        <div className="space-y-3">
                            {satsSection.features.map((feature, index) => (
                                <div key={index} className="flex items-center">
                                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                                    <span className="text-gray-700">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative aspect-[4/3]">
                        <Image
                            src={satsSection.image.src}
                            alt={satsSection.image.alt}
                            width={600}
                            height={450}
                            className="rounded-xl object-cover w-full h-full shadow-lg"
                        />
                    </div>
                </div>
            </div>
        </div>

    )
}

export default SATPrepExcellence