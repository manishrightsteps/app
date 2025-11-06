'use client'

import React from 'react'
import Image from 'next/image'

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="text-center max-w-md">
        <div className="mb-8">
          <Image
            src="/images/logo2..png"
            alt="RightSteps"
            width={100}
            height={100}
            className="h-24 w-24 mx-auto"
          />
        </div>
        <h1 className="text-6xl font-bold mb-6 text-gray-900">404</h1>
        <div className="h-1 w-20 bg-brightpath-500 mx-auto mb-6"></div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Page Not Found</h2>
        <p className="text-gray-600 mb-8">
          We couldn&apos;t find the page you&apos;re looking for. It might have been moved, deleted, or never existed.
        </p>
        {/* <Button asChild className="brightpath-button-primary rounded-full">
          <Link to="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button> */}
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-4 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} BrightPath Education. All rights reserved.
      </div>
    </div>
  )
}

export default NotFound