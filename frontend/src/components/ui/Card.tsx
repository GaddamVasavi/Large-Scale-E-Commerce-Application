import React from 'react';
import { classNames } from '../../utils/helpers';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hoverable?: boolean;
}

export const Card = ({
  children,
  className,
  padding = 'md',
  hoverable = false,
  ...rest
}: CardProps) => {
  const paddingStyles = {
    none: '',
    sm: 'p-3',
    md: 'p-5',
    lg: 'p-8',
  };

  return (
    <div
      className={classNames(
        'bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden transition-all',
        hoverable && 'hover:shadow-md hover:border-neutral-300 cursor-pointer',
        paddingStyles[padding],
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className, ...rest }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={classNames('px-5 py-4 border-b border-neutral-100 flex items-center justify-between', className)} {...rest}>
    {children}
  </div>
);

export const CardBody = ({ children, className, ...rest }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={classNames('p-5', className)} {...rest}>
    {children}
  </div>
);

export const CardFooter = ({ children, className, ...rest }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={classNames('px-5 py-4 border-t border-neutral-100 bg-neutral-50', className)} {...rest}>
    {children}
  </div>
);

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;
