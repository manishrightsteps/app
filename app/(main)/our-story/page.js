'use client'

import React from 'react'
import OurJourney from '@/components/features/home/About/OurJourney'
import OurValues from '@/components/features/home/About/OurValues'
import Bottom from '@/components/features/home/Subjects/Bottom'
import { getColorVariations } from '@/utils/ColorUtils'
import { AboutData } from '@/constants/About/About.config'
import Image from 'next/image'

const OurStory = () => {
    return (
        <div className='pt-24'>
            <section className="pb-12 bg-gradient-to-br from-green-50 via-white to-white">
                <div className="mx-auto px-4">

                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">
                            Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-500 to-green-700">Story</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                            {AboutData.storyDescription}
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-16 bg-white">
                <div className="mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
                            <p className="text-gray-600 text-lg mb-6">
                                {AboutData.missionDescription}
                            </p>
                            <p className="text-gray-600 text-lg">
                                {AboutData.missionShortDescription}
                            </p>
                        </div>
                        <div className="relative">
                            <Image
                                src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7?auto=format&fit=crop&w=800&q=80"
                                alt="Student learning online"
                                className="rounded-2xl shadow-lg"
                                width={700}
                                height={350}
                            />
                        </div>
                    </div>
                </div>
            </section>
            <OurJourney />
            <OurValues />
            <Bottom 
            title={"Be Part of Our Story"} 
            description={"Join thousands of students who are already writing their success stories with RightSteps. Your educational journey starts here."}
            buttonText={"Start Your Journey"}
            colors={getColorVariations('bg-green-600')}
            />
        </div>
    )
}

export default OurStory