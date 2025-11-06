'use client'

import React, { useState } from 'react'
import RegistrationForm from "@/components/shared/RegistrationForm/RegisterationForm"
import Input from '@/components/ui/Input';
import Link from 'next/link';

const ParentCarerInfo = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        surname: '',
        dateOfBirth: '',
        mobileNumber: '',
        landlineNumber: '',
        address: '',
        city: '',
        postalCode: '',
        relationshipToStudent: '',
        pin: '',
        consent: false
    })

    const handleInputChange = (field) => (e) => {
        setFormData(prev => ({
            ...prev,
            [field]: e.target.value
        }))
    }

    const handleCheckboxChange = (field) => (e) => {
        setFormData(prev => ({
            ...prev,
            [field]: e.target.checked
        }))
    }

    const relationshipOptions = [
        { value: 'Mother', label: 'Mother' },
        { value: 'Father', label: 'Father' },
        { value: 'Guardian', label: 'Guardian' },
        { value: 'Sibling', label: 'Sibling' },
        { value: 'Other', label: 'Other' }
    ]

    return (
        <RegistrationForm>
            <div className='px-4 '>
                <div className="space-y-2 w-full flex flex-col items-center px-16">
                    <h3 className="text-2xl font-bold text-gray-900">Parent/Carer Information</h3>
                    <p className="text-gray-600 text-sm">
                        Step 1 of 4: Please provide your personal information to continue with the registration process.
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
                        <span>Student Info</span>
                        <span>Preferences</span>
                        <span>Payment</span>
                    </div>
                </div>
                <div className='px-2 py-6 space-y-4'>
                    <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                        <Input
                            type="text"
                            label="First Name"
                            placeholder="Enter your first name"
                            value={formData.firstName}
                            onChange={handleInputChange('firstName')}
                            required
                        />
                        <Input
                            type="text"
                            label="Surname"
                            placeholder="Enter your surname"
                            value={formData.surname}
                            onChange={handleInputChange('surname')}
                            required
                        />
                    </div>

                    <Input
                        type="date"
                        label="Date of Birth"
                        placeholder="DD/MM/YYYY"
                        value={formData.dateOfBirth}
                        onChange={handleInputChange('dateOfBirth')}
                        required
                    />

                    <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                        <Input
                            type="tel"
                            label="Mobile Number"
                            placeholder="Enter your mobile number"
                            value={formData.mobileNumber}
                            onChange={handleInputChange('mobileNumber')}
                            className="text-red-500"
                        />
                        <Input
                            type="tel"
                            label="Landline Number"
                            placeholder="Enter your landline number"
                            value={formData.landlineNumber}
                            onChange={handleInputChange('landlineNumber')}
                        />
                    </div>

                    {false &&
                        <p className="text-sm text-red-500">
                            At least one phone number (mobile or landline) is required
                        </p>
                    }
                    <p className="text-sm text-gray-600">
                        * At least one phone number is required
                    </p>

                    <Input
                        type="textarea"
                        label="Address"
                        placeholder="Enter your full address"
                        value={formData.address}
                        onChange={handleInputChange('address')}
                        rows={3}
                        required
                    />

                    <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                        <Input
                            type="text"
                            label="City"
                            placeholder="Enter city"
                            value={formData.city}
                            onChange={handleInputChange('city')}
                            required
                        />
                        <Input
                            type="text"
                            label="Postal Code"
                            placeholder="Enter postal code"
                            value={formData.postalCode}
                            onChange={handleInputChange('postalCode')}
                            required
                        />
                    </div>

                    <Input
                        type="select"
                        label="Relationship to Student"
                        placeholder="Select relationship"
                        options={relationshipOptions}
                        value={formData.relationshipToStudent}
                        onChange={handleInputChange('relationshipToStudent')}
                        required
                    />

                    <Input
                        type="password"
                        label="4-Digit PIN"
                        placeholder="••••"
                        value={formData.pin}
                        onChange={handleInputChange('pin')}
                        maxLength={4}
                        helpText="This PIN will be used for parent authentication when accessing your account."
                        required
                    />

                    <Input
                        type="checkbox"
                        label="I confirm that I have read and agree to the terms and conditions, privacy policy, and consent to the use of my data for the purposes of this service."
                        value={formData.consent}
                        onChange={handleCheckboxChange('consent')}
                        required
                    />
                </div>
                <div className="flex justify-between items-center px-4 py-4">
                    <Link href="/register/role-selection">
                        <button
                            className="px-6 py-3 text-sm text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-medium"
                        >
                            Back
                        </button>
                    </Link>

                    <Link href="/register/student-registration">
                        <button
                            className={`px-6 py-3 rounded-lg text-sm transition-colors duration-200 bg-green-700 hover:bg-green-800 text-white
                                }`}
                        >
                            Continue
                        </button>
                    </Link>
                </div>
            </div>
        </RegistrationForm>
    );
}

export default ParentCarerInfo