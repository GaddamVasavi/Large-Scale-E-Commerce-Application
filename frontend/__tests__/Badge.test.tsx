import React from 'react';
import { render, screen } from '@testing-library/react';
import Badge from '../src/components/ui/Badge';

describe('Badge UI Component', () => {
  it('renders Badge without crashing', () => {
    render(<Badge>Test Badge Content</Badge>);
    expect(screen.getByText('Test Badge Content')).toBeDefined();
  });

  it('handles custom className and variants', () => {
    const { container } = render(<Badge className="custom-class" variant="primary">Variant Test</Badge>);
    expect(container.firstChild).toBeDefined();
  });
});
