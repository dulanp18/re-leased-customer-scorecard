import React, { useState, useEffect } from 'react';
import { useAssessment } from '@/context/AssessmentContext';
import { assessmentData, performanceTiers, getPerformanceTier } from '@/lib/assessmentData';
import { EmailCaptureModal } from './EmailCaptureModal';

// Declare HubSpot global type
declare global {
  interface Window {
    hbspt: {
      forms: {
        create: (options: {
          portalId: string;
          formId: string;
          region: string;
          target?: string;
        }) => void;
      };
    };
  }
}

export function ResultsDashboard() {
  const { state, resetAssessment, getRecommendationsData } = useAssessment();
  const recommendations = getRecommendationsData();
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [userInfo, setUserInfo] = useState<{ email: string; companyName: string } | null>(null);
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);

  // Get top 3 priority recommendations (lowest scoring sections)
  const getTop3Recommendations = () => {
    return recommendations
      .sort((a, b) => a.score - b.score) // Sort by score ascending (lowest first)
      .slice(0, 3); // Get top 3
  };

  // Generate scorecard summary for HubSpot hidden field
  const generateScorecardSummary = () => {
    const completionDate = new Date().toLocaleString();
    let summary = `REAL ESTATE BUSINESS SCORECARD ASSESSMENT\n`;
    summary += `Completed: ${completionDate}\n`;
    summary += `Overall Score: ${state.overallScore}/100 (${state.performanceTier})\n\n`;
    
    // Add detailed breakdown for each section
    assessmentData.forEach((section, sectionIndex) => {
      const sectionScore = state.sectionScores[sectionIndex] || 0;
      const sectionTier = getPerformanceTier(sectionScore);
      
      summary += `${section.name.toUpperCase()}: ${sectionScore}/100 (${sectionTier})\n`;
      summary += `${section.description}\n\n`;
      
      // Add questions and answers for this section
      section.questions.forEach(question => {
        const answer = state.answers[question.id];
        if (answer !== undefined) {
          const userInput = state.userInputs[question.id];
          if (question.isNumericInput && userInput !== undefined) {
            // For numeric input questions, show the actual number without scoring
            summary += `Q: ${question.text}\n`;
            summary += `A: ${userInput} (Data collection only)\n\n`;
          } else {
            // For multiple choice questions, show the selected option
            const selectedOption = question.options.find(opt => opt.score === answer);
            summary += `Q: ${question.text}\n`;
            summary += `A: ${selectedOption ? selectedOption.label : 'No answer'} (Score: ${answer}/4)\n\n`;
          }
        }
      });
      
      // Add recommendations for this section
      const sectionRec = recommendations.find(rec => rec.section === section.name);
      if (sectionRec && sectionRec.recommendations.length > 0) {
        summary += `Key Recommendations:\n`;
        sectionRec.recommendations.slice(0, 3).forEach((rec, index) => {
          summary += `${index + 1}. ${rec}\n`;
        });
      }
      summary += '\n' + '='.repeat(50) + '\n\n';
    });
    
    // Add priority areas summary
    const priorityAreas = getTop3Recommendations();
    summary += `TOP 3 PRIORITY AREAS FOR IMPROVEMENT:\n`;
    priorityAreas.forEach((area, index) => {
      summary += `${index + 1}. ${area.section}: ${area.score}/100 (${area.tier})\n`;
    });
    
    return summary;
  };

  useEffect(() => {
    // Load HubSpot forms script
    const script = document.createElement('script');
    script.src = '//js.hsforms.net/forms/embed/v2.js';
    script.charset = 'utf-8';
    script.type = 'text/javascript';
    script.onload = () => {
      // Initialize HubSpot form after script loads
      if ((window as any).hbspt) {
        // Check if assessment data is available
        if (!state || !state.sectionScores || state.sectionScores.length === 0) {
          console.warn('Assessment data not available for form creation');
        }
        
        let scorecardData = '';
        try {
          scorecardData = generateScorecardSummary();
          console.log('Generated scorecard data for form, length:', scorecardData.length);
        } catch (error) {
          console.error('Error generating scorecard data:', error);
          scorecardData = 'Error generating scorecard data';
        }
        
        (window as any).hbspt.forms.create({
          portalId: "2560844",
          formId: "83c78e2c-55f2-460b-b4d1-7811f984484b",
          region: "na1",
          target: "#hubspot-form-container",

          onBeforeFormSubmit: function(form: any) {
            console.log('Setting scorecard data before form submission...');
            try {
              if (!state || !state.sectionScores || state.sectionScores.length === 0) {
                console.warn('Assessment data not available');
                return;
              }
              
              const scorecardData = generateScorecardSummary();
              console.log('Generated scorecard data, length:', scorecardData.length);
              
              // Set the main scorecard data
              const scorecardField = document.querySelector('input[name*="scorecard"]') as HTMLInputElement;
              if (scorecardField) {
                scorecardField.value = scorecardData;
                console.log('✅ Scorecard data set successfully');
                console.log('Field name:', scorecardField.name);
                console.log('Data being sent (first 500 chars):', scorecardData.substring(0, 500) + '...');
                console.log('Full data length:', scorecardData.length);
              } else {
                console.warn('❌ Scorecard field not found');
              }

              // Set category performance tiers for each section
              const categoryFields = [
                'business_foundations_category',
                'lease_management_category', 
                'property_operations_category',
                'financial_operations_category',
                'compliance_governance_category',
                'stakeholder_relations_category'
              ];

              categoryFields.forEach((fieldName, index) => {
                const categoryField = document.querySelector(`input[name*="${fieldName}"]`) as HTMLInputElement;
                if (categoryField && state.sectionScores[index] !== undefined) {
                  const sectionScore = state.sectionScores[index];
                  const performanceTier = getPerformanceTier(sectionScore);
                  categoryField.value = performanceTier;
                  console.log(`✅ Set ${fieldName}: ${performanceTier} (Score: ${sectionScore})`);
                } else {
                  console.warn(`❌ Field not found: ${fieldName}`);
                }
              });

              // Set numeric values for specific fields
              // Number of leases/tenancies (q2_6)
              const tenanciesValue = state.userInputs['q2_6'];
              if (tenanciesValue !== undefined) {
                const tenanciesField = document.querySelector('input[name*="tenancies"]') as HTMLInputElement;
                if (tenanciesField) {
                  tenanciesField.value = String(tenanciesValue);
                  console.log(`✅ Set tenancies field: ${tenanciesValue}`);
                } else {
                  console.warn('❌ Tenancies field not found');
                }
              }

              // Number of team members (q3_6)
              const teamMembersValue = state.userInputs['q3_6'];
              if (teamMembersValue !== undefined) {
                const employeesField = document.querySelector('input[name*="employees"]') as HTMLInputElement;
                if (employeesField) {
                  employeesField.value = String(teamMembersValue);
                  console.log(`✅ Set employees field: ${teamMembersValue}`);
                } else {
                  console.warn('❌ Employees field not found');
                }
              }
            } catch (error) {
              console.error('Error setting scorecard data:', error);
            }
          },

          onFormSubmitted: function($form: any) {
            // Form has been successfully submitted
            console.log('Form submitted successfully');
            setIsFormSubmitted(true);
          }
        });
      }
    };
    document.head.appendChild(script);

    // Cleanup function
    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  const generateVisualPDF = async () => {
    // If form is submitted, generate PDF directly without requiring userInfo
    if (!userInfo && !isFormSubmitted) {
      setShowEmailModal(true);
      return;
    }

    try {
      // Dynamic imports to avoid build issues
      const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
        import('html2canvas'),
        import('jspdf')
      ]);
      
      // Find the results container (everything above the download button)
      const resultsContainer = document.querySelector('.max-w-4xl.mx-auto.space-y-8') as HTMLElement;
      if (!resultsContainer) {
        alert('Could not find results section to capture');
        return;
      }

      // Temporarily hide the download button section during capture
      const downloadButtonSection = resultsContainer.querySelector('div.mt-8.text-center') as HTMLElement;
      const originalDisplay = downloadButtonSection?.style.display || '';
      if (downloadButtonSection) {
        downloadButtonSection.style.display = 'none';
      }

      // Small delay to ensure DOM updates
      await new Promise(resolve => setTimeout(resolve, 100));

      // Capture the results section as an image
      const canvas = await html2canvas(resultsContainer, {
        scale: 1.5, // Good quality without being too large
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#FFFDF3',
        logging: false,
        width: resultsContainer.scrollWidth,
        height: resultsContainer.scrollHeight
      });

      // Restore the download button section
      if (downloadButtonSection) {
        downloadButtonSection.style.display = originalDisplay;
      }

      const imgData = canvas.toDataURL('image/png', 0.9);
      
      // Create PDF with appropriate sizing
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      // Set the background color to match the app (#FFFDF3)
      pdf.setFillColor(255, 253, 243); // #FFFDF3
      pdf.rect(0, 0, pdfWidth, pdfHeight, 'F');
      
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      
      // Calculate scaling to fit the image on the page
      const ratio = Math.min(pdfWidth / imgWidth, (pdfHeight - 20) / imgHeight);
      const scaledWidth = imgWidth * ratio;
      const scaledHeight = imgHeight * ratio;
      
      // Center the image on the page
      const x = (pdfWidth - scaledWidth) / 2;
      const y = 10; // Leave some margin at top

      // Add the captured image to PDF
      pdf.addImage(imgData, 'PNG', x, y, scaledWidth, scaledHeight);
      
      // Add minimal footer
      pdf.setFontSize(8);
      pdf.setTextColor(107, 114, 128);
      const companyName = userInfo?.companyName || 'Assessment Report';
      pdf.text(`${companyName} | Generated ${new Date().toLocaleDateString()}`, 10, pdfHeight - 5);
      
      const fileName = userInfo?.companyName ? `${userInfo.companyName}-assessment-report.pdf` : 'business-assessment-report.pdf';
      pdf.save(fileName);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('There was an error generating the PDF report. Please try again.');
    }
  };

  const shareResults = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Re-Leased Assessment Results',
        text: `I scored ${state.overallScore}/100 (${state.performanceTier}) on the Re-Leased Business Assessment!`,
        url: window.location.href
      });
    } else {
      // Fallback: copy to clipboard
      const shareText = `I scored ${state.overallScore}/100 (${state.performanceTier}) on the Re-Leased Business Assessment!`;
      navigator.clipboard.writeText(shareText).then(() => {
        alert('Results copied to clipboard!');
      });
    }
  };

  const getPerformanceColor = (score: number) => {
    if (score >= 85) return 'text-white';
    if (score >= 70) return 'text-white';
    if (score >= 50) return 'text-white';
    return 'text-white';
  };

  const getPerformanceBgColor = (score: number) => {
    if (score >= 85) return 'bg-[#5A947A]'; // Leading - Copper Green
    if (score >= 70) return 'bg-[#4A6B85]'; // Proficient - Steel Blue
    if (score >= 50) return 'bg-[#D4A574]'; // Developing - Brass Yellow
    return 'bg-[#D16847]'; // Foundational - Rust Red
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">Assessment Complete!</h1>
        <p className="text-lg text-gray-600">Your comprehensive business scorecard is ready</p>
      </div>
      
      {/* Overall Score Card */}
      <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Overall Performance</h2>
        <div className="flex flex-col items-center space-y-4">
          <div className="text-6xl font-bold text-[#070708]">{state.overallScore}</div>
          <div className="text-xl text-gray-600">out of 100 points</div>
          <div className={`text-2xl font-semibold px-6 py-2 rounded-full ${getPerformanceBgColor(state.overallScore)} ${getPerformanceColor(state.overallScore)}`}>
            {state.performanceTier}
          </div>
        </div>
      </div>

      {!isFormSubmitted ? (
        /* Form Gate - Show form before revealing section details */
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
          {/* Header Section */}
          <div className="text-center max-w-lg mx-auto mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Unlock Your Detailed Results</h3>
            <p className="text-base text-gray-600 mb-4">
              Get your complete section breakdown, personalized recommendations, and step-by-step action plan.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
              <span className="flex items-center"><span className="text-black mr-1">✓</span> Section performance breakdown</span>
              <span className="flex items-center"><span className="text-black mr-1">✓</span> Detailed recommendations</span>
              <span className="flex items-center"><span className="text-black mr-1">✓</span> Customized action plan</span>
            </div>
          </div>
          
          {/* HubSpot Form Container */}
          <div id="hubspot-form-container" className="hubspot-form-wrapper w-full max-w-md mx-auto">
            {/* HubSpot form will be loaded here dynamically */}
          </div>
        </div>
      ) : (
        /* Unlocked Content - Show after form submission */
        <>
          {/* Success Alert */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-blue-800">Great work!</h3>
                <p className="mt-1 text-sm text-blue-700">The Re-Leased playbook will be emailed to you shortly. Our team will also be in touch to discuss more personalised recommendations.</p>
              </div>
            </div>
          </div>

          {/* Section Breakdown */}
          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Section Performance</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {assessmentData.map((section, index) => {
                const score = state.sectionScores[index] || 0;
                const tier = Object.entries(performanceTiers).find(([_, range]) => 
                  score >= range.min && score <= range.max
                )?.[0] || 'Foundational';
                
                return (
                  <div key={section.id} className="flex items-center justify-between p-4 rounded-lg border border-gray-200">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${getPerformanceBgColor(score).replace('bg-', 'bg-')}`}></div>
                      <div>
                        <div className="font-semibold text-gray-900">{section.name}</div>
                        <div className="text-sm text-gray-600">{tier}</div>
                      </div>
                    </div>
                    <div className={`text-2xl font-bold px-3 py-1 rounded-lg ${getPerformanceBgColor(score)} ${getPerformanceColor(score)}`}>
                      {score}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
      {/* Email Capture Modal */}
      <EmailCaptureModal
        isOpen={showEmailModal}
        onClose={() => setShowEmailModal(false)}
        onSuccess={(data) => {
          setUserInfo(data);
          setShowEmailModal(false);
          // Generate PDF after email capture
          setTimeout(() => generateVisualPDF(), 100);
        }}
        assessmentData={{
          answers: state.answers,
          sectionScores: state.sectionScores,
          overallScore: state.overallScore,
          performanceTier: state.performanceTier,
        }}
      />
    </div>
  );
}