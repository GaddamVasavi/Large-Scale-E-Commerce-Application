'use client';

import React, { useState } from 'react';
import { Star, StarHalf } from 'lucide-react';
import { classNames } from '../../utils/helpers';

export interface RatingProps {
  value: number;
  onChange?: (value: number) => void;
  readonly?: boolean;
  size?: 'sm' | 'md' | 'lg';
  showCount?: boolean;
  count?: number;
  className?: string;
}

export const Rating: React.FC<RatingProps> = ({
  value,
  onChange,
  readonly = false,
  size = 'md',
  showCount = false,
  count = 0,
  className,
}) => {
  const [hoverValue, setHoverValue] = useState<number | null>(null);

  const sizeClasses = {
    sm: 'h-3 w-3',
    md: 'h-5 w-5',
    lg: 'h-7 w-7',
  };

  const displayValue = hoverValue !== null ? hoverValue : value;

  const handleMouseEnter = (index: number) => {
    if (!readonly) setHoverValue(index);
  };

  const handleMouseLeave = () => {
    if (!readonly) setHoverValue(null);
  };

  const handleClick = (index: number) => {
    if (!readonly && onChange) onChange(index);
  };

  return (
    <div className={classNames('flex items-center gap-1.5', className)}>
      <div
        className={classNames('flex', !readonly && 'cursor-pointer')}
        onMouseLeave={handleMouseLeave}
      >
        {[1, 2, 3, 4, 5].map((index) => {
          const isFilled = displayValue >= index;
          const isHalf = displayValue >= index - 0.5 && displayValue < index;

          return (
            <div
              key={index}
              className="relative p-0.5"
              onMouseEnter={() => handleMouseEnter(index)}
              onClick={() => handleClick(index)}
            >
              <Star
                className={classNames(
                  sizeClasses[size],
                  isFilled ? 'fill-accent text-accent' : 'text-neutral-300'
                )}
              />
              {isHalf && !isFilled && (
                <div className="absolute top-0.5 left-0.5 overflow-hidden w-[50%]">
                  <Star className={classNames(sizeClasses[size], 'fill-accent text-accent')} />
                </div>
              )}
            </div>
          );
        })}
      </div>
      {showCount && (
        <span className="text-sm text-neutral-500 ml-1">
          {value.toFixed(1)} {count > 0 && `(${count})`}
        </span>
      )}
    </div>
  );
};
