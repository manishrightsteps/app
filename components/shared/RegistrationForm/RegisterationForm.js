'use client'

import React from 'react'
import { AnimateOnScroll } from '../AnimateOnScroll/AnimateOnScroll'
import Image from 'next/image'

const RegistrationForm = ({ children }) => {
    return (
        <AnimateOnScroll delay={100} animationType="slideUp">
            <div className="min-h-screen bg-white flex items-center justify-center p-4">
                <div className='flex flex-col rounded-lg bg-card shadow-2xl border-0 overflow-hidden w-fit'>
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
                    {children}
                </div>
            </div>
        </AnimateOnScroll>
    )
}

export default RegistrationForm