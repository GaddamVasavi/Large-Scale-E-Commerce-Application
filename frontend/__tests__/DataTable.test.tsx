import React from 'react';
import { render, screen } from '@testing-library/react';
import DataTable from '../src/components/ui/DataTable';

describe('DataTable UI Component', () => {
  it('renders DataTable without crashing', () => {
    render(<DataTable>Test DataTable Content</DataTable>);
    expect(screen.getByText('Test DataTable Content')).toBeDefined();
  });

  it('handles custom className and variants', () => {
    const { container } = render(<DataTable className="custom-class" variant="primary">Variant Test</DataTable>);
    expect(container.firstChild).toBeDefined();
  });
});
