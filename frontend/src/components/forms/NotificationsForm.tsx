import React, { useState } from 'react';
import { NOTIFICATIONS_FORM_FIELDS, validateNotificationsForm } from '../../forms/notificationsFormConfig';

export interface NotificationsFormProps {
  initialValues?: Record<string, any>;
  onSubmit?: (values: Record<string, any>) => void;
  onCancel?: () => void;
  isSubmitting?: boolean;
}

/**
 * Enterprise Form Component for Notifications Domain
 */
export const NotificationsForm: React.FC<NotificationsFormProps> = ({
  initialValues = {},
  onSubmit,
  onCancel,
  isSubmitting = false,
}) => {
  const [formData, setFormData] = useState<Record<string, any>>({
    name: '',
    status: 'ACTIVE',
    isActive: true,
    description: '',
    ...initialValues,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (name: string, value: any) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateNotificationsForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (onSubmit) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <div className="border-b border-slate-100 pb-4">
        <h3 className="text-lg font-bold text-slate-900">Notifications Details</h3>
        <p className="text-xs text-slate-500 mt-1">Provide comprehensive parameters for notifications domain management.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {NOTIFICATIONS_FORM_FIELDS.map(field => (
          <div key={field.name} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              {field.label} {field.required && <span className="text-rose-500">*</span>}
            </label>

            {field.type === 'textarea' ? (
              <textarea
                value={formData[field.name] || ''}
                onChange={e => handleChange(field.name, e.target.value)}
                placeholder={field.placeholder}
                rows={4}
                className="w-full text-sm rounded-xl border border-slate-200 p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            ) : field.type === 'select' ? (
              <select
                value={formData[field.name] || field.defaultValue}
                onChange={e => handleChange(field.name, e.target.value)}
                className="w-full text-sm rounded-xl border border-slate-200 p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white transition-all"
              >
                {field.options?.map(opt => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            ) : field.type === 'checkbox' ? (
              <div className="flex items-center gap-2 mt-2">
                <input
                  type="checkbox"
                  checked={!!formData[field.name]}
                  onChange={e => handleChange(field.name, e.target.checked)}
                  className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                />
                <span className="text-xs text-slate-600">{field.helpText || 'Enable'}</span>
              </div>
            ) : (
              <input
                type={field.type}
                value={formData[field.name] || ''}
                onChange={e => handleChange(field.name, e.target.value)}
                placeholder={field.placeholder}
                className="w-full text-sm rounded-xl border border-slate-200 p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            )}

            {errors[field.name] && (
              <p className="text-xs text-rose-500 mt-1 font-medium">{errors[field.name]}</p>
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm font-semibold rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-6 py-2 text-sm font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-all shadow-md disabled:opacity-50"
        >
          {isSubmitting ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
};

export default NotificationsForm;
