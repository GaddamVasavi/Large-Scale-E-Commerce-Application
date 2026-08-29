'use client';

import React, { useEffect } from 'react';
import { classNames } from '../../utils/helpers';
import { X } from 'lucide-react';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  showCloseButton?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  showCloseButton = true,
}) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.body.style.overflow = 'unset';
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-2xl',
    full: 'max-w-[90vw]',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      
      <div className={classNames(
        'relative z-50 w-full bg-white shadow-xl animate-slide-up sm:rounded-lg',
        sizeClasses[size],
        size === 'full' ? 'h-[90vh] overflow-hidden flex flex-col' : 'max-h-[90vh] overflow-y-auto'
      )}>
        {(title || showCloseButton) && (
          <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
            {title && <h3 className="text-lg font-semibold text-neutral-900">{title}</h3>}
            {showCloseButton && (
              <button
                onClick={onClose}
                className="rounded-md p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        )}
        
        <div className={classNames('p-6', size === 'full' ? 'flex-1 overflow-y-auto' : '')}>
          {children}
        </div>
      </div>
    </div>
  );
};
