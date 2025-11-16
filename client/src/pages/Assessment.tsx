import React from 'react';
import { useAssessment } from '@/context/AssessmentContext';
import { ProgressBar } from '@/components/ProgressBar';
import { AssessmentForm } from '@/components/AssessmentForm';
import { ResultsDashboard } from '@/components/ResultsDashboard';
import { assessmentData } from '@/lib/assessmentData';

export default function Assessment() {
  const { state } = useAssessment();

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FFFDF3' }}>
      {/* Progress Bar */}
      <ProgressBar />
      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-[#fffdf3]">
        {state.isComplete ? <ResultsDashboard /> : <AssessmentForm />}
      </main>

    </div>
  );
}
