import React from 'react';
import { render, screen } from '@testing-library/react';
import Tabs from '../src/components/ui/Tabs';

describe('Tabs UI Component', () => {
  it('renders Tabs without crashing', () => {
    render(<Tabs>Test Tabs Content</Tabs>);
    expect(screen.getByText('Test Tabs Content')).toBeDefined();
  });

  it('handles custom className and variants', () => {
    const { container } = render(<Tabs className="custom-class" variant="primary">Variant Test</Tabs>);
    expect(container.firstChild).toBeDefined();
  });
});
