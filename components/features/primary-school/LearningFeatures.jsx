'use client'

import React from 'react'

const LearningFeatures = ({features}) => {
    return (
        <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl p-8 mb-4">
            <h2 className="text-left text-3xl font-bold mb-6 text-gray-900">Learning Features</h2>
            <div className="text-left grid md:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                    <div key={index} className="bg-white/60 backdrop-blur-sm rounded-lg p-6 flex items-start space-x-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                            {feature.icon}
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-900 mb-2">{feature.title}</h4>
                            <p className="text-gray-700">{feature.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default LearningFeatures