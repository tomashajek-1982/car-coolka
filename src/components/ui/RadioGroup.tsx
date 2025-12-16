import React from 'react';
import { UseFormRegisterReturn, useWatch } from 'react-hook-form';

interface RadioOption {
  value: string;
  label: string;
}

interface RadioGroupProps {
  label?: string;
  name: string;
  options: RadioOption[];
  register: UseFormRegisterReturn;
  error?: string;
  className?: string;
  horizontal?: boolean;
  control?: any;
  defaultValue?: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  label,
  name,
  options,
  register,
  error,
  className = '',
  horizontal = false,
  control,
}) => {
  const currentValue = control ? useWatch({ control, name }) : undefined;

  if (horizontal) {
    return (
      <div className={`flex flex-col mb-4 ${className}`}>
        {label && (
          <label className="text-sm font-medium text-gray-700 mb-3">
            {label}
          </label>
        )}
        <div className="inline-flex flex-wrap gap-2 rounded-full bg-gray-100 px-1.5 py-1.5">
          {options.map((option) => {
            const isChecked = currentValue === option.value;
            return (
              <label
                key={option.value}
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs md:text-sm cursor-pointer transition-all border ${
                  isChecked
                    ? 'bg-white border-[#A020F0] text-[#A020F0] font-semibold shadow-sm'
                    : 'border-transparent text-gray-700 hover:bg-white/50'
                }`}
              >
                <input
                  type="radio"
                  value={option.value}
                  {...register}
                  className="sr-only"
                  checked={isChecked}
                />
                <span>{option.label}</span>
              </label>
            );
          })}
        </div>
        {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
      </div>
    );
  }

  return (
    <div className={`flex flex-col mb-4 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      <div className="space-y-2">
        {options.map((option) => (
          <label key={option.value} className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer">
            <input
              type="radio"
              value={option.value}
              {...register}
              className="sr-only peer"
            />
            <div className="h-4 w-4 rounded-full border-2 border-gray-400 flex items-center justify-center peer-checked:border-[#A020F0] transition-colors">
              <div className="h-2 w-2 rounded-full bg-[#A020F0] opacity-0 peer-checked:opacity-100 transition-opacity"></div>
            </div>
            <span>{option.label}</span>
          </label>
        ))}
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};



