import { Patient } from '@/lib/api';

interface PatientInfoProps {
  patient: Patient;
}
import Image from 'next/image';


// import ArrowDownIcon from "@/assets/ArrowDown.svg";
import CalenderIcon from "@/assets/BirthIcon.svg";
import FemaleIcon from "@/assets/FemaleIcon.svg";
import MaleIcon from "@/assets/MaleIcon.svg";
import PhoneIcon from "@/assets/PhoneIcon.svg";
import ShieldIcon from "@/assets/InsuranceIcon.svg";






export default function PatientInfo({ patient }: PatientInfoProps) {
  return (
    <div className="bg-white rounded-2xl p-4 pt-6 shadow-sm">
      <div className="flex flex-col items-center text-center mb-6">
        <div className="w-24 h-24 rounded-full bg-gray-200 mb-3 overflow-hidden">
          {patient.profile_picture && (
            <img 
              src={patient.profile_picture} 
              alt={patient.name}
              className="w-full h-full object-cover"
            />
          )}
        </div>
        <h3 className="text-xl font-bold text-[#1A1A2E]">{patient.name}</h3>
      </div>

      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <Image alt="" src={CalenderIcon}/>
          <div>
            <p className="text-sm text-[#6B7280]">Date of Birth</p>
            <p className="font-medium text-gray-700">{new Date(patient.date_of_birth).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
            {/* check gender for icon */}
            {patient.gender == "Male" && (
                <Image alt='icon' src={MaleIcon}/>
            )}
            {patient.gender == "Female" && (
                <Image alt='icon' src={FemaleIcon}/>
            )}

          <div>
            <p className="text-sm text-[#6B7280]">Gender</p>
            <p className="font-medium text-gray-700">{patient.gender}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Image alt="" src={PhoneIcon}/>
          <div>
            <p className="text-sm text-[#6B7280]">Contact Info</p>
            <p className="font-medium text-gray-700">{patient.phone_number}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Image alt="" src={PhoneIcon}/>
          <div>
            <p className="text-sm text-[#6B7280]">Emergency Contact</p>
            <p className="font-medium text-gray-700">{patient.emergency_contact}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Image alt="" src={ShieldIcon}/>
          <div>
            <p className="text-sm text-[#6B7280]">Insurance Provider</p>
            <p className="font-medium text-gray-700">{patient.insurance_type}</p>
          </div>
        </div>

        <div className='py-2'>
            <button className='bg-[#01F0D0] w-[220px] text-center rounded-full h-[41px] flex items-center justify-center mx-auto text-gray-700 font-semibold' >Show All Information</button>
        </div>
      </div>
    </div>
  );
}