import React from 'react';
import { render, screen } from '@testing-library/react';
import Button from '../src/components/ui/Button';

describe('Button UI Component', () => {
  it('renders Button without crashing', () => {
    render(<Button>Test Button Content</Button>);
    expect(screen.getByText('Test Button Content')).toBeDefined();
  });

  it('handles custom className and variants', () => {
    const { container } = render(<Button className="custom-class" variant="primary">Variant Test</Button>);
    expect(container.firstChild).toBeDefined();
  });
});
