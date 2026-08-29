/**
 * Dynamic Form Schema & UI Configuration for Notifications
 */

export interface FormFieldDefinition {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'select' | 'checkbox' | 'date' | 'email' | 'password';
  placeholder?: string;
  required?: boolean;
  defaultValue?: any;
  options?: Array<{ label: string; value: any }>;
  helpText?: string;
}

export const NOTIFICATIONS_FORM_FIELDS: FormFieldDefinition[] = [
  {
    name: 'name',
    label: 'Notifications Title / Name',
    type: 'text',
    placeholder: 'Enter descriptive name...',
    required: true,
    defaultValue: '',
  },
  {
    name: 'code',
    label: 'Reference Identifier / SKU Code',
    type: 'text',
    placeholder: 'e.g. REF-2026-X',
    required: false,
    defaultValue: '',
  },
  {
    name: 'description',
    label: 'Detailed Information',
    type: 'textarea',
    placeholder: 'Provide comprehensive details and specifications...',
    required: false,
    defaultValue: '',
  },
  {
    name: 'status',
    label: 'Lifecycle Status',
    type: 'select',
    required: true,
    defaultValue: 'ACTIVE',
    options: [
      { label: 'Active / Published', value: 'ACTIVE' },
      { label: 'Pending Review', value: 'PENDING' },
      { label: 'Draft Mode', value: 'DRAFT' },
      { label: 'Archived', value: 'ARCHIVED' },
    ],
  },
  {
    name: 'isActive',
    label: 'Enable Public Visibility',
    type: 'checkbox',
    required: false,
    defaultValue: true,
    helpText: 'When enabled, this record is visible across storefront navigation and API queries.',
  },
];

export function validateNotificationsForm(formData: Record<string, any>): Record<string, string> {
  const errors: Record<string, string> = {};
  
  if (!formData.name || formData.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters long.';
  }
  
  if (formData.name && formData.name.length > 255) {
    errors.name = 'Name cannot exceed 255 characters.';
  }

  return errors;
}
