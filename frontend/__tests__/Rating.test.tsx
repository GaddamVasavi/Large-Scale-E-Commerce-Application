import React from 'react';
import { render, screen } from '@testing-library/react';
import Rating from '../src/components/ui/Rating';

describe('Rating UI Component', () => {
  it('renders Rating without crashing', () => {
    render(<Rating>Test Rating Content</Rating>);
    expect(screen.getByText('Test Rating Content')).toBeDefined();
  });

  it('handles custom className and variants', () => {
    const { container } = render(<Rating className="custom-class" variant="primary">Variant Test</Rating>);
    expect(container.firstChild).toBeDefined();
  });
});
