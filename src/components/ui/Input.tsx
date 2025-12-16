import React from 'react';
import { UseFormRegisterReturn } from 'react-hook-form';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  register?: UseFormRegisterReturn;
  icon?: React.ReactNode;
  helperText?: string;
  wrapperClassName?: string;
}

const baseInputClass = "block w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-[#A020F0] focus:ring-2 focus:ring-[#A020F0]/70 focus:ring-offset-0 outline-none transition hover:shadow-sm";

export const Input: React.FC<InputProps> = ({
  label,
  error,
  register,
  icon,
  helperText,
  wrapperClassName,
  className = '',
  ...props
}) => {
  return (
    <div className={`flex flex-col ${wrapperClassName || 'mb-4'}`}>
      {label && (
        <label className="text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          className={`${baseInputClass} ${
            error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''
          } ${className}`}
          {...register}
          {...props}
        />
        {icon && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
            {icon}
          </div>
        )}
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
      {helperText && !error && <p className="text-xs text-gray-500 mt-1">{helperText}</p>}
    </div>
  );
};





