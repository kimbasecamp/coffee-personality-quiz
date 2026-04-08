'use client';

interface ProgressBarProps {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = (current / total) * 100;

  return (
    <div className="w-full max-w-2xl mb-8">
      <div className="flex justify-between items-center mb-2">
        <p className="text-sm text-[#5C3D2E]">
          Question {current} of {total}
        </p>
        <p className="text-sm text-[#D4A574] font-semibold">{Math.round(percentage)}%</p>
      </div>
      <div className="w-full h-2 bg-[#E8D5C4] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#D4A574] rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
