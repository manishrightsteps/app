'use client'

import React from 'react'
import { AboutData } from '@/constants/About/About.config'

const OurValues = () => {
    return (
        <section>
            <div className="py-16 bg-white">
                <div className="mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">{AboutData.ourValues.title}</h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            {AboutData.ourValues.description}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-2">
                        {AboutData.ourValues.values.map((value, index) => (
                            <div key={index} className="text-center">
                                <div className="h-16 w-16 rounded-full bg-green-100 text-green-500 flex items-center justify-center mx-auto mb-4">
                                    {value.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                                <p className="text-gray-600">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            
            <div className="py-16 bg-gray-50 mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">{AboutData.ourImpact.title}</h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        {AboutData.ourImpact.description}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                    {
                        AboutData.ourImpact.impact.map((item, index) => {
                            return (
                                <div key={index} className="text-center bg-white rounded-xl p-8 shadow-sm">
                                    <div className="text-3xl font-bold text-green-600 mb-2">{item.label}</div>
                                    <div className="text-gray-600">{item.shortDescription}</div>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </section>
    )
}

export default OurValues