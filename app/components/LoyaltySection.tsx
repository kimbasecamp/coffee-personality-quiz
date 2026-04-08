'use client';

import { LOYALTY_DATA } from '@/app/data/loyaltyData';

interface LoyaltySectionProps {
  personalityName: string;
}

export default function LoyaltySection({ personalityName }: LoyaltySectionProps) {
  const loyalty = LOYALTY_DATA[personalityName];

  if (!loyalty) return null;

  return (
    <div className="w-full max-w-2xl">
      {/* Identity Card */}
      <div className="mb-8 p-6 rounded-3xl border-2 border-[#D4A574] bg-[#FAF6F1]">
        <div className="text-center">
          <div className="text-6xl mb-4">{loyalty.badge}</div>
          <h3 className="text-2xl font-bold text-[#5C3D2E] mb-1">
            Your Coffee Identity
          </h3>
          <p className="text-[#9B7653] font-semibold mb-2">{loyalty.community}</p>
          <p className="text-sm text-[#5C3D2E] italic">{loyalty.personalityPromise}</p>
        </div>
      </div>

      {/* Try These Next */}
      <div className="mb-8">
        <h4 className="text-lg font-bold text-[#5C3D2E] mb-4">Try These Next</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {loyalty.drinkRecommendations.map((drink, index) => (
            <div
              key={index}
              className="p-4 bg-white border-2 border-[#E8D5C4] rounded-2xl hover:border-[#D4A574] transition-colors"
            >
              <h5 className="font-semibold text-[#5C3D2E] text-sm mb-1">
                {drink.name}
              </h5>
              <p className="text-xs text-[#9B7653]">{drink.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Loyalty Tier Path */}
      <div className="mb-8">
        <h4 className="text-lg font-bold text-[#5C3D2E] mb-4">Your Loyalty Path</h4>

        {/* Tier Steps */}
        <div className="relative mb-6">
          {/* Connection line */}
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-[#E8D5C4] hidden sm:block" />

          {/* Tier dots and perks */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Trailblazer */}
            <div className="text-center relative">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#D4A574] border-4 border-[#FAF6F1] text-white font-bold text-lg mb-3 relative z-10">
                ●
              </div>
              <h5 className="font-bold text-[#5C3D2E] mb-1">Trailblazer</h5>
              <p className="text-xs text-[#9B7653]">
                {loyalty.tierPerks.trailblazer}
              </p>
            </div>

            {/* Explorer */}
            <div className="text-center relative">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#9B7653] border-4 border-[#FAF6F1] text-white font-bold text-lg mb-3 relative z-10">
                ●
              </div>
              <h5 className="font-bold text-[#5C3D2E] mb-1">Explorer</h5>
              <p className="text-xs text-[#9B7653]">
                {loyalty.tierPerks.explorer}
              </p>
            </div>

            {/* Summit */}
            <div className="text-center relative">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#5C3D2E] border-4 border-[#FAF6F1] text-white font-bold text-lg mb-3 relative z-10">
                ●
              </div>
              <h5 className="font-bold text-[#5C3D2E] mb-1">Summit</h5>
              <p className="text-xs text-[#9B7653]">
                {loyalty.tierPerks.summit}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <button className="w-full py-4 bg-[#D4A574] text-white font-semibold rounded-3xl hover:bg-[#9B7653] transition-colors duration-200 text-lg">
        Activate Your Coffee Identity
      </button>
    </div>
  );
}
