import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';

const emailCaptureSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  companyName: z.string().min(1, 'Company name is required'),
});

type EmailCaptureForm = z.infer<typeof emailCaptureSchema>;

interface EmailCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (data: EmailCaptureForm) => void;
  assessmentData: {
    answers: Record<string, number>;
    sectionScores: number[];
    overallScore: number;
    performanceTier: string;
  };
}

export function EmailCaptureModal({ isOpen, onClose, onSuccess, assessmentData }: EmailCaptureModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const form = useForm<EmailCaptureForm>({
    resolver: zodResolver(emailCaptureSchema),
    defaultValues: {
      email: '',
      companyName: '',
    },
  });

  const saveResultsMutation = useMutation({
    mutationFn: async (data: EmailCaptureForm) => {
      const response = await fetch('/api/assessment-results', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          ...assessmentData,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to save assessment results');
      }

      return response.json();
    },
  });

  const handleSubmit = async (data: EmailCaptureForm) => {
    try {
      setIsSubmitting(true);
      await saveResultsMutation.mutateAsync(data);
      onSuccess(data);
      onClose();
    } catch (error) {
      console.error('Failed to save assessment results:', error);
      alert('There was an error saving your results. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Download Your Report</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl"
          >
            ×
          </button>
        </div>

        <p className="text-gray-600 mb-6">
          Enter your details below to receive your comprehensive assessment report.
        </p>

        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              {...form.register('email')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="your.email@company.com"
            />
            {form.formState.errors.email && (
              <p className="text-red-500 text-sm mt-1">{form.formState.errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-1">
              Company Name
            </label>
            <input
              id="companyName"
              type="text"
              {...form.register('companyName')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Your Company Name"
            />
            {form.formState.errors.companyName && (
              <p className="text-red-500 text-sm mt-1">{form.formState.errors.companyName.message}</p>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Saving...' : 'Download Report'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}