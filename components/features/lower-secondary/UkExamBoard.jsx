'use client'

import React from 'react'
import { Award } from 'lucide-react'

const UkExamBoard = () => {
    const examBoards = [
        { name: "AQA", features: "Most popular exam board, accessible assessments" },
        { name: "Edexcel", features: "Strong STEM focus, practical assessments" },
        { name: "OCR", features: "Innovation in assessment, flexible pathways" },
        { name: "WJEC", features: "Strong humanities focus, cultural diversity" },
        { name: "CCEA", features: "Regional expertise, comprehensive coverage" },
    ]
    return (
        <div className="space-y-12 mb-16">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8">
                <h2 className="text-3xl font-bold mb-6 text-gray-900 flex items-center">
                    <Award className="h-8 w-8 mr-3 text-blue-600" />
                    UK Exam Boards
                </h2>
                <p className="text-gray-700 mb-8 text-lg leading-relaxed">
                    Our curriculum aligns with leading UK exam boards, ensuring students receive recognized qualifications
                    and seamless progression to GCSE and A-Level studies.
                </p>
                <div className="bg-white/60 backdrop-blur-sm rounded-lg p-6 overflow-x-auto flex justify-center">
                    <table className="text-left w-full max-w-4xl">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="text-left py-3 px-4 font-semibold text-gray-900">Exam Board</th>
                                <th className="text-left py-3 px-4 font-semibold text-gray-900">Key Features</th>
                            </tr>
                        </thead>
                        <tbody>
                            {examBoards.map((board, index) => (
                                <tr
                                    key={board.name}
                                    className={index !== examBoards.length - 1 ? "border-b border-gray-100" : ""}
                                >
                                    <td className="py-3 px-4 font-medium text-gray-900">{board.name}</td>
                                    <td className="py-3 px-4 text-gray-700">{board.features}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default UkExamBoard