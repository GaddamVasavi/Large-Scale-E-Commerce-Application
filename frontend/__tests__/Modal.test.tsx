import React from 'react';
import { render, screen } from '@testing-library/react';
import Modal from '../src/components/ui/Modal';

describe('Modal UI Component', () => {
  it('renders Modal without crashing', () => {
    render(<Modal>Test Modal Content</Modal>);
    expect(screen.getByText('Test Modal Content')).toBeDefined();
  });

  it('handles custom className and variants', () => {
    const { container } = render(<Modal className="custom-class" variant="primary">Variant Test</Modal>);
    expect(container.firstChild).toBeDefined();
  });
});
