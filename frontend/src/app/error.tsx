'use client';

import { useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-16 bg-gray-50 text-center">
      <div className="flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-6">
        <AlertTriangle className="w-10 h-10 text-red-600" />
      </div>
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Something went wrong!</h2>
      <p className="text-gray-500 mb-8 max-w-md mx-auto">
        We apologize for the inconvenience. An unexpected error has occurred.
      </p>
      
      {process.env.NODE_ENV === 'development' && (
        <div className="mb-8 p-4 bg-gray-100 rounded text-left overflow-auto max-w-2xl w-full">
          <p className="font-mono text-sm text-red-600 font-semibold">{error.message}</p>
          {error.stack && (
            <pre className="mt-2 text-xs text-gray-600 font-mono whitespace-pre-wrap">
              {error.stack}
            </pre>
          )}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => reset()}
          className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors shadow-sm"
        >
          Try again
        </button>
        <Link 
          href="/"
          className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors shadow-sm"
        >
          Go back home
        </Link>
      </div>
    </div>
  );
}
