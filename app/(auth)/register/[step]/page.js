'use client'

import React from 'react'
import { useParams } from "next/navigation";
import StartUp from '@/components/features/auth/routes/StartUp';
import RoleSelection from '@/components/features/auth/routes/RoleSelection';
import ParentCarerInfo from '@/components/features/auth/routes/ParentCarerInfo';
import StudentRegistration from '@/components/features/auth/routes/StudentRegistration';

const Page = () => {
    const params = useParams();
    const routeStep = params.step;

    return (
        <>
            {
                routeStep === 'startup' ? <StartUp /> :
                    routeStep === 'role-selection' ? <RoleSelection /> :
                        routeStep === 'parent-carer-information' ? <ParentCarerInfo /> :
                            routeStep === 'student-registration' ? <StudentRegistration /> : <></>
            }
        </>
    )
}

export default Page