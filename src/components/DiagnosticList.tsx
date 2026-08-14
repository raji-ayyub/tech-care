import { Diagnostic } from '@/lib/api';

interface DiagnosticListProps {
  diagnosticList: Diagnostic[];
}

export default function DiagnosticList({ diagnosticList }: DiagnosticListProps) {
  if (!diagnosticList || diagnosticList.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <h2 className="text-xl font-bold mb-4 text-[#1A1A2E]">Diagnostic List</h2>
        <p className="text-gray-500">No diagnostics available</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <h2 className="text-xl font-bold mb-4 text-[#1A1A2E]">Diagnostic List</h2>
      <div className="overflow-x-auto">
        <table className="w-full ">
          <thead className='w-full'>
            <tr className="w-[80%] rounded-full bg-[#F5F7FA]">
              <th className="text-left p-3 text-sm font-medium text-[#6B7280]">Problem/Diagnosis</th>
              <th className="text-left p-3 text-sm font-medium text-[#6B7280]">Description</th>
              <th className="text-left p-3 text-sm font-medium text-[#6B7280]">Status</th>
            </tr>
          </thead>
          <tbody>
            {diagnosticList.map((diagnostic, index) => (
              <tr key={index} className="border-b border-gray-100">
                <td className="p-3 text-sm text-[#6B7280] font-medium">{diagnostic.name}</td>
                <td className="p-3 text-sm text-[#6B7280]">{diagnostic.description}</td>
                <td className="p-3 text-sm text-[#6B7280]">{diagnostic.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}