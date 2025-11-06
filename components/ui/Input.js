'use client'

import React, { useState } from 'react'
import { ChevronDown, Eye, EyeOff, Calendar } from 'lucide-react'

const Input = ({ 
  type = 'text',
  label,
  placeholder,
  value,
  onChange,
  required = false,
  error,
  options = [], 
  className = '',
  rows = 3, 
  maxLength,
  helpText,
  ...props 
}) => {
  const [showPassword, setShowPassword] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [isFocused, setIsFocused] = useState(false)


  const renderInput = () => {
    const baseClasses = `h-10 w-full border border-gray-200 rounded-lg focus:border-[#0b7b33] focus:ring-[#0b7b33] focus:ring-1 focus:outline-none transition-all duration-200 px-4 py-2 text-gray-900 ${
      isFocused ? 'border-[#0b7b33] ring-1 ring-[#0b7b33]' : ''
    } ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`

    switch (type) {
      case 'select':
        return (
          <div className="relative w-full">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              className={`${baseClasses} flex justify-between items-center cursor-pointer ${
                !value ? 'text-gray-500' : 'text-gray-900'
              }`}
            >
              <span>
                {value ? options.find(opt => opt.value === value)?.label : placeholder}
              </span>
              <ChevronDown 
                size={16} 
                className={`text-gray-500 transition-transform duration-200 ${
                  isOpen ? 'transform rotate-180' : ''
                }`} 
              />
            </button>
            
            {isOpen && (
              <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-auto">
                {options.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      onChange({ target: { value: option.value } })
                      setIsOpen(false)
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 focus:bg-gray-50 focus:outline-none first:rounded-t-lg last:rounded-b-lg text-gray-900"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )

      case 'textarea':
        return (
          <textarea
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            rows={rows}
            maxLength={maxLength}
            className={`${baseClasses.replace('h-10', 'min-h-[80px]')} resize-y`}
            {...props}
          />
        )

      case 'password':
        return (
          <div className="relative w-full">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder={placeholder}
              value={value}
              onChange={onChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              maxLength={maxLength}
              className={baseClasses}
              {...props}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        )

      case 'date':
        return (
          <div className="relative w-full">
            <input
              type="text"
              placeholder={placeholder}
              value={value}
              onChange={onChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              className={baseClasses}
              {...props}
            />
            <Calendar 
              size={16} 
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" 
            />
          </div>
        )

      case 'checkbox':
        return (
          <div className="flex items-start space-x-3">
            <div className="flex items-center h-5">
              <input
                type="checkbox"
                checked={value}
                onChange={onChange}
                className="w-4 h-4 text-[#0b7b33] bg-gray-100 border-gray-300 rounded focus:ring-[#0b7b33] focus:ring-2"
                {...props}
              />
            </div>
            <label className="text-sm text-gray-700">
              {label} {required && <span className="text-black-500">*</span>}
            </label>
          </div>
        )

      default:
        return (
          <input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            maxLength={maxLength}
            className={baseClasses}
            {...props}
          />
        )
    }
  }

  if (type === 'checkbox') {
    return (
      <div className={`flex flex-col ${className}`}>
        {renderInput()}
        {helpText && (
          <p className="text-sm text-gray-600 mt-1">{helpText}</p>
        )}
        {error && (
          <p className="text-sm text-black-500 mt-1">{error}</p>
        )}
      </div>
    )
  }

  return (
    <div className={`flex flex-col items-start ${className}`}>
      <label className="text-sm font-medium text-gray-700 pb-1">
        {label} {required && <span className="text-black-500">*</span>}
      </label>
      {renderInput()}
      {helpText && (
        <p className="text-sm text-gray-600 mt-1">{helpText}</p>
      )}
      {error && (
        <p className="text-sm text-black-500 mt-1">{error}</p>
      )}
    </div>
  )
}

export default Input