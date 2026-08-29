'use client';

import React, { forwardRef } from 'react';
import { classNames } from '../../utils/helpers';
import { ChevronDown } from 'lucide-react';
import { SelectOption } from '../../types';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: SelectOption[];
  fullWidth?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      className,
      label,
      error,
      options,
      placeholder,
      fullWidth = false,
      disabled,
      ...rest
    },
    ref
  ) => {
    return (
      <div className={classNames('flex flex-col gap-1.5', fullWidth ? 'w-full' : '', className)}>
        {label && (
          <label className="text-sm font-medium text-neutral-700">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            disabled={disabled}
            className={classNames(
              'flex h-10 w-full appearance-none rounded-md border bg-white pl-3 pr-10 py-2 text-sm focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:text-neutral-500 transition-shadow',
              error
                ? 'border-danger-500 focus:ring-danger-500'
                : 'border-neutral-300 focus:border-primary-500 focus:ring-primary-500',
              !rest.value && placeholder ? 'text-neutral-400' : 'text-neutral-900'
            )}
            {...rest}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-neutral-500">
            <ChevronDown className="h-4 w-4" />
          </div>
        </div>
        {error && <span className="text-xs text-danger-500">{error}</span>}
      </div>
    );
  }
);

Select.displayName = 'Select';
