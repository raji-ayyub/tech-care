import type { DiagnosisHistory } from "@/lib/api";
import BloodPressureChart from "./BloodPressureChart";

import RespiratoryRateIcon from "@/assets/respiratory rate.svg";
import TemperatureIcon from "@/assets/temperature.svg";
import HeartBPMIcon from "@/assets/HeartBPM.svg";
import ArrowDownIcon from "@/assets/ArrowDown.svg"; 

interface DiagnosisHistoryProps {
  diagnosisHistory: DiagnosisHistory[];
}

export default function DiagnosisHistory({
  diagnosisHistory,
}: DiagnosisHistoryProps) {
  if (!diagnosisHistory || diagnosisHistory.length === 0) {
    return (
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-[#072635]">
          Diagnosis History
        </h2>

        <p className="mt-6 text-gray-500">
          No diagnosis history available.
        </p>
      </div>
    );
  }

  const latest = diagnosisHistory[0];

  return (
    <section className="rounded-3xl bg-white p-7 shadow-sm">
      {/* Heading */}
      <h2 className="mb-6 text-[28px] font-bold text-[#072635]">
        Diagnosis History
      </h2>

      {/* Blood Pressure Chart */}
      <BloodPressureChart data={diagnosisHistory} />

      {/* Vitals */}
      <div className="mt-8 grid grid-cols-3 gap-5">
        {/* Respiratory */}
        <div className="rounded-3xl bg-[#D8EEF7] p-6">
          
            <img
              src={RespiratoryRateIcon.src}
              alt="Respiratory Rate"
              className="max-w-[96px] h-[96px]"
            />
         

          <p className="mt-6 text-[15px] text-[#072635]">
            Respiratory Rate
          </p>

          <h3 className="mt-1 text-[34px] font-extrabold leading-none text-[#072635]">
            {latest.respiratory_rate.value}
            <span className="ml-1 text-[26px] font-bold">
              bpm
            </span>
          </h3>

          <p className="mt-5 text-sm text-[#072635]">
            {latest.respiratory_rate.levels}
          </p>
        </div>

        {/* Temperature */}
        <div className="rounded-3xl bg-[#FCE8EC] p-6">
          
            <img
              src={TemperatureIcon.src}
              alt="Temperature"
              className="w-[96px]"
            />
         

          <p className="mt-6 text-[15px] text-[#072635]">
            Temperature
          </p>

          <h3 className="mt-1 text-[34px] font-extrabold leading-none text-[#072635]">
            {latest.temperature.value}
            <span className="text-[24px]">°F</span>
          </h3>

          <p className="mt-5 text-sm text-[#072635]">
            {latest.temperature.levels}
          </p>
        </div>

        {/* Heart Rate */}
        <div className="rounded-3xl bg-[#FCE6F5] p-6">
          
            <img
              src={HeartBPMIcon.src}
              alt="Heart Rate"
              className="w-[96px]"
            />
          

          <p className="mt-6 text-[15px] text-[#072635]">
            Heart Rate
          </p>

          <h3 className="mt-1 text-[34px] font-extrabold leading-none text-[#072635]">
            {latest.heart_rate.value}
            <span className="ml-1 text-[26px] font-bold">
              bpm
            </span>
          </h3>

          <div className="mt-5 flex items-center gap-2">
            <img
              src={ArrowDownIcon.src}
              alt=""
              className="h-4 w-4"
            />

            <span className="text-sm text-[#072635]">
              {latest.heart_rate.levels}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}