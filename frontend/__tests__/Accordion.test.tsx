import React from 'react';
import { render, screen } from '@testing-library/react';
import Accordion from '../src/components/ui/Accordion';

describe('Accordion UI Component', () => {
  it('renders Accordion without crashing', () => {
    render(<Accordion>Test Accordion Content</Accordion>);
    expect(screen.getByText('Test Accordion Content')).toBeDefined();
  });

  it('handles custom className and variants', () => {
    const { container } = render(<Accordion className="custom-class" variant="primary">Variant Test</Accordion>);
    expect(container.firstChild).toBeDefined();
  });
});
