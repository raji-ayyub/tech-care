import { Patient } from '@/lib/api';

interface PatientListProps {
  patients: Patient[];
  selectedPatient: Patient | null;
  onSelectPatient: (patient: Patient) => void;
}

export default function PatientList({ patients, selectedPatient, onSelectPatient }: PatientListProps) {
  return (
    <div className="bg-white rounded-2xl p-4 px-0 shadow-sm h-[calc(100vh-180px)] overflow-y-auto">
      
      <div className='flex px-4 justify-between items-center mb-4 '>
        <h2 className="text-xl font-bold text-[#1A1A2E] ">Patients</h2>

        <img 
            src='assets/' 
            alt=""
            className="w-4 h-4"
        />

      </div>


      <div className="space-y-2 ">
        {patients.map((patient) => (
          <div
            key={patient.name}
            onClick={() => onSelectPatient(patient)}
            className={`flex items-center gap-3 p-3  cursor-pointer transition-colors ${
              selectedPatient?.name === patient.name
                ? 'bg-[#E8F0FE]'
                : 'hover:bg-gray-50'
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0 overflow-hidden">
              {patient.profile_picture && (
                <img 
                  src={patient.profile_picture} 
                  alt={patient.name}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-[#1A1A2E] truncate">{patient.name}</p>
              <p className="text-sm text-[#6B7280]">
                {patient.gender}, {patient.age}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}