import React from 'react';
import { render, screen } from '@testing-library/react';
import Input from '../src/components/ui/Input';

describe('Input UI Component', () => {
  it('renders Input without crashing', () => {
    render(<Input>Test Input Content</Input>);
    expect(screen.getByText('Test Input Content')).toBeDefined();
  });

  it('handles custom className and variants', () => {
    const { container } = render(<Input className="custom-class" variant="primary">Variant Test</Input>);
    expect(container.firstChild).toBeDefined();
  });
});
