'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-form-hook';
import { Loader2, MailCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useForgotPasswordMutation } from '@/services/authApi';

export default function ForgotPasswordPage() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data: any) => {
    try {
      await forgotPassword(data).unwrap();
      setIsSuccess(true);
      toast.success('Reset link sent to your email');
    } catch (err: any) {
      toast.error(err?.data?.message || 'Failed to send reset link');
    }
  };

  if (isSuccess) {
    return (
      <div className="text-center py-6">
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 mb-6">
          <MailCheck className="h-8 w-8 text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Check your email</h2>
        <p className="text-gray-600 mb-8">
          We have sent a password reset link to your email address.
        </p>
        <Link 
          href="/login"
          className="inline-flex justify-center w-full py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
        >
          Return to Login
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h2 className="mt-2 text-center text-2xl font-bold text-gray-900 mb-2">
        Reset your password
      </h2>
      <p className="text-center text-sm text-gray-600 mb-6">
        Enter your email address and we'll send you a link to reset your password.
      </p>

      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="block text-sm font-medium text-gray-700">Email address</label>
          <div className="mt-1">
            <input
              {...register('email', { 
                required: 'Email is required',
                pattern: {
                  value: /\S+@\S+\.\S+/,
                  message: 'Invalid email address',
                }
              })}
              type="email"
              className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message as string}</p>}
          </div>
        </div>

        <div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Send reset link'}
          </button>
        </div>
      </form>

      <div className="mt-6 text-center">
        <Link href="/login" className="font-medium text-sm text-blue-600 hover:text-blue-500">
          Back to login
        </Link>
      </div>
    </div>
  );
}
