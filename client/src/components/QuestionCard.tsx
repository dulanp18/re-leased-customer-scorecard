import React from 'react';
import { Question } from '@/lib/assessmentData';
import { useAssessment } from '@/context/AssessmentContext';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
}

export function QuestionCard({ question, questionNumber }: QuestionCardProps) {
  const { state, setAnswer, getCurrentSectionData } = useAssessment();
  const currentSection = getCurrentSectionData();
  const selectedValue = state.answers[question.id];

  const handleOptionSelect = (score: number) => {
    setAnswer(question.id, score);
  };

  const handleNumericInput = (value: string) => {
    const numValue = parseInt(value) || 0;
    // These questions are for data collection only - no scoring impact
    setAnswer(question.id, 0, numValue);
  };

  // Skip rendering hidden questions (auto-populated for existing customers)
  if (question.hidden) {
    return null;
  }

  if (question.isNumericInput) {
    return (
      <div className="mb-8" data-question-number={questionNumber}>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {questionNumber}. {question.text}
        </h3>
        <div className="max-w-md">
          <input
            type="number"
            min="0"
            placeholder="Enter number"
            className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 ${
              selectedValue 
                ? `${currentSection?.borderColor} ${currentSection?.bgColor} focus:ring-${currentSection?.color?.replace('bg-', '')}`
                : 'border-gray-200 focus:border-gray-300 focus:ring-gray-200'
            }`}
            onChange={(e) => handleNumericInput(e.target.value)}
            defaultValue={selectedValue ? '' : ''}
          />
          <p className="text-sm text-gray-500 mt-2">
            This information helps us provide more tailored recommendations
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-8" data-question-number={questionNumber}>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        {questionNumber}. {question.text}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {question.options.map((option, index) => {
          const isSelected = selectedValue === option.score;
          const optionLetter = String.fromCharCode(97 + index); // a, b, c, d, e
          
          return (
            <label
              key={index}
              className={`radio-option flex items-start p-3 border rounded-lg cursor-pointer transition-all duration-200 ${
                isSelected
                  ? `${currentSection?.borderColor} ${currentSection?.bgColor}`
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
              onClick={() => handleOptionSelect(option.score)}
            >
              <input
                type="radio"
                name={question.id}
                value={option.score}
                checked={isSelected}
                onChange={() => handleOptionSelect(option.score)}
                className="sr-only"
              />
              <div className={`w-5 h-5 border-2 rounded-full mr-3 mt-0.5 flex items-center justify-center flex-shrink-0 ${
                isSelected ? currentSection?.color?.replace('bg-', 'border-') : 'border-gray-300'
              }`}>
                <div className={`w-2 h-2 rounded-full ${
                  isSelected ? currentSection?.color : 'hidden'
                }`}></div>
              </div>
              <span className={`text-gray-700 text-sm leading-relaxed ${isSelected ? 'font-medium' : ''}`}>
                {optionLetter}) {option.label}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
