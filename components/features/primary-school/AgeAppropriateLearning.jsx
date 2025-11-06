'use client'

import React from 'react'
import { CheckCircle } from 'lucide-react';

const AgeAppropriateLearning = ({features}) => {

    return (
        <div className="text-left bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-8 my-12">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">{features?.title}</h2>
            <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                {features?.description}
            </p>

            <div className="grid md:grid-cols-2 gap-4">
                {features?.features.map((feature, index) => (
                    <div key={index} className="flex items-center bg-white/60 backdrop-blur-sm rounded-lg p-4">
                        <CheckCircle className="h-5 w-5 mr-3 text-teal-600" />
                        <span className="text-gray-700">{feature}</span>
                    </div>
                ))}
            </div>
        </div>

    )
}

export default AgeAppropriateLearning