import React from 'react';
import { Loader2 } from 'lucide-react';
import { classNames } from '../../utils/helpers';

export const Spinner = ({ className }: { className?: string }) => (
  <Loader2 className={classNames('h-6 w-6 animate-spin text-primary-600', className)} />
);

export const ButtonSpinner = () => (
  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
);

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: string | number;
  height?: string | number;
  rounded?: 'sm' | 'md' | 'lg' | 'full' | 'none';
}

export const Skeleton = ({
  className,
  width = '100%',
  height = '1rem',
  rounded = 'md',
  ...rest
}: SkeletonProps) => {
  const roundedClasses = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    full: 'rounded-full',
  };

  return (
    <div
      className={classNames('animate-pulse bg-neutral-200', roundedClasses[rounded], className)}
      style={{ width, height }}
      {...rest}
    />
  );
};

export const PageLoader = ({ message = 'Loading...' }: { message?: string }) => (
  <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
    <Spinner className="h-10 w-10" />
    {message && <p className="text-neutral-500 text-sm font-medium">{message}</p>}
  </div>
);

export const Loading = {
  Spinner,
  Skeleton,
  PageLoader,
  ButtonSpinner,
};
