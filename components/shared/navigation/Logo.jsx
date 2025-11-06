'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const Logo = ({ className }) => {
  return (
    <Link href="/" className="flex items-center">
      <Image
        src="/images/logo2..png"
        alt="RightSteps"
        width={120}
        height={80}
        className={cn("h-20 w-auto", className)}
        priority
      />
    </Link>
  );
};

export default Logo;