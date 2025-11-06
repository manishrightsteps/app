'use client'

import React from 'react'
import { Target } from 'lucide-react'
import { FeaturesData } from '@/constants/FeaturesHomePage/Features.config'
import FeatureCard from './FeatureCard'
import { AnimateOnScroll } from '@/components/shared/AnimateOnScroll/AnimateOnScroll'

const Feature = () => {
    return (
        <div className='pt-28'>
            <div className="mx-auto px-4 relative z-10">
                <div className="text-center max-w-4xl mx-auto mb-20 animate-on-scroll">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-6">
                        <Target className="h-4 w-4" />
                        Powered by Advanced AI Technology
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-700 via-green-600 to-purple-600 bg-clip-text text-transparent">
                        {FeaturesData.title}
                    </h2>
                    <p className="text-xl text-gray-600 leading-relaxed mb-8">
                        {FeaturesData.description}
                    </p>
                    <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
                        {
                            FeaturesData.lables.map((item, index) => {
                                return (
                                    <div key={index} className="flex items-center gap-2">
                                        {item.icon}
                                        <span>{item.text}</span>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
                <div className=" text-center mb-20 max-w-4xl mx-auto">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gray-900">
                        <div className="aspect-video">
                            <iframe
                                width="100%"
                                height="100%"
                                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                                title="Right Steps Features Overview"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="w-full h-full"
                            ></iframe>
                        </div>
                    </div>
                    <p className="text-sm text-gray-500 mt-6">
                        {FeaturesData.videoDescription}
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    {FeaturesData.features.map((feature, index) => (
                        <AnimateOnScroll key={index} delay={feature.delay} animationType='slideRight'>
                            <FeatureCard
                                title={feature.title}
                                description={feature.description}
                                icon={feature.icon}
                                delay={feature.delay}
                                gradient={feature.gradient}
                                stats={feature.stats}
                                highlight={feature.highlight}
                            />
                        </AnimateOnScroll>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Feature