'use client';

import React from 'react';
import { CheckCircle, X } from 'lucide-react';

const PasswordStrength = ({ password }) => {
  const requirements = [
    {
      label: 'At least 8 characters',
      test: (pwd) => pwd.length >= 8,
    },
    {
      label: 'One uppercase letter',
      test: (pwd) => /[A-Z]/.test(pwd),
    },
    {
      label: 'One lowercase letter',
      test: (pwd) => /[a-z]/.test(pwd),
    },
    {
      label: 'One number',
      test: (pwd) => /[0-9]/.test(pwd),
    },
    {
      label: 'One special character',
      test: (pwd) => /[^A-Za-z0-9]/.test(pwd),
    },
  ];

  const passedRequirements = requirements.filter(req => req.test(password));
  const strength = passedRequirements.length;
  const strengthPercentage = (strength / requirements.length) * 100;

  const getStrengthColor = () => {
    if (strength <= 1) return 'bg-red-500';
    if (strength <= 2) return 'bg-orange-500';
    if (strength <= 3) return 'bg-yellow-500';
    if (strength <= 4) return 'bg-blue-500';
    return 'bg-green-500';
  };

  const getStrengthText = () => {
    if (strength <= 1) return 'Very Weak';
    if (strength <= 2) return 'Weak';
    if (strength <= 3) return 'Fair';
    if (strength <= 4) return 'Good';
    return 'Strong';
  };

  const getStrengthTextColor = () => {
    if (strength <= 1) return 'text-red-600';
    if (strength <= 2) return 'text-orange-600';
    if (strength <= 3) return 'text-yellow-600';
    if (strength <= 4) return 'text-blue-600';
    return 'text-green-600';
  };

  if (!password) return null;

  return (
    <div className="mt-2 space-y-3">
      <div className="space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-500">Password strength</span>
          <span className={`text-xs font-medium ${getStrengthTextColor()}`}>
            {getStrengthText()}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${getStrengthColor()}`}
            style={{ width: `${strengthPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* <div className="space-y-1">
        {requirements.map((requirement, index) => {
          const isPassed = requirement.test(password);
          return (
            <div
              key={index}
              className={`flex items-center text-xs transition-colors duration-200 ${
                isPassed ? 'text-green-600' : 'text-gray-400'
              }`}
            >
              {isPassed ? (
                <CheckCircle className="w-3 h-3 mr-2 flex-shrink-0" />
              ) : (
                <X className="w-3 h-3 mr-2 flex-shrink-0" />
              )}
              {requirement.label}
            </div>
          );
        })}
      </div> */}
    </div>
  );
};

export default PasswordStrength;