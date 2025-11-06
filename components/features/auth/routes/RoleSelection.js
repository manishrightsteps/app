'use client'

import React, { useState } from 'react'
import { Users, BookOpen, Edit3, HelpCircle } from 'lucide-react';
import RegistrationForm from '@/components/shared/RegistrationForm/RegisterationForm'
import Link from 'next/link';

const RoleSelection = () => {
    const [selectedRole, setSelectedRole] = useState(null);

    const roles = [
        {
            id: 'parent',
            title: 'Parent/Carer',
            icon: Users,
            description: 'For parents and caregivers'
        },
        {
            id: 'tutor',
            title: 'Tutor',
            icon: BookOpen,
            description: 'For tutors and educators'
        },
        {
            id: 'parent-tutor',
            title: 'Parent/Carer & Tutor',
            icon: Edit3,
            description: 'For those who are both parent/carer and tutor'
        }
    ];

    const handleRoleSelect = (roleId) => {
        setSelectedRole(roleId);
    };

    return (
        <RegistrationForm>
            <div className='px-4'>
                <div className="space-y-2 w-full flex flex-col items-center">
                    <h3 className="text-2xl font-bold text-gray-900">Select Your Role</h3>
                    <p className="text-gray-600 text-sm">
                        Please choose your role below to proceed.
                    </p>
                </div>
            </div>
            <div className="flex flex-col items-center justify-center p-6">
                <div className="w-full max-w-4xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        {roles.map((role) => {
                            const IconComponent = role.icon;
                            const isSelected = selectedRole === role.id;

                            return (
                                <div
                                    key={role.id}
                                    onClick={() => handleRoleSelect(role.id)}
                                    className={`relative bg-white rounded-lg border-2 px-4 py-8 cursor-pointer transition-all duration-200 hover:shadow-lg 
                                        ${isSelected
                                            ? '!border-green-700 shadow-lg !bg-[#F4F8F5]'
                                            : 'border-gray-200 hover:border-gray-300'
                                        }`}
                                >
                                    {role.id === 'parent-tutor' && (
                                        <div className="absolute top-4 right-16">
                                            <HelpCircle className="w-6 h-6 text-gray-400" />
                                        </div>
                                    )}

                                    <div className="flex flex-col items-center text-center">
                                        <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 ${isSelected ? 'bg-gray-200' : 'bg-gray-100'
                                            }`}>
                                            <IconComponent className={`w-13 h-13 text-[#0C7B34]`} />
                                        </div>

                                        <h3 className="text-xl font-medium text-gray-900 mb-2">
                                            {role.title}
                                        </h3>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="flex justify-between items-center">
                        <Link href="/register/startup">
                            <button
                                className="px-6 py-3 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-medium"
                            >
                                Back
                            </button>
                        </Link>

                        <Link href="/register/parent-carer-information">
                            <button
                                disabled={!selectedRole}
                                className={`px-6 py-3 rounded-lg text-sm transition-colors duration-200 
                                ${selectedRole
                                        ? 'bg-green-700 hover:bg-green-800 text-white'
                                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                    }`}
                            >
                                Continue
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </RegistrationForm>
    )
}

export default RoleSelection