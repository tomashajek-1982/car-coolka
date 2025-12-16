import React from 'react';
import { UseFormRegisterReturn } from 'react-hook-form';

interface DatePickerProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  register?: UseFormRegisterReturn;
  helperText?: string;
  wrapperClassName?: string;
}

const baseInputClass = "block w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-[#A020F0] focus:ring-2 focus:ring-[#A020F0]/70 focus:ring-offset-0 outline-none transition hover:shadow-sm h-[42px]";

export const DatePicker: React.FC<DatePickerProps> = ({
  label,
  error,
  register,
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
          type="date"
          className={`${baseInputClass} ${
            error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''
          } ${className}`}
          {...register}
          {...props}
        />
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
      {helperText && !error && <p className="text-xs text-gray-500 mt-1">{helperText}</p>}
    </div>
  );
};

