import React, { useState } from 'react';

export interface NewsletterModalProps {
  className?: string;
  isOpen?: boolean;
  onClose?: () => void;
  [key: string]: any;
}

/**
 * NewsletterModal
 * First-time visitor newsletter signup popup with discount coupon incentive
 */
export const NewsletterModal: React.FC<NewsletterModalProps> = ({
  className = '',
  isOpen = false,
  onClose,
  ...props
}) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className={`transition-all duration-200 ${className}`} {...props}>
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-slate-900">NewsletterModal</span>
          <span className="text-xs text-slate-500">First-time visitor newsletter signup popup with discount coupon incentive</span>
        </div>
      </div>
    </div>
  );
};

export default NewsletterModal;
