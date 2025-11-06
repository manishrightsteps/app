'use client'

import React from 'react'
import RegistrationForm from '@/components/shared/RegistrationForm/RegisterationForm'

const StudentRegistration = () => {
    return (
        <RegistrationForm>
            <div className='px-4 '>
                <div className="space-y-2 w-full flex flex-col items-center px-16">
                    <h3 className="text-2xl font-bold text-gray-900">Student Registration</h3>
                    <p className="text-gray-600 text-sm">
                        Step 2 of 4: Add your children&apos;s information
                    </p>
                </div>
                <div className="w-full max-w-md mx-auto my-4">
                    <p className='text-sm'>Registration progress</p>
                    <div className='w-full mb-1'>
                        <div className='w-full bg-gray-200 rounded-full overflow-hidden h-2'>
                        </div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                        <span className="font-medium text-[#0b7b33]">Parent/Carer Info</span>
                        <span className="font-medium text-[#0b7b33]">Student Info</span>
                        <span>Preferences</span>
                        <span>Payment</span>
                    </div>
                </div>
                {/* manish */}
            </div>
        </RegistrationForm>
    )
}

export default StudentRegistration