'use client'

import React from 'react'

const FeatureCard = ({ title, description, icon, gradient, stats, highlight }) => {

    return (
        <div
            className="h-full group relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 p-6"
        >
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${gradient}`}></div>
            <div className="h-full relative z-10 flex flex-col justify-between">
                <div>
                    <div className="flex items-start justify-between mb-4">
                        <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                            <div className="group-hover:text-white transition-colors duration-300">
                                {icon}
                            </div>
                        </div>
                        {stats && (
                            <div className="text-right">
                                <div className="text-2xl font-bold text-green-600 group-hover:text-white transition-colors duration-300">{stats}</div>
                            </div>
                        )}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-white transition-colors duration-300">
                        {title}
                    </h3>
                    <p className="text-gray-600 group-hover:text-white/90 transition-colors duration-300 leading-relaxed">
                        {description}
                    </p>
                </div>
                <div>
                    {highlight && (
                        <div className="mt-4 p-3 bg-green-50 group-hover:bg-white/20 rounded-lg transition-colors duration-300">
                            <p className="text-sm font-medium text-green-700 group-hover:text-white transition-colors duration-300">
                                💡 {highlight}
                            </p>
                        </div>
                    )}
                </div>
            </div>
            <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-green-300 transition-colors duration-300"></div>
        </div>
    );
}

export default FeatureCard