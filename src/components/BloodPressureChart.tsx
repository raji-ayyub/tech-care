import { DiagnosisHistory } from "@/lib/api";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

interface Props {
  data: DiagnosisHistory[];
}

export default function BloodPressureChart({ data }: Props) {
  const chartData = data
    .slice()
    .reverse()
    .map((item) => ({
      month: `${item.month.slice(0, 3)}, ${item.year}`,
      systolic: item.blood_pressure.systolic.value,
      diastolic: item.blood_pressure.diastolic.value,
    }));

  const latest = chartData[chartData.length - 1];

  return (
    <div className="rounded-3xl bg-[#F4F0FE] p-6">
      <div className="flex justify-between gap-8">
        {/* left */}
        <div className="flex-1">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-[#072635]">
              Blood Pressure
            </h3>

            <button className="flex items-center gap-2 text-sm text-[#707070]">
              Last 6 months
              <span>⌄</span>
            </button>
          </div>

          <div className="h-[230px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{
                  top: 10,
                  right: 10,
                  left: -20,
                  bottom: 0,
                }}
              >
                <CartesianGrid
                  vertical={false}
                  stroke="#E5E7EB"
                  strokeDasharray="0"
                />

                <XAxis
                  dataKey="month"
                  tick={{
                    fill: "#6B7280",
                    fontSize: 12,
                  }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  domain={[60, 180]}
                  ticks={[60, 80, 100, 120, 140, 160, 180]}
                  tick={{
                    fill: "#6B7280",
                    fontSize: 12,
                  }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  cursor={{
                    stroke: "#E879F9",
                    strokeWidth: 1,
                  }}
                  contentStyle={{
                    borderRadius: 12,
                    border: "none",
                    boxShadow: "0 8px 30px rgba(0,0,0,.08)",
                  }}
                />

                <Line
                  type="monotone"
                  dataKey="systolic"
                  stroke="#E66FD2"
                  strokeWidth={3}
                  dot={{
                    r: 5,
                    fill: "#E66FD2",
                    stroke: "#fff",
                    strokeWidth: 2,
                  }}
                  activeDot={{
                    r: 7,
                  }}
                />

                <Line
                  type="monotone"
                  dataKey="diastolic"
                  stroke="#7B6EE6"
                  strokeWidth={3}
                  dot={{
                    r: 5,
                    fill: "#7B6EE6",
                    stroke: "#fff",
                    strokeWidth: 2,
                  }}
                  activeDot={{
                    r: 7,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* rihgt */}
        <div className="w-[170px] space-y-6 pt-2">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[#E66FD2]" />
              <span className="font-medium text-[#072635]">
                Systolic
              </span>
            </div>

            <p className="text-3xl font-bold text-[#072635]">
              {latest?.systolic}
            </p>

            <p className="mt-1 text-sm text-[#6B7280]">
              ▲ Higher than Average
            </p>
          </div>

          <div className="h-px bg-[#E2E8F0]" />

          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[#7B6EE6]" />
              <span className="font-medium text-[#072635]">
                Diastolic
              </span>
            </div>

            <p className="text-3xl font-bold text-[#072635]">
              {latest?.diastolic}
            </p>

            <p className="mt-1 text-sm text-[#6B7280]">
              ▼ Lower than Average
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}