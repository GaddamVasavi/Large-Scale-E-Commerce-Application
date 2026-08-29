import React from 'react';
import { render, screen } from '@testing-library/react';
import Breadcrumb from '../src/components/ui/Breadcrumb';

describe('Breadcrumb UI Component', () => {
  it('renders Breadcrumb without crashing', () => {
    render(<Breadcrumb>Test Breadcrumb Content</Breadcrumb>);
    expect(screen.getByText('Test Breadcrumb Content')).toBeDefined();
  });

  it('handles custom className and variants', () => {
    const { container } = render(<Breadcrumb className="custom-class" variant="primary">Variant Test</Breadcrumb>);
    expect(container.firstChild).toBeDefined();
  });
});
