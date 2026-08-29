'use client';

import React from 'react';
import { Modal } from './Modal';
import { Button } from './Button';
import { AlertTriangle, Info, AlertCircle } from 'lucide-react';
import { classNames } from '../../utils/helpers';

export interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'warning' | 'info';
  isLoading?: boolean;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'danger',
  isLoading = false,
}) => {
  const icons = {
    danger: <AlertCircle className="h-6 w-6 text-danger-600" />,
    warning: <AlertTriangle className="h-6 w-6 text-warning-600" />,
    info: <Info className="h-6 w-6 text-primary-600" />,
  };

  const bgColors = {
    danger: 'bg-danger-100',
    warning: 'bg-warning-100',
    info: 'bg-primary-100',
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm" showCloseButton={false}>
      <div className="sm:flex sm:items-start">
        <div className={classNames('mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full sm:mx-0 sm:h-10 sm:w-10', bgColors[variant])}>
          {icons[variant]}
        </div>
        <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
          <h3 className="text-lg font-semibold leading-6 text-neutral-900">
            {title}
          </h3>
          <div className="mt-2">
            <p className="text-sm text-neutral-500">
              {message}
            </p>
          </div>
        </div>
      </div>
      <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse gap-3">
        <Button
          variant={variant === 'info' ? 'primary' : variant}
          onClick={onConfirm}
          isLoading={isLoading}
          className="w-full sm:w-auto mb-2 sm:mb-0"
        >
          {confirmText}
        </Button>
        <Button
          variant="outline"
          onClick={onClose}
          disabled={isLoading}
          className="w-full sm:w-auto"
        >
          {cancelText}
        </Button>
      </div>
    </Modal>
  );
};
