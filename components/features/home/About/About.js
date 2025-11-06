'use client'

import React from 'react'
import { ArrowRight } from 'lucide-react'
import { AnimateOnScroll } from '@/components/shared/AnimateOnScroll/AnimateOnScroll'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

const About = () => {
    const route = useRouter();

    return (
        <section className="pt-28 pb-[200px]">
            <div className="mx-auto px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <AnimateOnScroll delay={100} animationType='slideRight'>
                        <div className="">
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">
                                Transforming Education Through Technology
                            </h2>
                            <p className="text-gray-600 text-lg mb-6">
                                BrightPath was founded in 2020 with a vision to revolutionize how people learn. We believe that education should be personalized, engaging, and accessible to all.
                            </p>
                            <p className="text-gray-600 mb-8">
                                Our platform combines advanced learning science with innovative technology to create a learning experience that adapts to each student&apos;s unique needs and goals. Whether you&apos;re a student, professional, or lifelong learner, BrightPath empowers you to achieve your educational ambitions.
                            </p>
                            <button
                                onClick={() => route.push('/our-story')}
                                className="bg-green-600 hover:bg-green-700 text-white text-sm rounded-lg px-4 py-2 flex items-center gap-2"
                            >
                                Learn more about our story
                                <ArrowRight className="h-4 w-4" />
                            </button>
                        </div>
                    </AnimateOnScroll>

                    <AnimateOnScroll delay={150} animationType='slideLeft'>
                        <div className="lg:pl-8">
                            <div className="relative">
                                <Image
                                    src="https://media.istockphoto.com/id/1390581445/photo/happy-teacher-assisting-schoolgirl-in-using-laptop-during-computer-class-in-the-classroom.jpg?s=612x612&w=0&k=20&c=UK0aDXhttShSmS-vh33W-YZqQHg4Oi_w338d5eL28Q8="
                                    alt="Our dedicated team of educators and technologists"
                                    width={612}
                                    height={612}
                                    className="w-full h-auto object-cover rounded-lg shadow-lg"
                                />
                                <div className="absolute bottom-4 left-4 bg-black/70 text-white px-4 py-2 rounded-lg">
                                    <p className="text-sm font-medium">Our dedicated team of educators and technologists</p>
                                </div>
                            </div>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </section>
    )
}

export default About