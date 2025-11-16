import React from 'react';
import { useAssessment } from '@/context/AssessmentContext';
import { assessmentData } from '@/lib/assessmentData';

export function ProgressBar() {
  const { state, getProgressPercentage } = useAssessment();
  const progressPercentage = getProgressPercentage();
  
  // Calculate pointer position to be in the middle of current section
  const sectionWidth = 100 / assessmentData.length;
  const currentSectionIndex = state.isComplete ? assessmentData.length - 1 : state.currentSection - 1;
  const pointerPosition = (currentSectionIndex * sectionWidth) + (sectionWidth / 2);

  return (
    <div className="border-b bg-[#fffdf3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 bg-[#fffdf3]">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Assessment Progress</span>
          <span className="text-sm text-gray-600">{progressPercentage}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 relative overflow-hidden">
          {/* All section colors as background segments */}
          {assessmentData.map((section, index) => {
            const sectionWidth = 100 / assessmentData.length;
            
            return (
              <div
                key={`bg-${section.id}`}
                className={`absolute h-full ${section.color} opacity-30`}
                style={{
                  left: `${index * sectionWidth}%`,
                  width: `${sectionWidth}%`
                }}
              />
            );
          })}
          
          {/* Progress fill */}
          {assessmentData.map((section, index) => {
            const sectionWidth = 100 / assessmentData.length;
            const sectionProgress = Math.min(
              Math.max((progressPercentage - (index * sectionWidth)) / sectionWidth, 0), 
              1
            );
            
            return (
              <div
                key={section.id}
                className={`absolute h-full ${section.color} transition-all duration-500`}
                style={{
                  left: `${index * sectionWidth}%`,
                  width: `${sectionWidth}%`,
                  opacity: sectionProgress > 0 ? 1 : 0,
                  transform: `scaleX(${sectionProgress})`,
                  transformOrigin: 'left'
                }}
              />
            );
          })}
          
        </div>
        
        {/* Pointer triangle below progress bar */}
        <div className="relative h-4 mt-1">
          <div 
            className="absolute transition-all duration-500 shadow-md"
            style={{
              left: `calc(${pointerPosition}% - 8px)`,
              top: '4px',
              width: '0',
              height: '0',
              borderLeft: '8px solid transparent',
              borderRight: '8px solid transparent',
              borderBottom: '10px solid #1f2937'
            }}
          />
        </div>
        <div className="flex justify-between mt-2 text-xs">
          {assessmentData.map((section, index) => (
            <span 
              key={section.id} 
              className={`flex-1 text-center transition-colors ${
                state.currentSection > index + 1 || state.isComplete
                  ? 'font-medium text-gray-800'
                  : state.currentSection === index + 1
                  ? 'font-bold text-gray-900'
                  : 'text-gray-500'
              }`}
            >
              {section.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
