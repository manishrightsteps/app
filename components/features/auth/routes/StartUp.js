'use client'

import RegistrationForm from "@/components/shared/RegistrationForm/RegisterationForm"
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const StartUp = () => {
  return (
    <RegistrationForm>
            <div className='px-16'>
                <div className="flex flex-col space-y-6 pb-8 pt-2 text-center bg-white">
                    <div className="space-y-4">
                        <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Welcome to <span className="text-green-800">RightSteps</span>
                        </h3>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            You&apos;re all set! Let&apos;s begin your personalized learning journey together.
                        </p>
                    </div>
                </div>
                <div className="flex flex-col items-center space-y-8 px-8 py-8">
                    <div className="relative w-full max-w-3xl mx-auto">
                        <div className="aspect-video rounded-xl overflow-hidden shadow-xl border border-gray-200">
                            <iframe
                                width="100%"
                                height="100%"
                                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                                title="RightSteps Introduction Video"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="w-full h-full"
                            ></iframe>
                        </div>
                    </div>

                    <div className="text-center pt-4">
                        <Link href="/register/role-selection">
                            <button className="flex items-center w-full md:w-auto h-12 bg-[#0b7b33] hover:bg-[#095d28] text-white font-medium rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 px-8 py-4 text-lg">
                                Let&apos;s Get Started
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </button>
                        </Link>
                    </div>

                    <div className="text-center max-w-2xl mx-auto">
                        <p className="text-sm text-gray-500">
                            This quick setup will help us personalize your experience and connect you with the right resources for your learning goals.
                        </p>
                    </div>
                </div>
            </div>
        </RegistrationForm>
  )
}

export default StartUp