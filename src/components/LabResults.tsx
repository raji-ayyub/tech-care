import { LabResult } from '@/lib/api';

interface LabResultsProps {
  labResults: LabResult[];
}

export default function LabResults({ labResults }: LabResultsProps) {
  if (!labResults || labResults.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-4 shadow-sm mt-4">
        <h2 className="text-xl font-bold mb-4 text-[#1A1A2E]">Lab Results</h2>
        <p className="text-gray-500">No lab results available</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-4 px-0 shadow-sm mt-4">
      <div className="flex px-4 items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-[#1A1A2E]">Lab Results</h2>
        
      </div>
      <div className="space-y-2">
        {labResults.map((result, index) => (
          <div key={index} className="flex items-center justify-between p-2 px-4 hover:bg-[#F5F7FA] rounded-lg transition-colors">
            <span className="text-sm text-gray-600">{result}</span>

            <button className="text-[#6B7280] hover:text-[#1A1A2E]">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}