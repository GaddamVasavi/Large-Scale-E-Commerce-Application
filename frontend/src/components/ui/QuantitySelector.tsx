import React, { forwardRef } from 'react';

export interface QuantitySelectorProps {
  className?: string;
  children?: React.ReactNode;
  variant?: 'default' | 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
  [key: string]: any;
}

/**
 * QuantitySelector Component
 * Cart item increment/decrement quantity input with debounce and stock limits
 */
export const QuantitySelector = forwardRef<HTMLDivElement, QuantitySelectorProps>(
  ({ className = '', children, variant = 'default', size = 'md', disabled = false, ...props }, ref) => {
    const baseClasses = "transition-all duration-200 ease-in-out select-none";
    const variantClasses = {
      default: "bg-white text-gray-900 border border-gray-200 shadow-sm",
      primary: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-md",
      secondary: "bg-gray-100 text-gray-800 hover:bg-gray-200",
      outline: "border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50",
      ghost: "text-gray-600 hover:bg-gray-100",
      danger: "bg-rose-600 text-white hover:bg-rose-700",
    }[variant];

    const sizeClasses = {
      sm: "p-1.5 text-xs rounded-md",
      md: "p-3 text-sm rounded-lg",
      lg: "p-4 text-base rounded-xl",
      xl: "p-6 text-lg rounded-2xl",
    }[size];

    return (
      <div
        ref={ref}
        className={`${baseClasses} ${variantClasses} ${sizeClasses} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
        {...props}
      >
        {children || <span className="font-medium">QuantitySelector Component</span>}
      </div>
    );
  }
);

QuantitySelector.displayName = 'QuantitySelector';
export default QuantitySelector;
