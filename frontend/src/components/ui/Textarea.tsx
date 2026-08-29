'use client';

import React, { forwardRef } from 'react';
import { classNames } from '../../utils/helpers';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      label,
      error,
      helperText,
      fullWidth = false,
      rows = 4,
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
        <textarea
          ref={ref}
          disabled={disabled}
          rows={rows}
          className={classNames(
            'flex w-full rounded-md border bg-white px-3 py-2 text-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:text-neutral-500 transition-shadow resize-y',
            error
              ? 'border-danger-500 focus:ring-danger-500'
              : 'border-neutral-300 focus:border-primary-500 focus:ring-primary-500'
          )}
          {...rest}
        />
        {error && <span className="text-xs text-danger-500">{error}</span>}
        {!error && helperText && <span className="text-xs text-neutral-500">{helperText}</span>}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
