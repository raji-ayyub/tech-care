'use client';

import { useEffect, useState } from 'react';
import PatientList from './PatientList';
import PatientInfo from './PatientInfo';
import DiagnosisHistory from './DiagnosisHistory';
import DiagnosticList from './DiagnosticList';
import LabResults from './LabResults';
import { fetchPatients, Patient } from '@/lib/api';
import Header from './Header';




export default function Dashboard() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPatients = async () => {
      try {
        const data = await fetchPatients();
        setPatients(data);
        // Jessica Taylor :  default
        const jessica = data.find(p => p.name === 'Jessica Taylor');
        setSelectedPatient(jessica || data[0]);
      } catch (error) {
        console.error('Failed to load patients:', error);
      } finally {
        setLoading(false);
      }
    };
    loadPatients();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading patient data...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <div className="grid grid-cols-12 gap-6">
          {/* Patient List */}
          <div className="col-span-3">
            <PatientList 
              patients={patients} 
              selectedPatient={selectedPatient}
              onSelectPatient={setSelectedPatient}
            />
          </div>

          {/*  Main Content */}
          <div className="col-span-6 space-y-6">
            {selectedPatient && (
              <>
                <DiagnosisHistory diagnosisHistory={selectedPatient.diagnosis_history} />
                <DiagnosticList diagnosticList={selectedPatient.diagnostic_list || []} />
              </>
            )}
          </div>

          {/* Patient Info */}
          <div className="col-span-3">
            {selectedPatient && (
              <>
                <PatientInfo patient={selectedPatient} />
                <LabResults labResults={selectedPatient.lab_results || []} />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}