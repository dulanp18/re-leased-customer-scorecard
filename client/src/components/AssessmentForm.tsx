import React, { useEffect, useRef } from 'react';
import { useAssessment } from '@/context/AssessmentContext';
import { QuestionCard } from './QuestionCard';
import { assessmentData } from '@/lib/assessmentData';

export function AssessmentForm() {
  const { state, setAnswer, nextSection, previousSection, completeAssessment, getCurrentSectionData } = useAssessment();
  const currentSectionData = getCurrentSectionData();
  const formRef = useRef<HTMLDivElement>(null);

  if (!currentSectionData) {
    return null;
  }

  // Scroll to first question when section changes
  useEffect(() => {
    if (formRef.current) {
      const firstQuestion = formRef.current.querySelector('[data-question-number="1"]');
      if (firstQuestion) {
        firstQuestion.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'center' 
        });
      }
    }
  }, [state.currentSection]);

  const canProceed = () => {
    if (!currentSectionData) return false;
    
    // Get all questions including conditionally hidden ones
    const allQuestions = assessmentData[state.currentSection - 1]?.questions || [];
    
    // Check if all visible questions are answered
    const visibleAnswered = currentSectionData.questions.every(q => state.answers[q.id] !== undefined);
    
    // Auto-assign scores for conditional questions that are hidden (including cross-section dependencies)
    assessmentData.forEach(section => {
      section.questions.forEach(question => {
        if (question.conditional && section.id === state.currentSection && !currentSectionData.questions.includes(question)) {
          const dependentScores = question.conditional.dependsOn.map(id => state.answers[id]).filter(s => s !== undefined);
          
          if (dependentScores.length === question.conditional.dependsOn.length) {
            const averageScore = dependentScores.reduce((sum, s) => sum + s, 0) / dependentScores.length;
            
            if (averageScore < question.conditional.minAverageScore && state.answers[question.id] === undefined) {
              // Auto-assign lowest score
              setTimeout(() => setAnswer(question.id, 0), 0);
            }
          }
        }
      });
    });
    
    return visibleAnswered;
  };

  const handleNext = () => {
    if (state.currentSection === assessmentData.length) {
      completeAssessment();
    } else {
      nextSection();
    }
  };

  return (
    <div className="animate-fade-in" ref={formRef}>
      <div className="rounded-xl shadow-lg border-2 border-slate-400 mb-8 overflow-hidden backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-[1.01]" style={{ backgroundColor: '#FFFDF3' }}>
        <div className="flex items-center p-6 mb-6 border-b bg-[#0c0d0d]">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center mr-4 bg-[#070808]">
            <i className={`${currentSectionData.icon} text-white text-xl`}></i>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#ebecf0]">{currentSectionData.name}</h2>
            <p className="text-[#ebeced]">{currentSectionData.description}</p>
          </div>
        </div>
        
        <div className="p-6 bg-[#fffdf3]">

          {currentSectionData.questions.map((question, index) => (
            <QuestionCard
              key={question.id}
              question={question}
              questionNumber={index + 1}
            />
          ))}

          {/* Question Counter */}
          <div className="text-center py-4">
            <span className="text-sm text-gray-600">
              Questions answered: {currentSectionData.questions.filter(q => state.answers[q.id] !== undefined).length} of {currentSectionData.questions.length}
            </span>
            {currentSectionData.questions.length < (assessmentData[state.currentSection - 1]?.questions.length || 0) && (
              <div className="text-xs text-gray-500 mt-1">
                Some questions are hidden based on your previous answers
              </div>
            )}
          </div>

          <div className="flex justify-between pt-6 border-t">
            <button
              onClick={previousSection}
              disabled={state.currentSection === 1}
              className={`px-6 py-2 transition-colors ${
                state.currentSection === 1
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <i className="fas fa-arrow-left mr-2"></i>Previous
            </button>
            <button
              onClick={handleNext}
              disabled={!canProceed()}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                canProceed()
                  ? 'bg-black text-white hover:bg-black'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {state.currentSection === assessmentData.length ? 'Complete Assessment' : 'Next Section'}
              <i className="fas fa-arrow-right ml-2"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
