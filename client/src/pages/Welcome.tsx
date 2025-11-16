import React from 'react';
import { Link } from 'wouter';
import { Building, CheckCircle, BarChart3, FileText, ArrowRight } from 'lucide-react';

export default function Welcome() {
  return (
    <div className="min-h-screen bg-[#FFFDF3]">
      {/* Main Content */}
      <main className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          
          {/* Call to Action */}
          <div className="text-center mb-6">
            <Link href="/assessment">
              <button className="inline-flex items-center px-8 py-4 bg-black text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors text-lg">
                Begin Assessment
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
            </Link>
            <p className="text-sm text-gray-500 mt-4">
              No account required • Results available immediately
            </p>
          </div>

          {/* Rating System */}
          <div className="bg-white rounded-lg border border-gray-200 p-8 mb-12 mt-20">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Understanding Your Scores</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-20 h-12 rounded-lg mx-auto mb-3 flex items-center justify-center" style={{backgroundColor: '#D16847'}}>
                  <span className="text-white font-bold text-lg">0-49</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Foundational</h4>
                <p className="text-sm text-gray-600">Basic systems in place, significant room for improvement</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-12 rounded-lg mx-auto mb-3 flex items-center justify-center" style={{backgroundColor: '#D4A574'}}>
                  <span className="text-white font-bold text-lg">50-69</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Developing</h4>
                <p className="text-sm text-gray-600">Good foundation with opportunities for optimization</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-12 rounded-lg mx-auto mb-3 flex items-center justify-center" style={{backgroundColor: '#4A6B85'}}>
                  <span className="text-white font-bold text-lg">70-84</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Proficient</h4>
                <p className="text-sm text-gray-600">Strong systems and processes in place</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-12 rounded-lg mx-auto mb-3 flex items-center justify-center" style={{backgroundColor: '#5A947A'}}>
                  <span className="text-white font-bold text-lg">85-100</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Leading</h4>
                <p className="text-sm text-gray-600">Industry-leading practices and technology adoption</p>
              </div>
            </div>
          </div>

          {/* Features Description */}
          <div className="text-center mb-12">
            <div className="rounded-lg p-8 text-[#000000] bg-[#fffdf3]">
              <h3 className="text-[#0d0d0d] font-bold text-[21px] mt-[45px] mb-[45px]">Access real insights and personalised recommendations within minutes.</h3>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}