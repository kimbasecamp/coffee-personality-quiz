'use client';

import LoyaltySection from './LoyaltySection';

interface PersonalityResult {
  name: string;
  percentage: number;
  tagline: string;
  coffee: string;
}

interface ResultsProps {
  results: PersonalityResult[];
  topPersonality: PersonalityResult;
  onReset: () => void;
}

const COFFEE_IMAGES: Record<string, string> = {
  'Pour-Over, Single Origin': '🫖',
  'Medium Roast Drip': '☕',
  "Large Drip, Whatever's Fresh": '🥤',
  'Black Coffee, Single Origin': '🖤☕',
  'Caramel Latte': '🤎☕',
};

export default function Results({
  results,
  topPersonality,
  onReset,
}: ResultsProps) {
  return (
    <div className="w-full max-w-2xl">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-[#5C3D2E] mb-2">Your Results</h2>
        <p className="text-lg text-[#9B7653]">
          You're primarily a <span className="font-bold text-[#D4A574]">{topPersonality.name}</span>
        </p>
      </div>

      <div className="space-y-4 mb-8">
        {results.map((result, index) => (
          <div
            key={index}
            className={`p-6 rounded-3xl border-2 transition-all ${
              result.name === topPersonality.name
                ? 'bg-[#FAF6F1] border-[#D4A574] ring-2 ring-[#D4A574]/50'
                : 'bg-white border-[#E8D5C4]'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-[#5C3D2E]">{result.name}</h3>
                <p className="text-sm text-[#9B7653]">{result.tagline}</p>
              </div>
              <span
                className={`text-3xl font-bold ml-4 ${
                  result.name === topPersonality.name
                    ? 'text-[#D4A574]'
                    : 'text-[#9B7653]'
                }`}
              >
                {result.percentage}%
              </span>
            </div>
            <div className="flex items-center gap-3 pt-4 border-t border-[#E8D5C4]">
              <span className="text-4xl">
                {COFFEE_IMAGES[result.coffee] || '☕'}
              </span>
              <div>
                <p className="text-xs text-[#9B7653] uppercase tracking-wide font-semibold">Your Coffee</p>
                <p className="text-sm text-[#5C3D2E] font-medium">{result.coffee}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mb-8">
        <LoyaltySection personalityName={topPersonality.name} />
      </div>

      <button
        onClick={onReset}
        className="w-full py-4 bg-[#D4A574] text-white font-semibold rounded-3xl hover:bg-[#9B7653] transition-colors duration-200 text-lg"
      >
        Take Quiz Again
      </button>
    </div>
  );
}
