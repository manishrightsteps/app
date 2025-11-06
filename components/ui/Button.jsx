'use client'

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const Button = React.forwardRef(({ 
  className, 
  children,
  href,
  ...props 
}, ref) => {
  const baseClasses = cn(
    'inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
    className
  );

  if (href) {
    return (
      <Link
        href={href}
        className={baseClasses}
        ref={ref}
        {...props}
      >
        {children}
      </Link>
    );
  }


  return (
    <button
      className={baseClasses}
      ref={ref}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = 'Button';

export { Button };
export default Button;