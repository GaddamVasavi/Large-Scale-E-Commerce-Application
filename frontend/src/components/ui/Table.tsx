'use client';

import React from 'react';
import { classNames } from '../../utils/helpers';
import { ArrowDownAZ, ArrowUpAZ, ChevronDown, ChevronUp } from 'lucide-react';
import { Skeleton } from './Loading';
import { EmptyState } from './EmptyState';

export interface Column<T> {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (item: T) => React.ReactNode;
}

export interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  isLoading?: boolean;
  emptyMessage?: string;
  onSort?: (key: string) => void;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  className?: string;
}

export function Table<T extends { id?: string | number }>({
  columns,
  data,
  isLoading = false,
  emptyMessage = 'No data available',
  onSort,
  sortBy,
  sortOrder,
  className,
}: TableProps<T>) {
  return (
    <div className={classNames('w-full overflow-x-auto rounded-lg border border-neutral-200 shadow-sm bg-white', className)}>
      <table className="w-full text-left text-sm text-neutral-600">
        <thead className="bg-neutral-50 text-xs uppercase text-neutral-700">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={classNames(
                  'px-6 py-4 font-medium',
                  col.sortable && 'cursor-pointer hover:bg-neutral-100 select-none'
                )}
                onClick={() => col.sortable && onSort?.(col.key)}
              >
                <div className="flex items-center gap-2">
                  {col.label}
                  {col.sortable && sortBy === col.key && (
                    <span className="text-primary-600">
                      {sortOrder === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-200">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <tr key={`skeleton-${i}`}>
                {columns.map((col, j) => (
                  <td key={`skeleton-${i}-${col.key}`} className="px-6 py-4">
                    <Skeleton height="1.25rem" width={j === 0 ? '70%' : '100%'} />
                  </td>
                ))}
              </tr>
            ))
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-6 py-12 text-center text-neutral-500">
                <EmptyState title="No Records Found" description={emptyMessage} />
              </td>
            </tr>
          ) : (
            data.map((row, i) => (
              <tr key={row.id || i} className="hover:bg-neutral-50 transition-colors">
                {columns.map((col) => (
                  <td key={`${row.id || i}-${col.key}`} className="px-6 py-4 whitespace-nowrap">
                    {col.render ? col.render(row) : (row as any)[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
