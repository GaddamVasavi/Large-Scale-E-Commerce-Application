import React from 'react';
import { render, screen } from '@testing-library/react';
import Card from '../src/components/ui/Card';

describe('Card UI Component', () => {
  it('renders Card without crashing', () => {
    render(<Card>Test Card Content</Card>);
    expect(screen.getByText('Test Card Content')).toBeDefined();
  });

  it('handles custom className and variants', () => {
    const { container } = render(<Card className="custom-class" variant="primary">Variant Test</Card>);
    expect(container.firstChild).toBeDefined();
  });
});
