import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-16 bg-gray-50 text-center">
      <h1 className="text-9xl font-extrabold text-blue-600 tracking-widest">404</h1>
      <div className="bg-blue-100 text-blue-600 px-2 text-sm rounded rotate-12 absolute">
        Page Not Found
      </div>
      <div className="mt-8">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
          Oops! The page you're looking for isn't here.
        </h2>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
          You might have the wrong address, or the page may have moved.
        </p>
        <Link 
          href="/" 
          className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors shadow-sm"
        >
          Go back home
        </Link>
      </div>
    </div>
  );
}
