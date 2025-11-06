'use client'

import { cn } from '@/lib/utils';
import React from 'react'

const GsceSuccessPath = ({ gsceData }) => {
    return (
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-16">
            <h2 className="text-2xl font-bold text-center mb-8">{gsceData.title}</h2>
            <div className="grid md:grid-cols-3 gap-8">
                {gsceData.steps.map((step, index) => {
                    const IconComponent = step.icon;
                    return (
                        <div key={index} className="text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <IconComponent className="h-8 w-8 text-green-600" />
                            </div>
                            {step.age && <h3 className="font-semibold text-lg mb-2">{step.age}</h3>}
                            <h3 className={cn("mb-2",
                                step.age ? "text-green-600" : "font-semibold text-lg"
                            )}>{step.title}</h3>
                            {step.description && <p className="text-gray-600">{step.description}</p>}
                            {
                                step.skills &&
                                <ul className="text-sm text-gray-600 space-y-1">
                                    {step.skills.map((skill, skillIndex) => (
                                        <li key={skillIndex}>• {skill}</li>
                                    ))}
                                </ul>
                            }
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default GsceSuccessPath