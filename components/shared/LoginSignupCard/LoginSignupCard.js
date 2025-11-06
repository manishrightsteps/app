'use client'

import React from 'react'
import { AnimateOnScroll } from '../AnimateOnScroll/AnimateOnScroll'
import Image from 'next/image'

const LoginSignupCard = ({ children, title, subtitle }) => {
    return (
        <AnimateOnScroll delay={100} animationType="slideUp">
            <div className="min-h-screen bg-white flex items-center justify-center p-4">
                <div className="w-full max-w-lg">
                    <div className='flex flex-col rounded-lg bg-card shadow-2xl border-0 overflow-hidden'>
                        <div className="mb-2 bg-gradient-to-r from-[#0b7b33] to-[#0b7b33] h-2"></div>
                        <div className="flex justify-center">
                            <Image
                                src="/images/logo2..png"
                                alt="RightSteps logo"
                                className="h-28 w-auto rounded-lg"
                                width={200}
                                height={200}
                            />
                        </div>
                        <div className="space-y-2 flex flex-col items-center mt-2">
                            <h3 className="text-2xl font-semibold leading-none tracking-tight text-gray-900">{title}</h3>
                            <p className=" text-sm text-muted-foreground">
                                {subtitle}
                            </p>
                        </div>
                        {children}
                    </div>
                </div>
            </div>
        </AnimateOnScroll>
    )
}

export default LoginSignupCard
