'use client'

import React from 'react'
import { SubjectsData } from '@/constants/Subjects/Subjects.config'
import SubjectCard from './SubjectCard'

const Subjects = () => {
    return (
        <section className="pt-28 pb-4">
            <div className="mx-auto px-8">
                <div className="text-center max-w-3xl mx-auto mb-16 animate-on-scroll">
                    <span className="inline-block py-1 px-3 rounded-full bg-rightsteps-100 text-rightsteps-700 text-sm font-medium mb-4">
                        {SubjectsData.miniHeading}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">{SubjectsData.title}</h2>
                    <p className="text-gray-600 text-lg">
                        {SubjectsData.description}
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {SubjectsData.subjects.map((subject, index) => (
                        <SubjectCard
                            key={index}
                            subject={subject}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Subjects