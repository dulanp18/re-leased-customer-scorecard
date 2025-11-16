import React, { createContext, useContext, useState, ReactNode } from 'react';
import { assessmentData, calculateSectionScore, calculateOverallScore, getPerformanceTier, getRecommendations } from '@/lib/assessmentData';

interface AssessmentState {
  currentSection: number;
  answers: Record<string, number>;
  userInputs: Record<string, string | number>; // Store actual user inputs for numeric questions
  sectionScores: number[];
  overallScore: number;
  performanceTier: string;
  isComplete: boolean;
}

interface AssessmentContextType {
  state: AssessmentState;
  setAnswer: (questionId: string, score: number, userInput?: string | number) => void;
  nextSection: () => void;
  previousSection: () => void;
  completeAssessment: () => void;
  resetAssessment: () => void;
  getProgressPercentage: () => number;
  getCurrentSectionData: () => typeof assessmentData[0] | undefined;
  getRecommendationsData: () => ReturnType<typeof getRecommendations>;
}

const AssessmentContext = createContext<AssessmentContextType | undefined>(undefined);

// Initialize auto-populated scores for hidden questions
const getInitialAnswers = () => {
  const answers: Record<string, number> = {};
  
  assessmentData.forEach(section => {
    section.questions.forEach(question => {
      if (question.hidden && question.autoPopulatedScore !== undefined) {
        answers[question.id] = question.autoPopulatedScore;
      }
    });
  });
  
  return answers;
};

const initialState: AssessmentState = {
  currentSection: 1,
  answers: getInitialAnswers(),
  userInputs: {},
  sectionScores: [],
  overallScore: 0,
  performanceTier: 'Foundational',
  isComplete: false,
};

export function AssessmentProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AssessmentState>(initialState);

  const setAnswer = (questionId: string, score: number, userInput?: string | number) => {
    setState(prev => {
      const newAnswers = {
        ...prev.answers,
        [questionId]: score
      };
      
      const newUserInputs = {
        ...prev.userInputs,
        ...(userInput !== undefined ? { [questionId]: userInput } : {})
      };

      // Check if this answer affects any conditional questions across all sections
      assessmentData.forEach(section => {
        section.questions.forEach(question => {
          if (question.conditional) {
            const dependentScores = question.conditional.dependsOn.map(id => newAnswers[id]).filter(s => s !== undefined);
            
            // If all dependent questions are answered
            if (dependentScores.length === question.conditional.dependsOn.length) {
              const averageScore = dependentScores.reduce((sum, s) => sum + s, 0) / dependentScores.length;
              
              // If below threshold, automatically assign lowest score (0)
              if (averageScore < question.conditional.minAverageScore) {
                newAnswers[question.id] = 0;
              }
            }
          }
        });
      });

      return {
        ...prev,
        answers: newAnswers,
        userInputs: newUserInputs
      };
    });
  };

  const nextSection = () => {
    setState(prev => {
      if (prev.currentSection < assessmentData.length) {
        return {
          ...prev,
          currentSection: prev.currentSection + 1
        };
      }
      return prev;
    });
  };

  const previousSection = () => {
    setState(prev => {
      if (prev.currentSection > 1) {
        return {
          ...prev,
          currentSection: prev.currentSection - 1
        };
      }
      return prev;
    });
  };

  const completeAssessment = () => {
    setState(prev => {
      // Calculate section scores
      const sectionScores = assessmentData.map(section => 
        calculateSectionScore(prev.answers, section.id)
      );
      
      // Calculate overall score
      const overallScore = calculateOverallScore(sectionScores);
      
      // Get performance tier
      const performanceTier = getPerformanceTier(overallScore);
      
      return {
        ...prev,
        sectionScores,
        overallScore,
        performanceTier,
        isComplete: true
      };
    });
  };

  const resetAssessment = () => {
    setState(initialState);
  };

  const getProgressPercentage = () => {
    if (state.isComplete) return 100;
    return Math.round((state.currentSection / assessmentData.length) * 100);
  };

  const getCurrentSectionData = () => {
    const section = assessmentData.find(section => section.id === state.currentSection);
    if (!section) return undefined;

    // Filter out hidden questions and conditional questions that shouldn't be shown
    const filteredQuestions = section.questions.filter(question => {
      // Skip hidden questions (auto-populated for existing customers)
      if (question.hidden) return false;
      
      // Handle conditional questions
      if (!question.conditional) return true;

      const dependentScores = question.conditional.dependsOn.map(id => state.answers[id]).filter(s => s !== undefined);
      
      // If not all dependent questions are answered, don't show
      if (dependentScores.length !== question.conditional.dependsOn.length) {
        return false;
      }

      const averageScore = dependentScores.reduce((sum, s) => sum + s, 0) / dependentScores.length;
      return averageScore >= question.conditional.minAverageScore;
    });

    return {
      ...section,
      questions: filteredQuestions
    };
  };

  const getRecommendationsData = () => {
    return getRecommendations(state.sectionScores);
  };

  return (
    <AssessmentContext.Provider value={{
      state,
      setAnswer,
      nextSection,
      previousSection,
      completeAssessment,
      resetAssessment,
      getProgressPercentage,
      getCurrentSectionData,
      getRecommendationsData
    }}>
      {children}
    </AssessmentContext.Provider>
  );
}

export function useAssessment() {
  const context = useContext(AssessmentContext);
  if (context === undefined) {
    throw new Error('useAssessment must be used within an AssessmentProvider');
  }
  return context;
}
