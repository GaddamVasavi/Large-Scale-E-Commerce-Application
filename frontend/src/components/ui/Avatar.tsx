import React from 'react';
import { classNames, getInitials } from '../../utils/helpers';
import Image from 'next/image';

export interface AvatarProps {
  src?: string;
  alt?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  fallback?: string;
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = 'Avatar',
  size = 'md',
  fallback,
  className,
}) => {
  const sizeClasses = {
    xs: 'h-6 w-6 text-xs',
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-12 w-12 text-base',
    xl: 'h-16 w-16 text-lg',
  };

  const getFallbackText = () => {
    if (fallback) {
      const parts = fallback.split(' ');
      if (parts.length >= 2) return getInitials(parts[0], parts[1]);
      return fallback.substring(0, 2).toUpperCase();
    }
    return 'U';
  };

  return (
    <div
      className={classNames(
        'relative inline-flex items-center justify-center rounded-full bg-primary-100 text-primary-700 overflow-hidden shrink-0 font-medium',
        sizeClasses[size],
        className
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 64px) 100vw, 64px"
        />
      ) : (
        <span>{getFallbackText()}</span>
      )}
    </div>
  );
};
