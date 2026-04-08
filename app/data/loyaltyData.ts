export interface PersonalityLoyalty {
  badge: string;
  community: string;
  personalityPromise: string;
  drinkRecommendations: Array<{ name: string; description: string }>;
  tierPerks: {
    trailblazer: string;
    explorer: string;
    summit: string;
  };
}

export const LOYALTY_DATA: Record<string, PersonalityLoyalty> = {
  'Artisan Snob': {
    badge: '🫖',
    community: 'Craft Collective',
    personalityPromise: 'Master the craft, one roast at a time',
    drinkRecommendations: [
      {
        name: 'Aeropress',
        description: 'Precision-brewed single origin',
      },
      {
        name: 'Chemex',
        description: 'Pour-over precision and clarity',
      },
      {
        name: 'Cold Brew Nitro',
        description: 'Smooth, complex, on tap',
      },
    ],
    tierPerks: {
      trailblazer: 'Early access to limited single-origins',
      explorer: 'Exclusive tasting events + barista consultations',
      summit: 'Private coffee tastings + curated roaster partnerships',
    },
  },
  'Cozy Classic': {
    badge: '🛋️',
    community: 'The Regulars',
    personalityPromise: 'Find your favorite spot and settle in',
    drinkRecommendations: [
      {
        name: 'Flat White',
        description: 'Velvety microfoam, perfectly balanced',
      },
      {
        name: 'Cortado',
        description: 'Equal parts espresso and steamed milk',
      },
      {
        name: 'Seasonal Blend Latte',
        description: 'Comfort in a cup, rotating flavors',
      },
    ],
    tierPerks: {
      trailblazer: 'Free size upgrades on your favorite drink',
      explorer: 'Reserved seating + seasonal blend previews',
      summit: 'Monthly coffee of the month + VIP lounge access',
    },
  },
  'Practical Pragmatist': {
    badge: '⚡',
    community: 'The Get-It-Done Gang',
    personalityPromise: 'Great coffee, zero fuss',
    drinkRecommendations: [
      {
        name: 'Americano',
        description: 'Simple, quick, effective',
      },
      {
        name: 'Cold Brew',
        description: 'Smooth caffeine on demand',
      },
      {
        name: 'House Dark Roast',
        description: 'Reliable, no surprises',
      },
    ],
    tierPerks: {
      trailblazer: 'Fast-track ordering line',
      explorer: '2x loyalty points on all purchases',
      summit: 'Priority ordering + free monthly coffee bundles',
    },
  },
  'Zen Minimalist': {
    badge: '🌙',
    community: 'The Still Ones',
    personalityPromise: 'Less is more—perfectly curated',
    drinkRecommendations: [
      {
        name: 'Single Origin Espresso',
        description: 'One bean, pure flavor',
      },
      {
        name: 'Black Americano',
        description: 'Nothing to hide behind',
      },
      {
        name: 'Sparkling Water Chaser',
        description: 'Cleanse the palate, reset',
      },
    ],
    tierPerks: {
      trailblazer: 'Quiet hour reservations (designated peace times)',
      explorer: 'Curated minimalist brewing guides + meditation blends',
      summit: 'Private tasting room access + specialty single-origin library',
    },
  },
  'Sweet Enthusiast': {
    badge: '✨',
    community: 'Sugar Rush Crew',
    personalityPromise: "Life's too short for bitter",
    drinkRecommendations: [
      {
        name: "Hazelnut Macchiato",
        description: 'Smooth, nutty, indulgent',
      },
      {
        name: "Iced Mocha",
        description: 'Coffee + chocolate perfection',
      },
      {
        name: "Seasonal Sweet Special",
        description: 'Limited-time dessert-inspired drinks',
      },
    ],
    tierPerks: {
      trailblazer: 'Free syrup upgrades on any drink',
      explorer: 'Exclusive sweet specials + pastry pairings',
      summit: 'Monthly dessert collaborations + surprise treat drops',
    },
  },
};
